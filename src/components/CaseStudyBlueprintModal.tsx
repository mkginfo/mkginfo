import React, { useEffect, useState } from 'react';
import { Award, Bot, Box, Compass, Cpu, Layers, UserCheck, X } from 'lucide-react';
import type { BlueprintNode, CaseStudy } from '../data/portfolioData';

interface CaseStudyBlueprintModalProps {
  study: CaseStudy | null;
  onClose: () => void;
  onLaunch3D: () => void;
  onAskAiTwin: (prompt: string) => void;
}

export const CaseStudyBlueprintModal: React.FC<CaseStudyBlueprintModalProps> = ({
  study,
  onClose,
  onLaunch3D,
  onAskAiTwin,
}) => {
  const [selectedNodeId, setSelectedNodeId] = useState<string>('');

  useEffect(() => {
    if (study && study.blueprintNodes.length > 0) {
      setSelectedNodeId(study.blueprintNodes[0].id);
    }
  }, [study]);

  useEffect(() => {
    if (!study) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [study, onClose]);

  if (!study) return null;

  const activeNode: BlueprintNode =
    study.blueprintNodes.find((n) => n.id === selectedNodeId) ?? study.blueprintNodes[0];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="blueprint-modal-title"
      onClick={onClose}
    >
      <div
        className="theme-card hud-reticle w-full max-w-4xl overflow-hidden rounded-2xl text-[var(--text-primary)] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3 border-b border-[var(--border-subtle)] px-4 py-3 sm:px-6 sm:py-4">
          <div>
            <p className="font-mono text-[11px] font-semibold text-[var(--metric-accent)] sm:text-xs">
              Architecture Blueprint · {study.domain}
            </p>
            <h2
              id="blueprint-modal-title"
              className="mt-0.5 text-lg font-bold text-[var(--text-primary)] sm:text-xl"
            >
              {study.title}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close architecture blueprint modal"
            className="inline-flex h-9 w-9 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] text-[var(--text-secondary)] hover:border-[var(--accent)] hover:text-[var(--text-primary)]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-[82vh] space-y-5 overflow-y-auto p-4 sm:p-6">
          <div>
            <p className="font-mono text-xs font-semibold text-[var(--accent)]">
              Interactive System Topology (Select any node to inspect)
            </p>

            <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {study.blueprintNodes.map((node, index) => {
                const isSelected = node.id === activeNode.id;
                return (
                  <button
                    key={node.id}
                    type="button"
                    onClick={() => setSelectedNodeId(node.id)}
                    aria-pressed={isSelected}
                    className={`rounded-xl border p-4 text-left transition-all ${
                      isSelected
                        ? 'hud-reticle border-[var(--accent)] bg-[var(--accent-soft)] shadow-[0_0_16px_var(--glow-primary)]'
                        : 'border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] hover:border-[var(--border-strong)]'
                    }`}
                  >
                    <p className="font-mono text-[10px] font-semibold text-[var(--accent-secondary)]">
                      0{index + 1}. {node.layer}
                    </p>
                    <p className="mt-1 font-display text-sm font-bold text-[var(--text-primary)]">
                      {node.label}
                    </p>
                  </button>
                );
              })}
            </div>

            <div className="mt-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] p-4">
              <div className="flex items-start gap-3">
                <Cpu className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" />
                <div>
                  <p className="font-mono text-xs font-semibold text-[var(--metric-accent)]">
                    {activeNode.label} · {activeNode.layer}
                  </p>
                  <p className="mt-1 text-sm text-[var(--text-secondary)]">{activeNode.detail}</p>
                </div>
              </div>
            </div>
          </div>

          {/* 5 Structured Case Study Dimensions */}
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] p-4">
              <p className="flex items-center gap-1.5 font-mono text-xs font-semibold text-[var(--accent-secondary)]">
                <Compass className="h-3.5 w-3.5" />
                <span>Business Challenge</span>
              </p>
              <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                {study.challenge}
              </p>
            </div>

            <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] p-4">
              <p className="flex items-center gap-1.5 font-mono text-xs font-semibold text-[var(--accent)]">
                <Cpu className="h-3.5 w-3.5" />
                <span>Engineering Approach</span>
              </p>
              <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                {study.engineeringApproach}
              </p>
            </div>

            <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] p-4">
              <p className="flex items-center gap-1.5 font-mono text-xs font-semibold text-[var(--metric-accent)]">
                <Layers className="h-3.5 w-3.5" />
                <span>Architecture &amp; Technology</span>
              </p>
              <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                {study.architectureSolution}
              </p>
            </div>

            <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] p-4">
              <p className="flex items-center gap-1.5 font-mono text-xs font-semibold text-[var(--accent)]">
                <UserCheck className="h-3.5 w-3.5" />
                <span>My Contribution</span>
              </p>
              <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                {study.myContribution}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border-subtle)] pt-4 text-xs">
            <div className="flex flex-wrap items-center gap-2 font-mono text-[var(--text-secondary)]">
              <Award className="h-4 w-4 text-[var(--metric-accent)] shrink-0" />
              <span className="font-semibold text-[var(--metric-accent)]">
                Verified Outcome: {study.metrics.join(' · ')}
              </span>
              <span className="mx-1 text-[var(--text-muted)]">|</span>
              <span className="text-[var(--text-muted)]">{study.stack.join(' · ')}</span>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {study.has3DPreview && (
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onLaunch3D();
                  }}
                  className="inline-flex items-center gap-2 rounded-lg border border-[var(--metric-accent)] bg-[var(--metric-soft)] px-4 py-2 font-mono text-xs font-semibold text-[var(--metric-accent)]"
                >
                  <Box className="h-4 w-4" />
                  <span>Open 3D Aircraft Model</span>
                </button>
              )}

              <button
                type="button"
                onClick={() => {
                  const title = study.title;
                  onClose();
                  onAskAiTwin(`Tell me about the architecture and outcomes of ${title}`);
                }}
                className="hud-btn-primary inline-flex items-center gap-2 rounded-lg px-4 py-2 font-mono text-xs font-semibold"
              >
                <Bot className="h-4 w-4" />
                <span>Ask AI Twin</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
