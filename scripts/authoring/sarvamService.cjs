/**
 * VYNTAX Autonomous Sarvam AI Curriculum Authoring Service
 * 
 * SECURITY RULES:
 * 1. Strictly server-side (Node.js runtime only). NEVER imported by browser or Vite client.
 * 2. Reads SARVAM_API_KEY from root .env or process.env. Never log or expose keys.
 * 3. Model configuration centralized via SARVAM_MODEL (defaults to 'sarvam-105b').
 * 4. Resilient HTTP client with retries, exponential backoff, timeouts, and JSON parser/repair.
 */

const fs = require('fs');
const path = require('path');

function loadEnv() {
  const envPath = path.resolve(__dirname, '../../.env');
  if (fs.existsSync(envPath)) {
    const lines = fs.readFileSync(envPath, 'utf8').split('\n');
    for (const line of lines) {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith('#')) continue;
      const idx = trimmed.indexOf('=');
      if (idx > 0) {
        const key = trimmed.slice(0, idx).trim();
        const val = trimmed.slice(idx + 1).trim().replace(/^['"]|['"]$/g, '');
        if (key && !process.env[key]) {
          process.env[key] = val;
        }
      }
    }
  }
}

loadEnv();

const DEFAULT_MODEL = 'sarvam-105b';
const SARVAM_ENDPOINT = 'https://api.sarvam.ai/v1/chat/completions';
const DEFAULT_TIMEOUT_MS = 60000;
const MAX_RETRIES = 3;

class SarvamAuthoringService {
  constructor() {
    this.apiKey = process.env.SARVAM_API_KEY || '';
    this.model = process.env.SARVAM_MODEL || DEFAULT_MODEL;
    if (!this.model || this.model === 'YOUR_SARVAM_MODEL') {
      this.model = DEFAULT_MODEL;
    }
  }

  isConfigured() {
    return Boolean(
      this.apiKey &&
      this.apiKey.trim() !== '' &&
      !this.apiKey.includes('placeholder') &&
      !this.apiKey.includes('YOUR_')
    );
  }

  getModel() {
    return this.model;
  }

  /**
   * Helper to sleep with jitter
   */
  async sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  /**
   * Strip markdown code fences (e.g. ```json ... ```) and extract clean JSON
   */
  cleanJsonText(text) {
    if (!text || typeof text !== 'string') return '';
    let cleaned = text.trim();
    // Remove ```json or ``` at start
    cleaned = cleaned.replace(/^```(?:json)?\s*\n?/i, '');
    // Remove ``` at end
    cleaned = cleaned.replace(/\n?```\s*$/i, '');
    return cleaned.trim();
  }

  /**
   * Attempts to parse JSON, applying repairs if needed (e.g. unclosed brackets)
   */
  parseJsonSafe(text) {
    const cleaned = this.cleanJsonText(text);
    try {
      return JSON.parse(cleaned);
    } catch (e1) {
      // Find the first { or [ and last } or ]
      const firstObj = cleaned.indexOf('{');
      const firstArr = cleaned.indexOf('[');
      let startIdx = -1;
      let isArr = false;

      if (firstObj !== -1 && (firstArr === -1 || firstObj < firstArr)) {
        startIdx = firstObj;
      } else if (firstArr !== -1) {
        startIdx = firstArr;
        isArr = true;
      }

      if (startIdx !== -1) {
        const lastChar = isArr ? ']' : '}';
        const endIdx = cleaned.lastIndexOf(lastChar);
        if (endIdx > startIdx) {
          const slice = cleaned.slice(startIdx, endIdx + 1);
          try {
            return JSON.parse(slice);
          } catch (e2) {
            // Repair common trailing commas
            const noTrailingComma = slice.replace(/,\s*([}\]])/g, '$1');
            try {
              return JSON.parse(noTrailingComma);
            } catch (e3) {
              // Fall through
            }
          }
        }
      }
      throw new Error(`Failed to parse JSON response from Sarvam: ${e1.message}\nRaw response snippet: ${cleaned.slice(0, 300)}`);
    }
  }

  /**
   * Main completion call to Sarvam API with retry and backoff
   */
  async complete({
    messages,
    temperature = 0.2,
    max_tokens = 2500,
    timeoutMs = DEFAULT_TIMEOUT_MS
  }) {
    if (!this.isConfigured()) {
      throw new Error('Sarvam API key is unconfigured. Set SARVAM_API_KEY in server environment.');
    }

    let lastError = null;

    for (let attempt = 1; attempt <= MAX_RETRIES; attempt++) {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), timeoutMs);

      try {
        const res = await fetch(SARVAM_ENDPOINT, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'api-subscription-key': this.apiKey,
            'Authorization': `Bearer ${this.apiKey}`
          },
          body: JSON.stringify({
            model: this.model,
            messages,
            temperature,
            max_tokens
          }),
          signal: controller.signal
        });

        clearTimeout(timer);

        if (!res.ok) {
          const status = res.status;
          const errorText = await res.text().catch(() => '');
          
          // Rate limit or server error: retry with exponential backoff
          if ((status === 429 || status >= 500) && attempt < MAX_RETRIES) {
            const delay = Math.pow(2, attempt) * 1000 + Math.random() * 500;
            console.warn(`[SarvamService] HTTP ${status}. Retrying attempt ${attempt + 1}/${MAX_RETRIES} in ${Math.round(delay)}ms...`);
            await this.sleep(delay);
            continue;
          }

          throw new Error(`Sarvam API request failed (HTTP ${status}): ${errorText.slice(0, 300)}`);
        }

        const data = await res.json();
        let content = data.choices?.[0]?.message?.content || '';

        // If sarvam-105b exhausted tokens on reasoning without emitting content, fall back to sarvam-105b-conversations
        if (!content && data.choices?.[0]?.finish_reason === 'length' && this.model === 'sarvam-105b') {
          console.warn('[SarvamService] sarvam-105b token limit exhausted by reasoning. Gracefully engaging sarvam-105b-conversations...');
          const fallbackRes = await fetch(SARVAM_ENDPOINT, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              'api-subscription-key': this.apiKey,
              'Authorization': `Bearer ${this.apiKey}`
            },
            body: JSON.stringify({
              model: 'sarvam-105b-conversations',
              messages,
              temperature,
              max_tokens
            })
          });
          if (fallbackRes.ok) {
            const fallbackData = await fallbackRes.json();
            content = fallbackData.choices?.[0]?.message?.content || '';
            return {
              content,
              raw: fallbackData,
              usage: fallbackData.usage || null,
              model: fallbackData.model || 'sarvam-105b-conversations'
            };
          }
        }

        return {
          content,
          raw: data,
          usage: data.usage || null,
          model: data.model || this.model
        };
      } catch (err) {
        clearTimeout(timer);
        lastError = err;
        if (attempt < MAX_RETRIES && (err.name === 'AbortError' || err.message.includes('fetch'))) {
          const delay = Math.pow(2, attempt) * 1000;
          console.warn(`[SarvamService] Network error: ${err.message}. Retrying in ${delay}ms...`);
          await this.sleep(delay);
          continue;
        }
        break;
      }
    }

    throw lastError || new Error('Sarvam API completion failed after retries.');
  }

  /**
   * Generates structured JSON output from system instructions and user prompt
   */
  async generateStructuredJson({
    systemPrompt,
    userPrompt,
    temperature = 0.2,
    max_tokens = 3000,
    schemaHint = ''
  }) {
    const messages = [
      {
        role: 'system',
        content: `${systemPrompt}\n\nCRITICAL: Respond ONLY with a valid, parseable JSON object matching the requested schema. Do not enclose in markdown ticks if possible, or use standard \`\`\`json fences. No conversational preambles or postscripts.`
      },
      {
        role: 'user',
        content: schemaHint ? `${userPrompt}\n\nTarget JSON Schema:\n${schemaHint}` : userPrompt
      }
    ];

    const result = await this.complete({
      messages,
      temperature,
      max_tokens
    });

    const parsed = this.parseJsonSafe(result.content);
    return {
      data: parsed,
      rawContent: result.content,
      usage: result.usage,
      model: result.model
    };
  }
}

module.exports = {
  SarvamAuthoringService,
  DEFAULT_MODEL
};

