/**
 * VYNTAX Server Authoring & Sarvam AI Integration Middleware
 * 
 * Secure server-side routes:
 * GET    /api/authoring/status
 * GET    /api/authoring/sarvam/status
 * POST   /api/authoring/sarvam/generate
 * POST   /api/authoring/sarvam/validate
 * GET    /api/authoring/sarvam/drafts
 * GET    /api/authoring/sarvam/drafts/:id
 * POST   /api/authoring/sarvam/drafts/save
 * DELETE /api/authoring/sarvam/drafts/:id
 * POST   /api/authoring/sarvam/drafts/publish
 * POST   /api/authoring/improve (legacy backwards-compatibility)
 */

const { OpenAIAuthoringService } = require('./openaiService.cjs');
const { SarvamAuthoringService } = require('./sarvamService.cjs');
const { buildPrompt } = require('./sarvamPromptEngine.cjs');
const { validateContentItem } = require('./contentValidator.cjs');
const { listDrafts, getDraft, saveDraft, deleteDraft, publishDraft } = require('./draftStorageService.cjs');

function authoringPlugin() {
  const openAiService = new OpenAIAuthoringService();
  const sarvamService = new SarvamAuthoringService();

  return {
    name: 'vyntax-authoring-api',
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        if (!req.url.startsWith('/api/authoring')) {
          return next();
        }

        // Set secure response headers
        res.setHeader('Content-Type', 'application/json');
        res.setHeader('Cache-Control', 'no-store');

        const urlObj = new URL(req.url, 'http://localhost:3030');
        const pathname = urlObj.pathname;

        // Helper to parse JSON body
        const readJsonBody = () => new Promise((resolve, reject) => {
          let body = '';
          req.on('data', chunk => {
            body += chunk;
            if (body.length > 200000) {
              reject(new Error('Payload too large (limit 200KB)'));
              req.destroy();
            }
          });
          req.on('end', () => {
            try {
              resolve(body ? JSON.parse(body) : {});
            } catch (e) {
              reject(new Error('Invalid JSON body'));
            }
          });
          req.on('error', reject);
        });

        // 1. GET /api/authoring/status
        if (req.method === 'GET' && pathname === '/api/authoring/status') {
          return res.end(JSON.stringify({
            status: 'ok',
            isConfigured: openAiService.isConfigured() || sarvamService.isConfigured(),
            model: sarvamService.isConfigured() ? sarvamService.getModel() : openAiService.model,
            sarvamConfigured: sarvamService.isConfigured(),
            openAiConfigured: openAiService.isConfigured(),
            message: sarvamService.isConfigured()
              ? `VYNTAX Sarvam AI authoring engine ready with ${sarvamService.getModel()}.`
              : 'AI authoring running in offline review mode.'
          }));
        }

        // 2. GET /api/authoring/sarvam/status
        if (req.method === 'GET' && pathname === '/api/authoring/sarvam/status') {
          const drafts = listDrafts();
          return res.end(JSON.stringify({
            status: 'ok',
            isConfigured: sarvamService.isConfigured(),
            model: sarvamService.getModel(),
            draftsCount: drafts.length,
            draftsByStatus: {
              draft: drafts.filter(d => d.status === 'draft').length,
              reviewed: drafts.filter(d => d.status === 'reviewed').length,
              published: drafts.filter(d => d.status === 'published').length
            }
          }));
        }

        // 3. POST /api/authoring/sarvam/generate
        if (req.method === 'POST' && pathname === '/api/authoring/sarvam/generate') {
          try {
            const body = await readJsonBody();
            const {
              contentType = 'coding_exercise',
              unitTitle = 'Python Foundations',
              lessonTitle = 'Core Concepts',
              concept = 'Python fundamentals',
              difficulty = 'medium',
              quantity = 1,
              instructions = '',
              targetUnit = 'unit_01',
              targetLesson = '1.1_what_is_programming.json',
              autoSaveDraft = true
            } = body;

            const { systemPrompt, userPrompt, schemaHint } = buildPrompt({
              contentType,
              unitTitle,
              lessonTitle,
              concept,
              difficulty,
              quantity,
              additionalInstructions: instructions
            });

            const generation = await sarvamService.generateStructuredJson({
              systemPrompt,
              userPrompt,
              schemaHint,
              temperature: 0.25,
              max_tokens: 3000
            });

            let savedDraft = null;
            let validation = null;

            if (autoSaveDraft && generation.data) {
              validation = validateContentItem(generation.data);
              savedDraft = saveDraft({
                targetUnit,
                targetLesson,
                contentType,
                status: validation.isValid ? 'reviewed' : 'draft',
                qualityScore: validation.qualityScore,
                data: generation.data,
                validation
              });
            }

            return res.end(JSON.stringify({
              success: true,
              data: generation.data,
              validation,
              draft: savedDraft,
              usage: generation.usage
            }));
          } catch (err) {
            res.statusCode = 500;
            return res.end(JSON.stringify({ error: err.message || 'Generation failed' }));
          }
        }

        // 4. POST /api/authoring/sarvam/validate
        if (req.method === 'POST' && pathname === '/api/authoring/sarvam/validate') {
          try {
            const body = await readJsonBody();
            const { item, existingItems = [] } = body;
            if (!item) {
              res.statusCode = 400;
              return res.end(JSON.stringify({ error: 'Missing item in request body' }));
            }
            const validation = validateContentItem(item, existingItems);
            return res.end(JSON.stringify({ success: true, validation }));
          } catch (err) {
            res.statusCode = 500;
            return res.end(JSON.stringify({ error: err.message || 'Validation error' }));
          }
        }

        // 5. GET /api/authoring/sarvam/drafts
        if (req.method === 'GET' && pathname === '/api/authoring/sarvam/drafts') {
          try {
            const unit = urlObj.searchParams.get('unit') || null;
            const lesson = urlObj.searchParams.get('lesson') || null;
            const contentType = urlObj.searchParams.get('contentType') || null;
            const status = urlObj.searchParams.get('status') || null;

            const drafts = listDrafts({ unit, lesson, contentType, status });
            return res.end(JSON.stringify({ success: true, count: drafts.length, drafts }));
          } catch (err) {
            res.statusCode = 500;
            return res.end(JSON.stringify({ error: err.message || 'Failed to list drafts' }));
          }
        }

        // 6. GET /api/authoring/sarvam/drafts/:id
        if (req.method === 'GET' && pathname.startsWith('/api/authoring/sarvam/drafts/')) {
          const draftId = pathname.replace('/api/authoring/sarvam/drafts/', '');
          const draft = getDraft(draftId);
          if (!draft) {
            res.statusCode = 404;
            return res.end(JSON.stringify({ error: 'Draft not found' }));
          }
          return res.end(JSON.stringify({ success: true, draft }));
        }

        // 7. POST /api/authoring/sarvam/drafts/save
        if (req.method === 'POST' && pathname === '/api/authoring/sarvam/drafts/save') {
          try {
            const body = await readJsonBody();
            const draft = saveDraft(body);
            return res.end(JSON.stringify({ success: true, draft }));
          } catch (err) {
            res.statusCode = 500;
            return res.end(JSON.stringify({ error: err.message || 'Failed to save draft' }));
          }
        }

        // 8. DELETE /api/authoring/sarvam/drafts/:id
        if (req.method === 'DELETE' && pathname.startsWith('/api/authoring/sarvam/drafts/')) {
          const draftId = pathname.replace('/api/authoring/sarvam/drafts/', '');
          const deleted = deleteDraft(draftId);
          return res.end(JSON.stringify({ success: deleted }));
        }

        // 9. POST /api/authoring/sarvam/drafts/publish
        if (req.method === 'POST' && pathname === '/api/authoring/sarvam/drafts/publish') {
          try {
            const body = await readJsonBody();
            const { draftId } = body;
            if (!draftId) {
              res.statusCode = 400;
              return res.end(JSON.stringify({ error: 'Missing draftId in request body' }));
            }
            const publishResult = publishDraft(draftId);
            return res.end(JSON.stringify({ success: true, result: publishResult }));
          } catch (err) {
            res.statusCode = 500;
            return res.end(JSON.stringify({ error: err.message || 'Publish failed' }));
          }
        }

        // 10. Legacy POST /api/authoring/improve
        if (req.method === 'POST' && pathname === '/api/authoring/improve') {
          try {
            const body = await readJsonBody();
            const exerciseData = body.exerciseData;
            if (!exerciseData) {
              res.statusCode = 400;
              return res.end(JSON.stringify({ error: 'Missing exerciseData in request body' }));
            }
            const result = await openAiService.improveExercise(exerciseData);
            return res.end(JSON.stringify(result));
          } catch (err) {
            res.statusCode = 500;
            return res.end(JSON.stringify({ error: err.message || 'Internal authoring error' }));
          }
        }

        // 404 for unknown authoring route
        res.statusCode = 404;
        res.end(JSON.stringify({ error: 'Authoring route not found' }));
      });
    }
  };
}

module.exports = {
  authoringPlugin
};
