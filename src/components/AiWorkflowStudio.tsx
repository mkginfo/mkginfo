import React, { useEffect, useState } from 'react';
import {
  AlertCircle,
  Bot,
  Check,
  Copy,
  Loader2,
  Play,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Terminal,
} from 'lucide-react';
import { AI_WORKFLOW_LABS, type AiWorkflowBlueprint } from '../data/portfolioData';

interface AiWorkflowStudioProps {
  onAskAiTwin: (prompt: string) => void;
}

export const AiWorkflowStudio: React.FC<AiWorkflowStudioProps> = ({ onAskAiTwin }) => {
  const [selectedId, setSelectedId] = useState<string>(AI_WORKFLOW_LABS[0].id);
  const activeLab: AiWorkflowBlueprint =
    AI_WORKFLOW_LABS.find((lab) => lab.id === selectedId) ?? AI_WORKFLOW_LABS[0];

  const [editablePrompt, setEditablePrompt] = useState<string>(activeLab.prompt);
  const [outputTitle, setOutputTitle] = useState<string>(activeLab.outputTitle);
  const [outputCode, setOutputCode] = useState<string>(activeLab.outputCode);
  const [guardrails, setGuardrails] = useState<string[]>(activeLab.guardrails);
  const [outputMode, setOutputMode] = useState<'curated' | 'live'>('curated');
  const [geminiEnabled, setGeminiEnabled] = useState<boolean | null>(null);
  const [isRunning, setIsRunning] = useState(false);
  const [runError, setRunError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    let active = true;
    fetch('/api/capabilities')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!active) return;
        setGeminiEnabled(Boolean(data?.geminiEnabled));
      })
      .catch(() => {
        if (active) setGeminiEnabled(false);
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    setEditablePrompt(activeLab.prompt);
    setOutputTitle(activeLab.outputTitle);
    setOutputCode(activeLab.outputCode);
    setGuardrails(activeLab.guardrails);
    setOutputMode('curated');
    setRunError(null);
  }, [activeLab]);

  const handleCopyPrompt = async () => {
    try {
      await navigator.clipboard.writeText(editablePrompt);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleResetPrompt = () => {
    setEditablePrompt(activeLab.prompt);
    setOutputTitle(activeLab.outputTitle);
    setOutputCode(activeLab.outputCode);
    setGuardrails(activeLab.guardrails);
    setOutputMode('curated');
    setRunError(null);
  };

  const handleRunLive = async () => {
    const trimmed = editablePrompt.trim();
    if (trimmed.length < 10 || isRunning) return;
    setIsRunning(true);
    setRunError(null);
    try {
      const res = await fetch('/api/ai-lab/run', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: trimmed,
          workflowLabel: activeLab.label,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(
          data?.error || 'Live Gemini runner is currently unavailable. Showing reference blueprint.'
        );
      }
      setOutputTitle(data.outputTitle || 'Live Gemini Output');
      setOutputCode(data.outputCode || activeLab.outputCode);
      if (Array.isArray(data.guardrails) && data.guardrails.length > 0) {
        setGuardrails(data.guardrails);
      }
      setOutputMode('live');
    } catch (err) {
      setRunError(
        err instanceof Error
          ? err.message
          : 'Live Gemini prompt runner is unavailable right now.'
      );
      setOutputMode('curated');
    } finally {
      setIsRunning(false);
    }
  };

  return (
    <div className="theme-card cyber-glow-card hud-reticle rounded-2xl p-5 sm:p-8">
      {/* Top Header + Workflow Selector */}
      <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <p className="flex items-center gap-2 font-mono text-xs font-semibold text-[var(--accent)]">
            <Sparkles className="h-3.5 w-3.5" />
            <span>AI-Driven Engineering Workflow Workbench</span>
          </p>
          <h3 className="mt-1.5 text-xl font-bold text-[var(--text-primary)] sm:text-2xl">
            Prompt → Architect → Human Governance
          </h3>
          <p className="mt-1 text-xs text-[var(--text-muted)] sm:text-sm">
            {geminiEnabled
              ? 'Customize any Copilot prompt and run it live with Gemini or inspect the curated production blueprint across Angular/Nx, Playwright QA, WCAG 2.2, and PR reviews.'
              : 'Explore, edit, and copy curated enterprise Copilot prompt blueprints across Angular/Nx, Playwright QA, WCAG 2.2, and PR reviews.'}
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] p-1 self-start">
          {AI_WORKFLOW_LABS.map((lab) => {
            const active = lab.id === activeLab.id;
            return (
              <button
                key={lab.id}
                type="button"
                onClick={() => setSelectedId(lab.id)}
                aria-pressed={active}
                className={`rounded-lg px-3 py-1.5 font-mono text-xs font-medium transition-all whitespace-nowrap ${
                  active
                    ? 'hud-pill-active font-semibold'
                    : 'text-[var(--text-secondary)] hover:bg-[var(--bg-surface)] hover:text-[var(--text-primary)]'
                }`}
              >
                {lab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Active Workflow Header Strip */}
      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] px-4 py-3">
        <div className="min-w-0">
          <p className="font-mono text-[11px] font-semibold text-[var(--metric-accent)]">
            {activeLab.domainContext}
          </p>
          <p className="mt-0.5 font-display text-base font-bold text-[var(--text-primary)]">
            {activeLab.title}
          </p>
        </div>
        <span className="font-mono text-xs font-semibold text-[var(--accent)]">
          {activeLab.impactLabel}
        </span>
      </div>

      {runError && (
        <div className="mt-4 flex items-start gap-2 rounded-xl border border-amber-500/40 bg-amber-500/10 px-4 py-2.5 text-xs text-[var(--text-primary)]">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
          <span>{runError}</span>
        </div>
      )}

      {/* Dual Pane: Editable Prompt Runner vs Synthesised Output */}
      <div className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-2">
        <div className="cyber-glow-card flex flex-col overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-code)]">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-subtle)] bg-[var(--bg-surface-muted)]/60 px-4 py-2.5">
            <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold text-[var(--accent-secondary)]">
              <Terminal className="h-3.5 w-3.5" />
              <span>Interactive Prompt Editor</span>
            </span>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={handleResetPrompt}
                aria-label="Reset prompt to reference blueprint"
                className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2 py-1 font-mono text-[10px] text-[var(--text-secondary)] hover:border-[var(--accent)] hover:text-[var(--text-primary)]"
              >
                <RotateCcw className="h-3 w-3" />
                <span>Reset</span>
              </button>
              <button
                type="button"
                onClick={handleCopyPrompt}
                className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2 py-1 font-mono text-[10px] text-[var(--text-secondary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--text-primary)]"
              >
                {copied ? (
                  <>
                    <Check className="h-3 w-3 text-[var(--metric-accent)]" />
                    <span className="text-[var(--metric-accent)]">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3 w-3" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>
          </div>
          <textarea
            aria-label="Editable AI engineering prompt"
            value={editablePrompt}
            onChange={(e) => setEditablePrompt(e.target.value)}
            rows={9}
            className="flex-1 resize-y bg-transparent p-4 font-mono text-xs leading-relaxed text-[var(--text-primary)] focus:outline-none"
          />
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-subtle)] bg-[var(--bg-surface-muted)]/60 px-4 py-2.5">
            <span className="font-mono text-[10px] text-[var(--text-muted)]">
              {geminiEnabled
                ? 'Edit prompt above and run live with Gemini'
                : 'Reference blueprint mode · Edit & copy prompt for Copilot'}
            </span>
            {geminiEnabled === true && (
              <button
                type="button"
                disabled={isRunning || editablePrompt.trim().length < 10}
                onClick={() => void handleRunLive()}
                className="hud-btn-primary inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 font-mono text-xs font-semibold disabled:opacity-60"
              >
                {isRunning ? (
                  <>
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                    <span>Running...</span>
                  </>
                ) : (
                  <>
                    <Play className="h-3.5 w-3.5" />
                    <span>Run Prompt</span>
                  </>
                )}
              </button>
            )}
          </div>
        </div>

        <div className="cyber-glow-card flex flex-col justify-between overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-code)]">
          <div>
            <div className="flex items-center justify-between gap-2 border-b border-[var(--border-subtle)] bg-[var(--bg-surface-muted)]/60 px-4 py-2.5">
              <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold text-[var(--accent)] truncate">
                <span>{outputTitle}</span>
              </span>
              <span className="font-mono text-[10px] font-semibold text-[var(--metric-accent)] whitespace-nowrap shrink-0">
                {outputMode === 'live' ? 'Live Gemini' : 'Reference Blueprint'}
              </span>
            </div>
            <pre className="max-h-[260px] overflow-auto p-4 font-mono text-[11px] leading-relaxed text-[var(--text-primary)]">
              <code>{outputCode}</code>
            </pre>
          </div>

          <div className="border-t border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] p-4">
            <p className="flex items-center gap-1.5 font-mono text-[11px] font-semibold text-[var(--metric-accent)]">
              <ShieldCheck className="h-3.5 w-3.5" />
              <span>Lead Architect Governance Guardrails</span>
            </p>
            <ul className="mt-2 space-y-1.5 text-xs text-[var(--text-secondary)]">
              {guardrails.map((rule) => (
                <li key={rule} className="flex items-start gap-2">
                  <span aria-hidden="true" className="text-[var(--metric-accent)]">
                    •
                  </span>
                  <span>{rule}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-subtle)] pt-4">
        <p className="font-mono text-[11px] text-[var(--text-muted)]">
          AI accelerates scaffolding &amp; test coverage; human architectural review owns quality.
        </p>
        <button
          type="button"
          onClick={() =>
            onAskAiTwin(`How does Mohit apply AI & ${activeLab.label} in enterprise teams?`)
          }
          className="inline-flex items-center gap-2 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface-muted)] px-3.5 py-1.5 font-mono text-xs font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent)]"
        >
          <Bot className="h-3.5 w-3.5 text-[var(--accent)]" />
          <span>Discuss Workflow with AI Twin</span>
        </button>
      </div>
    </div>
  );
};
