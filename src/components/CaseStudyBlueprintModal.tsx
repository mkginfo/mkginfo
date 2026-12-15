import React, { useEffect, useState } from 'react';
import { Bot, Box, Cpu, Layers, X } from 'lucide-react';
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
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#05050A]/90 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="blueprint-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl overflow-hidden rounded-2xl border border-cyan-500/45 bg-[#080d1d] text-slate-100 shadow-[0_0_50px_rgba(0,240,255,0.22)]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-3 border-b border-cyan-500/20 px-4 py-3 sm:px-6 sm:py-4">
          <div>
            <p className="font-mono text-[11px] text-[#00FF9D] sm:text-xs">
              Architecture Holo-Blueprint · {study.domain}
            </p>
            <h2 id="blueprint-modal-title" className="mt-0.5 text-lg font-bold text-white sm:text-xl">
              {study.title}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close architecture blueprint modal"
            className="inline-flex h-9 w-9 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-lg border border-slate-700 bg-[#05050A] text-slate-300 hover:border-[#00F0FF] hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Body */}
        <div className="max-h-[80vh] space-y-5 overflow-y-auto p-4 sm:p-6">
          {/* Interactive Topology Pipeline */}
          <div>
            <p className="font-mono text-xs font-semibold text-[#00F0FF]">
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
                        ? 'border-[#00F0FF] bg-[#0f1a36] shadow-[0_0_20px_rgba(0,240,255,0.25)]'
                        : 'border-slate-800 bg-[#05050A]/75 hover:border-cyan-500/45'
                    }`}
                  >
                    <p className="font-mono text-[10px] text-purple-300">
                      0{index + 1}. {node.layer}
                    </p>
                    <p className="mt-1 font-display text-sm font-bold text-white">{node.label}</p>
                  </button>
                );
              })}
            </div>

            {/* Active Node Detail Readout */}
            <div className="mt-3 rounded-xl border border-cyan-500/30 bg-[#05050A]/80 p-4">
              <div className="flex items-start gap-3">
                <Cpu className="mt-0.5 h-4 w-4 shrink-0 text-[#00F0FF]" />
                <div>
                  <p className="font-mono text-xs font-semibold text-[#00FF9D]">
                    {activeNode.label} · {activeNode.layer}
                  </p>
                  <p className="mt-1 text-sm text-slate-200">{activeNode.detail}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Challenge vs Solution Split */}
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="rounded-xl border border-slate-800 bg-[#05050A]/65 p-4">
              <p className="font-mono text-xs font-semibold text-purple-300">Engineering Challenge</p>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">{study.challenge}</p>
            </div>

            <div className="rounded-xl border border-slate-800 bg-[#05050A]/65 p-4">
              <p className="flex items-center gap-1.5 font-mono text-xs font-semibold text-[#00FF9D]">
                <Layers className="h-3.5 w-3.5" />
                <span>Architectural Solution</span>
              </p>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                {study.architectureSolution}
              </p>
            </div>
          </div>

          {/* Metrics & Stack Summary */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-800 pt-4 text-xs">
            <div className="font-mono text-slate-300">
              <span className="text-[#00F0FF]">{study.metrics.join(' · ')}</span>
              <span className="mx-2 text-slate-600">|</span>
              <span className="text-slate-400">{study.stack.join(' · ')}</span>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {study.has3DPreview && (
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onLaunch3D();
                  }}
                  className="inline-flex items-center gap-2 rounded-lg border border-emerald-400/50 bg-emerald-500/15 px-4 py-2 font-mono text-xs font-semibold text-[#00FF9D] hover:bg-emerald-500/25"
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
                  onAskAiTwin(`Tell me about the architecture and metrics of ${title}`);
                }}
                className="inline-flex items-center gap-2 rounded-lg bg-[#00F0FF] px-4 py-2 font-mono text-xs font-bold text-[#05050A] hover:bg-cyan-300"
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
