import React from 'react';
import { Bot, ChevronRight, GraduationCap, MapPin, ShieldCheck, Sparkles } from 'lucide-react';
import { CAREER_TIMELINE, type TechCategory, type TimelineEntry } from '../data/portfolioData';

interface TimelineMissionConsoleProps {
  selectedRoleId: string;
  onSelectRoleId: (id: string) => void;
  onAskAiTwin: (prompt: string) => void;
  onSelectTechTag: (category: TechCategory) => void;
}

export const TimelineMissionConsole: React.FC<TimelineMissionConsoleProps> = ({
  selectedRoleId,
  onSelectRoleId,
  onAskAiTwin,
  onSelectTechTag,
}) => {
  const activeEntry: TimelineEntry =
    CAREER_TIMELINE.find((entry) => entry.id === selectedRoleId) ?? CAREER_TIMELINE[0];

  const handleTagClick = (tag: string) => {
    const lower = tag.toLowerCase();
    if (lower.includes('three') || lower.includes('webgl')) {
      onSelectTechTag('AI & Data Viz');
    } else if (lower.includes('bdd') || lower.includes('azure')) {
      onSelectTechTag('Testing & CI/CD');
    } else if (lower.includes('nx') || lower.includes('micro') || lower.includes('wcag') || lower.includes('coe')) {
      onSelectTechTag('Architecture');
    } else {
      onSelectTechTag('Frontend & State');
    }
  };

  return (
    <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
      {/* Left Rail: Interactive Neural Career Trajectory */}
      <div className="relative pl-6 sm:pl-8 lg:col-span-5">
        <div
          aria-hidden="true"
          className="absolute top-3 bottom-3 left-2 w-0.5 bg-gradient-to-b from-[#00F0FF] via-[#B026FF] to-[#00FF9D] shadow-[0_0_12px_rgba(0,240,255,0.5)] sm:left-3"
        />

        <div className="space-y-3.5">
          {CAREER_TIMELINE.map((entry) => {
            const isSelected = entry.id === activeEntry.id;
            return (
              <div key={entry.id} className="relative">
                <span
                  aria-hidden="true"
                  className={`absolute -left-[22px] top-6 h-3 w-3 rounded-full border-2 border-[#05050A] transition-transform sm:-left-[26px] ${
                    isSelected
                      ? 'scale-125 bg-[#00F0FF] shadow-[0_0_14px_#00F0FF]'
                      : 'bg-slate-600'
                  }`}
                />

                <button
                  type="button"
                  onClick={() => onSelectRoleId(entry.id)}
                  aria-pressed={isSelected}
                  className={`group flex w-full items-center justify-between gap-3 rounded-xl border p-4 text-left transition-all duration-200 hover:-translate-y-0.5 ${
                    isSelected
                      ? 'border-[#00F0FF] bg-[#0b1329]/95 shadow-[0_0_28px_rgba(0,240,255,0.3)]'
                      : 'border-cyan-500/25 bg-[#0a0f1f]/75 hover:border-[#00F0FF]/65 hover:bg-[#0b1329]/85 hover:shadow-[0_0_18px_rgba(0,240,255,0.18)]'
                  }`}
                >
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] text-slate-400">
                      <span className={isSelected ? 'text-[#00F0FF]' : 'text-cyan-300/80'}>
                        {entry.period}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{entry.domain}</span>
                    </div>

                    <p className="mt-1 truncate font-display text-base font-bold text-white">
                      {entry.company}
                    </p>
                    <p className="mt-0.5 truncate text-xs text-slate-300">{entry.role}</p>
                    <p className="mt-1.5 font-mono text-[11px] text-[#00FF9D]">
                      {entry.highlightBadge}
                    </p>
                  </div>

                  <ChevronRight
                    className={`h-4 w-4 shrink-0 transition-transform ${
                      isSelected
                        ? 'translate-x-0.5 text-[#00F0FF]'
                        : 'text-slate-500 group-hover:text-cyan-300'
                    }`}
                  />
                </button>
              </div>
            );
          })}

          {/* Academic Foundation Node */}
          <div className="relative pt-1">
            <span
              aria-hidden="true"
              className="absolute -left-[22px] top-6 h-3 w-3 rounded-full border-2 border-[#05050A] bg-[#00FF9D] shadow-[0_0_10px_#00FF9D] sm:-left-[26px]"
            />
            <div className="rounded-xl border border-emerald-400/45 bg-[#08121f]/85 p-4 shadow-[0_0_22px_rgba(0,255,157,0.14)] backdrop-blur-md">
              <div className="flex items-start gap-3">
                <div className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-emerald-400/40 bg-emerald-500/15 text-[#00FF9D]">
                  <GraduationCap className="h-4 w-4" />
                </div>
                <div className="min-w-0">
                  <p className="font-mono text-[11px] text-[#00FF9D]">
                    Education · 2007–2011
                  </p>
                  <p className="mt-0.5 font-display text-sm font-bold text-white">
                    B.Tech in Computer Science &amp; Engineering
                  </p>
                  <p className="mt-0.5 text-xs text-slate-400">
                    Sunder Deep Engineering College · UPTU India
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Right Console: Chamfered Cybertronic Role Dossier */}
      <div className="lg:col-span-7">
        <div className="neon-border-flow rounded-2xl bg-gradient-to-br from-[#00F0FF]/85 via-[#B026FF]/75 to-[#00FF9D]/80 p-[1.5px] shadow-[0_0_38px_rgba(0,240,255,0.22)]">
          <div className="hud-chamfer-card relative overflow-hidden bg-[#070d20]/95 p-6 backdrop-blur-md sm:p-8">
            {/* Subtle Cyber Scanline Beam */}
            <div
              aria-hidden="true"
              className="cyber-scan-beam pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-[#00F0FF]/10 to-transparent"
            />

            <div className="relative z-10">
              {/* Header & Metadata */}
              <div className="flex flex-col gap-4 border-b border-cyan-500/20 pb-5 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-slate-400">
                    <span className="text-[#00F0FF]">{activeEntry.period}</span>
                    <span aria-hidden="true">·</span>
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="h-3.5 w-3.5 text-purple-300" />
                      {activeEntry.location}
                    </span>
                  </div>

                  <h3 className="mt-2 font-display text-2xl font-bold text-white">
                    {activeEntry.role}
                  </h3>
                  <p className="mt-0.5 font-display text-base font-semibold text-cyan-300">
                    {activeEntry.company}
                  </p>
                  {activeEntry.client && (
                    <p className="mt-1 font-mono text-xs text-purple-300">{activeEntry.client}</p>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => onAskAiTwin(activeEntry.aiQuestion)}
                  className="inline-flex shrink-0 items-center gap-2 rounded-xl border border-purple-400/50 bg-purple-500/15 px-3.5 py-2 font-mono text-xs font-semibold text-purple-200 transition-all hover:border-[#B026FF] hover:bg-purple-500/25 hover:text-white whitespace-nowrap"
                >
                  <Bot className="h-3.5 w-3.5 text-[#B026FF]" />
                  <span>Ask AI Twin</span>
                </button>
              </div>

              {/* Summary */}
              <p className="mt-5 text-sm leading-relaxed text-slate-200 sm:text-base">
                {activeEntry.summary}
              </p>

              {/* Verified Impact Telemetry Bars */}
              <div className="mt-6 grid grid-cols-1 gap-3.5 sm:grid-cols-3">
                {activeEntry.metrics.map((metric) => (
                  <div
                    key={metric.label}
                    className="rounded-xl border border-cyan-500/20 bg-[#05050A]/75 p-3.5"
                  >
                    <p className="font-mono text-lg font-bold text-[#00FF9D] tabular-nums">
                      {metric.value}
                    </p>
                    <p className="mt-0.5 text-xs text-slate-300">{metric.label}</p>
                    <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-slate-800">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-[#00F0FF] to-[#00FF9D]"
                        style={{ width: `${metric.percent}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              {/* Key Engineering Achievements */}
              <div className="mt-6">
                <p className="flex items-center gap-2 font-mono text-xs font-semibold text-[#00F0FF]">
                  <ShieldCheck className="h-4 w-4" />
                  <span>Verified Architectural Impact</span>
                </p>
                <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-slate-300">
                  {activeEntry.achievements.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <Sparkles className="mt-1 h-3.5 w-3.5 shrink-0 text-[#00FF9D]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Interactive Stack Links */}
              <div className="mt-6 border-t border-cyan-500/15 pt-4">
                <p className="font-mono text-[11px] text-slate-400">
                  Click any technology below to inspect it in the Tech Matrix:
                </p>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {activeEntry.tags.map((tag) => (
                    <button
                      key={tag}
                      type="button"
                      onClick={() => handleTagClick(tag)}
                      className="rounded-lg border border-cyan-500/35 bg-[#05050A]/80 px-3 py-1 font-mono text-xs text-cyan-200 transition-colors hover:border-[#00F0FF] hover:text-white whitespace-nowrap"
                    >
                      {tag}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
