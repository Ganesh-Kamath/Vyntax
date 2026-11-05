import React, { useState, useEffect } from 'react';
import { Icon } from '../components/ui/Icon';
import { Button } from '../components/common/Button';

interface DraftItem {
  id: string;
  targetUnit: string;
  targetLesson: string;
  contentType: string;
  status: 'draft' | 'reviewed' | 'published' | 'rejected';
  qualityScore: number;
  data: any;
  validation?: any;
  createdAt: string;
  updatedAt: string;
}

const CONTENT_TYPES = [
  { id: 'coding_exercise', label: 'Coding Exercise', icon: 'code' },
  { id: 'debugging_challenge', label: 'Debugging Challenge', icon: 'bug' },
  { id: 'output_prediction', label: 'Output Prediction', icon: 'terminal' },
  { id: 'multiple_choice', label: 'Multiple Choice Question', icon: 'help-circle' },
  { id: 'real_world_problem', label: 'Real-World Problem', icon: 'briefcase' },
  { id: 'mini_project', label: 'Mini Project', icon: 'rocket' },
  { id: 'unit_assessment', label: 'Unit Assessment', icon: 'award' },
  { id: 'revision_exercise', label: 'Revision Exercise', icon: 'refresh-cw' },
  { id: 'explanation_expansion', label: 'Explanation Expansion', icon: 'book-open' },
  { id: 'code_example', label: 'Code Example', icon: 'file-text' },
  { id: 'conceptual_visualization', label: 'Conceptual Visualization', icon: 'layout' },
  { id: 'full_lesson', label: 'Full Lesson', icon: 'layers' }
];

const POPULAR_UNITS = [
  { id: 'unit_01', name: 'Unit 1: Python Foundations', defaultLesson: '1.4_the_print_function.json' },
  { id: 'unit_02', name: 'Unit 2: Variables & Types', defaultLesson: '2.1_variables.json' },
  { id: 'unit_03', name: 'Unit 3: Operators & PEMDAS', defaultLesson: '3.1_arithmetic_operators.json' },
  { id: 'unit_04', name: 'Unit 4: Input and Output', defaultLesson: '4.4_f_strings.json' },
  { id: 'unit_05', name: 'Unit 5: Conditionals', defaultLesson: '5.1_the_if_statement.json' },
  { id: 'unit_06', name: 'Unit 6: Loops & Iteration', defaultLesson: '6.2_the_while_loop.json' }
];

export const AdminContentStudioView: React.FC = () => {
  const [engineStatus, setEngineStatus] = useState<any>(null);
  const [drafts, setDrafts] = useState<DraftItem[]>([]);
  const [selectedDraft, setSelectedDraft] = useState<DraftItem | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [generating, setGenerating] = useState<boolean>(false);
  const [validating, setValidating] = useState<boolean>(false);
  const [publishing, setPublishing] = useState<boolean>(false);
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [feedbackMessage, setFeedbackMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  // Generator form state
  const [selectedUnit, setSelectedUnit] = useState<string>('unit_01');
  const [targetLesson, setTargetLesson] = useState<string>('1.4_the_print_function.json');
  const [contentType, setContentType] = useState<string>('debugging_challenge');
  const [concept, setConcept] = useState<string>('print_syntax');
  const [difficulty, setDifficulty] = useState<string>('medium');
  const [instructions, setInstructions] = useState<string>('');

  // Editable draft fields
  const [editPrompt, setEditPrompt] = useState<string>('');
  const [editStarter, setEditStarter] = useState<string>('');
  const [editSolution, setEditSolution] = useState<string>('');
  const [editExplanation, setEditExplanation] = useState<string>('');
  const [editMentalModel, setEditMentalModel] = useState<string>('');

  const fetchStatus = async () => {
    try {
      const res = await fetch('/api/authoring/sarvam/status');
      if (res.ok) {
        const data = await res.json();
        setEngineStatus(data);
      }
    } catch (e) {
      // offline mode
    }
  };

  const fetchDrafts = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/authoring/sarvam/drafts');
      if (res.ok) {
        const data = await res.json();
        setDrafts(data.drafts || []);
        if (data.drafts && data.drafts.length > 0 && !selectedDraft) {
          selectDraft(data.drafts[0]);
        }
      }
    } catch (e) {
      // ignore
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStatus();
    fetchDrafts();
  }, []);

  const selectDraft = (draft: DraftItem) => {
    setSelectedDraft(draft);
    const d = draft.data || {};
    setEditPrompt(d.prompt || d.title || d.scenario || '');
    setEditStarter(d.starter_code || d.buggy_code || '');
    setEditSolution(d.solution_code || d.code || '');
    setEditExplanation(d.explanation || '');
    setEditMentalModel(d.mental_model || '');
  };

  const handleGenerate = async () => {
    setGenerating(true);
    setFeedbackMessage(null);
    try {
      const unitObj = POPULAR_UNITS.find(u => u.id === selectedUnit);
      const res = await fetch('/api/authoring/sarvam/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contentType,
          unitTitle: unitObj ? unitObj.name : selectedUnit,
          lessonTitle: targetLesson,
          concept,
          difficulty,
          instructions,
          targetUnit: selectedUnit,
          targetLesson,
          autoSaveDraft: true
        })
      });

      const json = await res.json();
      if (!res.ok) throw new Error(json.error || 'Generation failed');

      setFeedbackMessage({
        type: 'success',
        text: `Item successfully generated! Quality Score: ${json.draft?.qualityScore || 'N/A'}/100.`
      });

      await fetchDrafts();
      if (json.draft) {
        selectDraft(json.draft);
      }
    } catch (err: any) {
      setFeedbackMessage({ type: 'error', text: err.message || 'Error communicating with Sarvam API' });
    } finally {
      setGenerating(false);
    }
  };

  const handleValidateCurrent = async () => {
    if (!selectedDraft) return;
    setValidating(true);
    try {
      const updatedData = {
        ...selectedDraft.data,
        prompt: editPrompt,
        starter_code: editStarter,
        solution_code: editSolution,
        explanation: editExplanation,
        mental_model: editMentalModel
      };

      const res = await fetch('/api/authoring/sarvam/validate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ item: updatedData })
      });

      const json = await res.json();
      if (!res.ok) throw new Error(json.error || 'Validation failed');

      const updatedDraft: DraftItem = {
        ...selectedDraft,
        data: updatedData,
        validation: json.validation,
        qualityScore: json.validation?.qualityScore || 0,
        status: json.validation?.isValid ? 'reviewed' : 'draft'
      };

      // Save updated draft
      await fetch('/api/authoring/sarvam/drafts/save', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updatedDraft)
      });

      setSelectedDraft(updatedDraft);
      setDrafts(prev => prev.map(d => d.id === updatedDraft.id ? updatedDraft : d));

      setFeedbackMessage({
        type: 'success',
        text: `Validation complete. Score: ${updatedDraft.qualityScore}/100. ${json.validation?.isValid ? 'Passed all checks!' : 'Issues detected.'}`
      });
    } catch (err: any) {
      setFeedbackMessage({ type: 'error', text: err.message || 'Validation failed' });
    } finally {
      setValidating(false);
    }
  };

  const handlePublishCurrent = async () => {
    if (!selectedDraft) return;
    setPublishing(true);
    try {
      const res = await fetch('/api/authoring/sarvam/drafts/publish', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ draftId: selectedDraft.id })
      });

      const json = await res.json();
      if (!res.ok) throw new Error(json.error || 'Publish failed');

      setFeedbackMessage({
        type: 'success',
        text: `Published successfully! Integrated as ${json.result?.publishedId} in ${selectedDraft.targetLesson}. Course rebuilt.`
      });

      await fetchDrafts();
    } catch (err: any) {
      setFeedbackMessage({ type: 'error', text: err.message || 'Publishing error' });
    } finally {
      setPublishing(false);
    }
  };

  const filteredDrafts = drafts.filter(d => {
    if (statusFilter === 'all') return true;
    return d.status === statusFilter;
  });

  return (
    <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '24px 20px', color: '#F8FAFC' }}>
      {/* Studio Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '24px', flexWrap: 'wrap', gap: '16px' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <h1 style={{ fontSize: '1.75rem', fontWeight: 800, margin: 0, letterSpacing: '-0.02em' }}>
              VYNTAX Content Studio
            </h1>
            <span style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              padding: '3px 10px',
              borderRadius: '9999px',
              fontSize: '0.75rem',
              fontWeight: 700,
              backgroundColor: engineStatus?.isConfigured ? 'rgba(0, 245, 212, 0.15)' : 'rgba(239, 68, 68, 0.15)',
              color: engineStatus?.isConfigured ? '#00F5D4' : '#EF4444',
              border: `1px solid ${engineStatus?.isConfigured ? 'rgba(0, 245, 212, 0.3)' : 'rgba(239, 68, 68, 0.3)'}`
            }}>
              <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: engineStatus?.isConfigured ? '#00F5D4' : '#EF4444' }} />
              {engineStatus?.isConfigured ? `Sarvam AI (${engineStatus.model})` : 'Offline Mode'}
            </span>
          </div>
          <p style={{ margin: '4px 0 0', color: '#94A3B8', fontSize: '0.9rem' }}>
            Autonomous AI curriculum authoring, Python sandbox verification, and direct curriculum publishing engine.
          </p>
        </div>

        {/* Global Stats */}
        <div style={{ display: 'flex', gap: '12px' }}>
          <div style={{ padding: '8px 16px', backgroundColor: '#0F172A', border: '1px solid #1E293B', borderRadius: '8px', textAlign: 'center' }}>
            <div style={{ fontSize: '1.25rem', fontWeight: 800, color: '#F8FAFC' }}>{drafts.length}</div>
            <div style={{ fontSize: '0.7rem', color: '#94A3B8', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Total Drafts</div>
          </div>
          <div style={{ padding: '8px 16px', backgroundColor: '#0F172A', border: '1px solid #1E293B', borderRadius: '8px', textAlign: 'center' }}>
            <div style={{ fontSize: '1.25rem', fontWeight: 800, color: '#00F5D4' }}>{drafts.filter(d => d.status === 'reviewed').length}</div>
            <div style={{ fontSize: '0.7rem', color: '#94A3B8', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Reviewed</div>
          </div>
          <div style={{ padding: '8px 16px', backgroundColor: '#0F172A', border: '1px solid #1E293B', borderRadius: '8px', textAlign: 'center' }}>
            <div style={{ fontSize: '1.25rem', fontWeight: 800, color: '#38BDF8' }}>{drafts.filter(d => d.status === 'published').length}</div>
            <div style={{ fontSize: '0.7rem', color: '#94A3B8', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Published</div>
          </div>
        </div>
      </div>

      {/* Feedback banner */}
      {feedbackMessage && (
        <div style={{
          padding: '12px 16px',
          borderRadius: '8px',
          marginBottom: '20px',
          backgroundColor: feedbackMessage.type === 'success' ? 'rgba(0, 245, 212, 0.1)' : 'rgba(239, 68, 68, 0.1)',
          border: `1px solid ${feedbackMessage.type === 'success' ? '#00F5D4' : '#EF4444'}`,
          color: feedbackMessage.type === 'success' ? '#00F5D4' : '#EF4444',
          fontSize: '0.9rem',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          <span>{feedbackMessage.text}</span>
          <button onClick={() => setFeedbackMessage(null)} style={{ background: 'none', border: 'none', color: 'inherit', cursor: 'pointer' }}>×</button>
        </div>
      )}

      {/* Two-Column Layout */}
      <div style={{ display: 'grid', gridTemplateColumns: '380px 1fr', gap: '24px', alignItems: 'start' }}>
        
        {/* Left Column: Generation Controls & Draft Queue */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          
          {/* Generation Form Card */}
          <div style={{ backgroundColor: '#0F172A', border: '1px solid #1E293B', borderRadius: '12px', padding: '18px' }}>
            <h2 style={{ fontSize: '1.1rem', fontWeight: 700, margin: '0 0 16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Icon name="sparkles" size={18} style={{ color: '#00F5D4' }} />
              Content Generator
            </h2>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {/* Unit selection */}
              <div>
                <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 600, color: '#94A3B8', marginBottom: '4px' }}>Target Unit</label>
                <select
                  value={selectedUnit}
                  onChange={e => {
                    setSelectedUnit(e.target.value);
                    const found = POPULAR_UNITS.find(u => u.id === e.target.value);
                    if (found) setTargetLesson(found.defaultLesson);
                  }}
                  style={{ width: '100%', padding: '8px 10px', backgroundColor: '#020617', border: '1px solid #334155', borderRadius: '6px', color: '#F8FAFC', fontSize: '0.85rem' }}
                >
                  {POPULAR_UNITS.map(u => (
                    <option key={u.id} value={u.id}>{u.name}</option>
                  ))}
                </select>
              </div>

              {/* Lesson selection */}
              <div>
                <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 600, color: '#94A3B8', marginBottom: '4px' }}>Target Lesson File</label>
                <input
                  type="text"
                  value={targetLesson}
                  onChange={e => setTargetLesson(e.target.value)}
                  style={{ width: '100%', padding: '8px 10px', backgroundColor: '#020617', border: '1px solid #334155', borderRadius: '6px', color: '#F8FAFC', fontSize: '0.85rem' }}
                />
              </div>

              {/* Content Type selection */}
              <div>
                <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 600, color: '#94A3B8', marginBottom: '4px' }}>Content Type (12 Types)</label>
                <select
                  value={contentType}
                  onChange={e => setContentType(e.target.value)}
                  style={{ width: '100%', padding: '8px 10px', backgroundColor: '#020617', border: '1px solid #334155', borderRadius: '6px', color: '#F8FAFC', fontSize: '0.85rem' }}
                >
                  {CONTENT_TYPES.map(ct => (
                    <option key={ct.id} value={ct.id}>{ct.label}</option>
                  ))}
                </select>
              </div>

              {/* Concept & Difficulty */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 600, color: '#94A3B8', marginBottom: '4px' }}>Concept Tag</label>
                  <input
                    type="text"
                    value={concept}
                    onChange={e => setConcept(e.target.value)}
                    placeholder="e.g. print_syntax"
                    style={{ width: '100%', padding: '8px 10px', backgroundColor: '#020617', border: '1px solid #334155', borderRadius: '6px', color: '#F8FAFC', fontSize: '0.85rem' }}
                  />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 600, color: '#94A3B8', marginBottom: '4px' }}>Difficulty</label>
                  <select
                    value={difficulty}
                    onChange={e => setDifficulty(e.target.value)}
                    style={{ width: '100%', padding: '8px 10px', backgroundColor: '#020617', border: '1px solid #334155', borderRadius: '6px', color: '#F8FAFC', fontSize: '0.85rem' }}
                  >
                    <option value="easy">Easy</option>
                    <option value="medium">Medium</option>
                    <option value="hard">Hard</option>
                  </select>
                </div>
              </div>

              {/* Additional instructions */}
              <div>
                <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 600, color: '#94A3B8', marginBottom: '4px' }}>Specific Instructions (Optional)</label>
                <textarea
                  rows={2}
                  value={instructions}
                  onChange={e => setInstructions(e.target.value)}
                  placeholder="Focus on specific edge case, e.g. negative numbers or syntax gotchas..."
                  style={{ width: '100%', padding: '8px 10px', backgroundColor: '#020617', border: '1px solid #334155', borderRadius: '6px', color: '#F8FAFC', fontSize: '0.85rem', resize: 'vertical' }}
                />
              </div>

              <Button
                variant="primary"
                fullWidth
                disabled={generating || !engineStatus?.isConfigured}
                onClick={handleGenerate}
                icon={<Icon name={generating ? 'loader' : 'sparkles'} size={16} />}
              >
                {generating ? 'Generating with Sarvam...' : 'Generate New Item'}
              </Button>
            </div>
          </div>

          {/* Draft Queue List */}
          <div style={{ backgroundColor: '#0F172A', border: '1px solid #1E293B', borderRadius: '12px', padding: '18px' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '14px' }}>
              <h2 style={{ fontSize: '1rem', fontWeight: 700, margin: 0 }}>Draft Queue ({filteredDrafts.length})</h2>
              
              {/* Filter pills */}
              <div style={{ display: 'flex', gap: '4px', backgroundColor: '#020617', padding: '2px', borderRadius: '6px' }}>
                {['all', 'draft', 'reviewed', 'published'].map(st => (
                  <button
                    key={st}
                    onClick={() => setStatusFilter(st)}
                    style={{
                      padding: '3px 8px',
                      border: 'none',
                      borderRadius: '4px',
                      backgroundColor: statusFilter === st ? '#1E293B' : 'transparent',
                      color: statusFilter === st ? '#00F5D4' : '#64748B',
                      fontSize: '0.7rem',
                      fontWeight: 600,
                      cursor: 'pointer'
                    }}
                  >
                    {st.toUpperCase()}
                  </button>
                ))}
              </div>
            </div>

            <div style={{ maxHeight: '420px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {loading ? (
                <div style={{ padding: '24px', textAlign: 'center', color: '#64748B' }}>Loading drafts...</div>
              ) : filteredDrafts.length === 0 ? (
                <div style={{ padding: '24px', textAlign: 'center', color: '#64748B', fontSize: '0.85rem' }}>No drafts found matching filter.</div>
              ) : (
                filteredDrafts.map(d => {
                  const isSelected = selectedDraft?.id === d.id;
                  const score = d.qualityScore ?? 0;
                  const scoreColor = score >= 80 ? '#00F5D4' : score >= 65 ? '#FBBF24' : '#EF4444';

                  return (
                    <div
                      key={d.id}
                      onClick={() => selectDraft(d)}
                      style={{
                        padding: '10px 12px',
                        borderRadius: '8px',
                        backgroundColor: isSelected ? 'rgba(0, 245, 212, 0.08)' : '#020617',
                        border: `1px solid ${isSelected ? '#00F5D4' : '#1E293B'}`,
                        cursor: 'pointer',
                        transition: 'all 0.15s ease'
                      }}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
                        <span style={{ fontSize: '0.75rem', fontWeight: 700, color: '#E2E8F0', textTransform: 'capitalize' }}>
                          {d.contentType.replace(/_/g, ' ')}
                        </span>
                        <span style={{ fontSize: '0.7rem', fontWeight: 800, color: scoreColor }}>
                          {score}/100
                        </span>
                      </div>
                      <div style={{ fontSize: '0.75rem', color: '#94A3B8', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                        {d.data?.prompt || d.data?.title || 'Untitled content'}
                      </div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '6px', fontSize: '0.65rem', color: '#64748B' }}>
                        <span>{d.targetLesson}</span>
                        <span style={{ textTransform: 'uppercase', fontWeight: 700, color: d.status === 'published' ? '#38BDF8' : d.status === 'reviewed' ? '#00F5D4' : '#94A3B8' }}>
                          {d.status}
                        </span>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </div>

        {/* Right Column: Draft Inspector & Workspace */}
        <div style={{ backgroundColor: '#0F172A', border: '1px solid #1E293B', borderRadius: '12px', padding: '24px' }}>
          {selectedDraft ? (
            <div>
              {/* Draft Header & Actions */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', flexWrap: 'wrap', gap: '12px' }}>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <h2 style={{ fontSize: '1.25rem', fontWeight: 800, margin: 0 }}>
                      Item Inspector: {selectedDraft.contentType.replace(/_/g, ' ')}
                    </h2>
                    <span style={{
                      padding: '2px 8px',
                      borderRadius: '4px',
                      fontSize: '0.7rem',
                      fontWeight: 700,
                      backgroundColor: selectedDraft.qualityScore >= 80 ? 'rgba(0, 245, 212, 0.15)' : 'rgba(239, 68, 68, 0.15)',
                      color: selectedDraft.qualityScore >= 80 ? '#00F5D4' : '#EF4444'
                    }}>
                      Quality Score: {selectedDraft.qualityScore}/100
                    </span>
                  </div>
                  <div style={{ fontSize: '0.8rem', color: '#94A3B8', marginTop: '2px' }}>
                    Target: {selectedDraft.targetUnit} • {selectedDraft.targetLesson} • ID: {selectedDraft.id}
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '8px' }}>
                  <Button
                    variant="secondary"
                    size="sm"
                    disabled={validating}
                    onClick={handleValidateCurrent}
                    icon={<Icon name="check-circle" size={14} />}
                  >
                    {validating ? 'Verifying...' : 'Verify Sandbox'}
                  </Button>
                  <Button
                    variant="primary"
                    size="sm"
                    disabled={publishing || selectedDraft.status === 'published'}
                    onClick={handlePublishCurrent}
                    icon={<Icon name="upload" size={14} />}
                  >
                    {publishing ? 'Publishing...' : selectedDraft.status === 'published' ? 'Published' : 'Publish to Course'}
                  </Button>
                </div>
              </div>

              {/* Editable Fields */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                
                {/* Prompt */}
                <div>
                  <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, color: '#94A3B8', marginBottom: '6px' }}>
                    Question / Problem Prompt
                  </label>
                  <textarea
                    rows={3}
                    value={editPrompt}
                    onChange={e => setEditPrompt(e.target.value)}
                    style={{ width: '100%', padding: '10px 12px', backgroundColor: '#020617', border: '1px solid #334155', borderRadius: '8px', color: '#F8FAFC', fontSize: '0.9rem', lineHeight: 1.4 }}
                  />
                </div>

                {/* Code Grid: Starter vs Solution */}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, color: '#94A3B8', marginBottom: '6px' }}>
                      Starter Code / Buggy Snippet
                    </label>
                    <textarea
                      rows={8}
                      value={editStarter}
                      onChange={e => setEditStarter(e.target.value)}
                      style={{ width: '100%', padding: '10px 12px', backgroundColor: '#020617', border: '1px solid #334155', borderRadius: '8px', color: '#38BDF8', fontFamily: 'monospace', fontSize: '0.85rem' }}
                    />
                  </div>

                  <div>
                    <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, color: '#94A3B8', marginBottom: '6px' }}>
                      Verified Solution Code (Executed by Sandbox)
                    </label>
                    <textarea
                      rows={8}
                      value={editSolution}
                      onChange={e => setEditSolution(e.target.value)}
                      style={{ width: '100%', padding: '10px 12px', backgroundColor: '#020617', border: '1px solid #334155', borderRadius: '8px', color: '#00F5D4', fontFamily: 'monospace', fontSize: '0.85rem' }}
                    />
                  </div>
                </div>

                {/* Explanation */}
                <div>
                  <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, color: '#94A3B8', marginBottom: '6px' }}>
                    Pedagogical Explanation
                  </label>
                  <textarea
                    rows={2}
                    value={editExplanation}
                    onChange={e => setEditExplanation(e.target.value)}
                    style={{ width: '100%', padding: '10px 12px', backgroundColor: '#020617', border: '1px solid #334155', borderRadius: '8px', color: '#F8FAFC', fontSize: '0.85rem' }}
                  />
                </div>

                {/* Computational Mental Model */}
                <div>
                  <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, color: '#94A3B8', marginBottom: '6px' }}>
                    Computational Mental Model (Python Runtime Semantics)
                  </label>
                  <textarea
                    rows={2}
                    value={editMentalModel}
                    onChange={e => setEditMentalModel(e.target.value)}
                    style={{ width: '100%', padding: '10px 12px', backgroundColor: '#020617', border: '1px solid #334155', borderRadius: '8px', color: '#A78BFA', fontSize: '0.85rem' }}
                  />
                </div>

                {/* Progressive Hints Ladder View */}
                {selectedDraft.data?.progressive_hints && (
                  <div>
                    <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, color: '#94A3B8', marginBottom: '6px' }}>
                      3-Tier Progressive Hint Ladder (No Leaked Solutions)
                    </label>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                      {selectedDraft.data.progressive_hints.map((hint: string, idx: number) => (
                        <div key={idx} style={{ padding: '8px 12px', backgroundColor: '#020617', border: '1px solid #1E293B', borderRadius: '6px', fontSize: '0.8rem' }}>
                          <span style={{ color: '#00F5D4', fontWeight: 700, marginRight: '8px' }}>Rung {idx + 1}:</span>
                          <span style={{ color: '#CBD5E1' }}>{hint}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Test Results / Sandbox Verification Report */}
                {selectedDraft.validation && (
                  <div style={{ marginTop: '10px', padding: '14px', backgroundColor: '#020617', border: '1px solid #1E293B', borderRadius: '8px' }}>
                    <div style={{ fontSize: '0.85rem', fontWeight: 700, color: '#E2E8F0', marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <Icon name="terminal" size={16} style={{ color: '#00F5D4' }} />
                      Sandbox Verification Report
                    </div>
                    
                    {/* Issues */}
                    {selectedDraft.validation.issues?.length > 0 ? (
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', marginBottom: '10px' }}>
                        {selectedDraft.validation.issues.map((iss: any, idx: number) => (
                          <div key={idx} style={{ fontSize: '0.75rem', color: iss.severity === 'critical' ? '#EF4444' : '#FBBF24' }}>
                            • [{iss.severity.toUpperCase()}] {iss.message}
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div style={{ fontSize: '0.75rem', color: '#00F5D4', marginBottom: '8px' }}>
                        ✓ All schema, syntax, and pedagogical standards satisfied!
                      </div>
                    )}

                    {/* Test Cases */}
                    {selectedDraft.validation.testResults?.map((tr: any, idx: number) => (
                      <div key={idx} style={{ fontSize: '0.75rem', color: tr.passed ? '#00F5D4' : '#EF4444', display: 'flex', gap: '8px' }}>
                        <span>{tr.passed ? '✓' : '✗'}</span>
                        <span>{tr.description}: {tr.details || tr.output}</span>
                      </div>
                    ))}
                  </div>
                )}

              </div>
            </div>
          ) : (
            <div style={{ padding: '60px 20px', textAlign: 'center', color: '#64748B' }}>
              <Icon name="layers" size={48} style={{ marginBottom: '12px', opacity: 0.5 }} />
              <div style={{ fontSize: '1.1rem', fontWeight: 700, color: '#94A3B8' }}>No Draft Selected</div>
              <p style={{ maxWidth: '400px', margin: '8px auto 0', fontSize: '0.85rem' }}>
                Select an existing draft from the queue on the left or click "Generate New Item" to create content with Sarvam AI.
              </p>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};

