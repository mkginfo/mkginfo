import React, { useState } from 'react';
import { Bot, Check, Copy, ShieldCheck, Sparkles, Terminal } from 'lucide-react';
import { AI_WORKFLOW_LABS, type AiWorkflowBlueprint } from '../data/portfolioData';

interface AiWorkflowStudioProps {
  onAskAiTwin: (prompt: string) => void;
}

export const AiWorkflowStudio: React.FC<AiWorkflowStudioProps> = ({ onAskAiTwin }) => {
  const [selectedId, setSelectedId] = useState<string>(AI_WORKFLOW_LABS[0].id);
  const [copied, setCopied] = useState(false);

  const activeLab: AiWorkflowBlueprint =
    AI_WORKFLOW_LABS.find((lab) => lab.id === selectedId) ?? AI_WORKFLOW_LABS[0];

  const handleCopyPrompt = async () => {
    try {
      await navigator.clipboard.writeText(activeLab.prompt);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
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
            Inspect how Mohit structures GitHub Copilot &amp; prompt blueprints across production
            Angular/Nx, Playwright QA, WCAG 2.2, and PR reviews.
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

      {/* Dual Pane: Structured Prompt vs Synthesised Output */}
      <div className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-2">
        <div className="cyber-glow-card flex flex-col overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-code)]">
          <div className="flex items-center justify-between gap-2 border-b border-[var(--border-subtle)] bg-[var(--bg-surface-muted)]/60 px-4 py-2.5">
            <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold text-[var(--accent-secondary)]">
              <span className="inline-flex items-center gap-1" aria-hidden="true">
                <span className="h-2 w-2 rounded-full bg-[var(--accent)]" />
                <span className="h-2 w-2 rounded-full bg-[var(--accent-secondary)]" />
              </span>
              <Terminal className="h-3.5 w-3.5" />
              <span>Structured Copilot Prompt</span>
            </span>
            <button
              type="button"
              onClick={handleCopyPrompt}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 py-1 font-mono text-[11px] text-[var(--text-secondary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--text-primary)]"
            >
              {copied ? (
                <>
                  <Check className="h-3 w-3 text-[var(--metric-accent)]" />
                  <span className="text-[var(--metric-accent)]">Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-3 w-3" />
                  <span>Copy Prompt</span>
                </>
              )}
            </button>
          </div>
          <pre className="flex-1 overflow-x-auto p-4 font-mono text-xs leading-relaxed text-[var(--text-secondary)] whitespace-pre-wrap">
            {activeLab.prompt}
          </pre>
        </div>

        <div className="cyber-glow-card flex flex-col justify-between overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-code)]">
          <div>
            <div className="flex items-center justify-between gap-2 border-b border-[var(--border-subtle)] bg-[var(--bg-surface-muted)]/60 px-4 py-2.5">
              <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold text-[var(--accent)]">
                <span className="h-2 w-2 rounded-full bg-[var(--metric-accent)] shadow-[0_0_8px_var(--metric-accent)]" />
                <span>{activeLab.outputTitle}</span>
              </span>
              <span className="font-mono text-[10px] text-[var(--text-muted)]">
                TypeScript · WCAG 2.2
              </span>
            </div>
            <pre className="overflow-x-auto p-4 font-mono text-[11px] leading-relaxed text-[var(--text-primary)]">
              <code>{activeLab.outputCode}</code>
            </pre>
          </div>

          <div className="border-t border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] p-4">
            <p className="flex items-center gap-1.5 font-mono text-[11px] font-semibold text-[var(--metric-accent)]">
              <ShieldCheck className="h-3.5 w-3.5" />
              <span>Lead Architect Governance Guardrails</span>
            </p>
            <ul className="mt-2 space-y-1.5 text-xs text-[var(--text-secondary)]">
              {activeLab.guardrails.map((rule) => (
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
