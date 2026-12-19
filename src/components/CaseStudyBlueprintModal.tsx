import React, { useEffect, useState } from 'react';
import {
  Award,
  Bot,
  Box,
  ChevronLeft,
  ChevronRight,
  Compass,
  Cpu,
  Layers,
  Pause,
  Play,
  UserCheck,
  X,
} from 'lucide-react';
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
  const [selectedIndex, setSelectedIndex] = useState<number>(0);
  const [isAutoTour, setIsAutoTour] = useState<boolean>(false);

  useEffect(() => {
    if (study && study.blueprintNodes.length > 0) {
      setSelectedIndex(0);
      setIsAutoTour(false);
    }
  }, [study]);

  useEffect(() => {
    if (!study || !isAutoTour || study.blueprintNodes.length <= 1) return;
    const timer = window.setInterval(() => {
      setSelectedIndex((prev) => (prev + 1) % study.blueprintNodes.length);
    }, 3400);
    return () => window.clearInterval(timer);
  }, [study, isAutoTour]);

  useEffect(() => {
    if (!study) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') {
        setIsAutoTour(false);
        setSelectedIndex((prev) => (prev + 1) % study.blueprintNodes.length);
      }
      if (e.key === 'ArrowLeft') {
        setIsAutoTour(false);
        setSelectedIndex(
          (prev) => (prev - 1 + study.blueprintNodes.length) % study.blueprintNodes.length
        );
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [study, onClose]);

  if (!study) return null;

  const totalSteps = study.blueprintNodes.length;
  const safeIndex = Math.min(selectedIndex, Math.max(0, totalSteps - 1));
  const activeNode: BlueprintNode = study.blueprintNodes[safeIndex];
  const progressPct = totalSteps > 0 ? Math.round(((safeIndex + 1) / totalSteps) * 100) : 100;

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
              Interactive Architecture Walkthrough · {study.domain}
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
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] text-[var(--text-secondary)] hover:border-[var(--accent)] hover:text-[var(--text-primary)]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-[82vh] space-y-5 overflow-y-auto p-4 sm:p-6">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="font-mono text-xs font-semibold text-[var(--accent)]">
                Step {safeIndex + 1} of {totalSteps} · {activeNode.layer}
              </p>
              <div className="flex items-center gap-1.5 font-mono text-[11px]">
                <button
                  type="button"
                  onClick={() => {
                    setIsAutoTour(false);
                    setSelectedIndex((prev) => (prev - 1 + totalSteps) % totalSteps);
                  }}
                  aria-label="Previous architecture step"
                  className="inline-flex min-h-[34px] items-center gap-1 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] px-2.5 text-[var(--text-secondary)] hover:border-[var(--accent)] hover:text-[var(--text-primary)]"
                >
                  <ChevronLeft className="h-3.5 w-3.5" />
                  <span>Prev</span>
                </button>
                <button
                  type="button"
                  onClick={() => setIsAutoTour((prev) => !prev)}
                  className={`inline-flex min-h-[34px] items-center gap-1 rounded-lg border px-2.5 transition-colors ${
                    isAutoTour
                      ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)] font-semibold'
                      : 'border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] text-[var(--text-secondary)] hover:border-[var(--accent)]'
                  }`}
                >
                  {isAutoTour ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                  <span>{isAutoTour ? 'Pause' : 'Walkthrough'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setIsAutoTour(false);
                    setSelectedIndex((prev) => (prev + 1) % totalSteps);
                  }}
                  aria-label="Next architecture step"
                  className="inline-flex min-h-[34px] items-center gap-1 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] px-2.5 text-[var(--text-secondary)] hover:border-[var(--accent)] hover:text-[var(--text-primary)]"
                >
                  <span>Next</span>
                  <ChevronRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-[var(--bg-surface-muted)]">
              <div
                className="hud-progress-glow h-full rounded-full transition-all duration-300"
                style={{ width: `${progressPct}%` }}
              />
            </div>

            <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {study.blueprintNodes.map((node, index) => {
                const isSelected = index === safeIndex;
                return (
                  <button
                    key={node.id}
                    type="button"
                    onClick={() => {
                      setIsAutoTour(false);
                      setSelectedIndex(index);
                    }}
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

            <div className="mt-3 rounded-xl border border-[var(--accent)]/35 bg-[var(--bg-surface-muted)] p-4">
              <div className="flex items-start gap-3">
                <Cpu className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" />
                <div>
                  <p className="font-mono text-xs font-semibold text-[var(--metric-accent)]">
                    0{safeIndex + 1} · {activeNode.label} ({activeNode.layer})
                  </p>
                  <p className="mt-1 text-sm text-[var(--text-secondary)]">{activeNode.detail}</p>
                  <p className="mt-2 font-mono text-[10px] text-[var(--text-muted)]">
                    Tip: Use Left/Right arrow keys to step through each architecture layer.
                  </p>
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
