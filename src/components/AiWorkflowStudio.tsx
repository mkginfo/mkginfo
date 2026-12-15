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
    <div className="neon-border-flow rounded-2xl bg-gradient-to-r from-[#B026FF]/80 via-[#00F0FF]/75 to-[#00FF9D]/80 p-[1.5px] shadow-[0_0_36px_rgba(176,38,255,0.2)]">
      <div className="hud-chamfer-card bg-[#070d20]/95 p-5 backdrop-blur-md sm:p-8">
        {/* Top Header + Workflow Selector */}
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="flex items-center gap-2 font-mono text-xs font-semibold text-[#B026FF]">
              <Sparkles className="h-3.5 w-3.5 text-[#00F0FF]" />
              <span>AI-Driven Engineering Workflow Workbench</span>
            </p>
            <h3 className="mt-1.5 text-xl font-bold text-white sm:text-2xl">
              Prompt → Architect → Human Governance
            </h3>
            <p className="mt-1 text-xs text-slate-400 sm:text-sm">
              Inspect how Mohit structures GitHub Copilot &amp; prompt blueprints across production
              Angular/Nx, Playwright QA, WCAG 2.2, and PR reviews.
            </p>
          </div>

          <div className="flex flex-wrap gap-1.5 rounded-xl border border-cyan-500/30 bg-[#05050A] p-1 self-start">
            {AI_WORKFLOW_LABS.map((lab) => {
              const active = lab.id === activeLab.id;
              return (
                <button
                  key={lab.id}
                  type="button"
                  onClick={() => setSelectedId(lab.id)}
                  aria-pressed={active}
                  className={`rounded-lg px-3 py-1.5 font-mono text-xs font-medium transition-colors whitespace-nowrap ${
                    active
                      ? 'bg-[#00F0FF] font-bold text-[#05050A] shadow-[0_0_12px_rgba(0,240,255,0.4)]'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  {lab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Workflow Header Strip */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-cyan-500/20 bg-[#05050A]/75 px-4 py-3">
          <div className="min-w-0">
            <p className="font-mono text-[11px] text-[#00FF9D]">{activeLab.domainContext}</p>
            <p className="mt-0.5 font-display text-base font-bold text-white">
              {activeLab.title}
            </p>
          </div>
          <span className="font-mono text-xs font-semibold text-[#00F0FF]">
            {activeLab.impactLabel}
          </span>
        </div>

        {/* Dual Pane: Structured Prompt vs Synthesised Output */}
        <div className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-2">
          {/* Left: Structured Engineering Prompt */}
          <div className="flex flex-col rounded-xl border border-purple-500/30 bg-[#05050A]/85">
            <div className="flex items-center justify-between gap-2 border-b border-purple-500/20 px-4 py-2.5">
              <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold text-purple-300">
                <Terminal className="h-3.5 w-3.5 text-[#B026FF]" />
                <span>Structured Copilot Prompt</span>
              </span>
              <button
                type="button"
                onClick={handleCopyPrompt}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-[#070d20] px-2.5 py-1 font-mono text-[11px] text-slate-300 transition-colors hover:border-[#00F0FF] hover:text-white"
              >
                {copied ? (
                  <>
                    <Check className="h-3 w-3 text-[#00FF9D]" />
                    <span className="text-[#00FF9D]">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3 w-3" />
                    <span>Copy Prompt</span>
                  </>
                )}
              </button>
            </div>
            <pre className="flex-1 overflow-x-auto p-4 font-mono text-xs leading-relaxed text-slate-200 whitespace-pre-wrap">
              {activeLab.prompt}
            </pre>
          </div>

          {/* Right: Synthesised Output + Human Governance Guardrails */}
          <div className="flex flex-col justify-between rounded-xl border border-cyan-500/30 bg-[#05050A]/85">
            <div>
              <div className="flex items-center justify-between gap-2 border-b border-cyan-500/20 px-4 py-2.5">
                <span className="font-mono text-xs font-semibold text-[#00F0FF]">
                  {activeLab.outputTitle}
                </span>
                <span className="font-mono text-[10px] text-slate-400">TypeScript / WCAG 2.2</span>
              </div>
              <pre className="overflow-x-auto p-4 font-mono text-[11px] leading-relaxed text-cyan-100">
                <code>{activeLab.outputCode}</code>
              </pre>
            </div>

            <div className="border-t border-slate-800/90 bg-[#070d20]/70 p-4">
              <p className="flex items-center gap-1.5 font-mono text-[11px] font-semibold text-[#00FF9D]">
                <ShieldCheck className="h-3.5 w-3.5" />
                <span>Lead Architect Governance Guardrails</span>
              </p>
              <ul className="mt-2 space-y-1.5 text-xs text-slate-300">
                {activeLab.guardrails.map((rule) => (
                  <li key={rule} className="flex items-start gap-2">
                    <span aria-hidden="true" className="text-[#00FF9D]">
                      •
                    </span>
                    <span>{rule}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-cyan-500/20 pt-4">
          <p className="font-mono text-[11px] text-slate-400">
            AI accelerates scaffolding &amp; test coverage; human architectural review owns quality.
          </p>
          <button
            type="button"
            onClick={() =>
              onAskAiTwin(`How does Mohit apply AI & ${activeLab.label} in enterprise teams?`)
            }
            className="inline-flex items-center gap-2 rounded-lg border border-purple-400/50 bg-purple-500/15 px-3.5 py-1.5 font-mono text-xs font-semibold text-purple-200 transition-colors hover:border-[#B026FF] hover:text-white"
          >
            <Bot className="h-3.5 w-3.5 text-[#B026FF]" />
            <span>Discuss Workflow with AI Twin</span>
          </button>
        </div>
      </div>
    </div>
  );
};
