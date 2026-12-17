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
      onSelectTechTag('UI, Analytics & Viz');
    } else if (lower.includes('bdd') || lower.includes('playwright')) {
      onSelectTechTag('Testing');
    } else if (lower.includes('azure')) {
      onSelectTechTag('Engineering & Delivery');
    } else if (lower.includes('signal') || lower.includes('ngrx')) {
      onSelectTechTag('State Management');
    } else if (lower.includes('ionic')) {
      onSelectTechTag('Hybrid Apps');
    } else if (
      lower.includes('nx') ||
      lower.includes('micro') ||
      lower.includes('design') ||
      lower.includes('coe') ||
      lower.includes('center')
    ) {
      onSelectTechTag('Architecture');
    } else {
      onSelectTechTag('Front-End');
    }
  };

  return (
    <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
      {/* Left Rail: Interactive Career Trajectory */}
      <div className="relative pl-6 sm:pl-8 lg:col-span-5">
        <div
          aria-hidden="true"
          className="absolute top-3 bottom-3 left-2 w-0.5 rounded-full bg-gradient-to-b from-[var(--accent)] via-[var(--accent-secondary)] to-[var(--metric-accent)] opacity-75 sm:left-3"
        />

        <div className="space-y-3.5">
          {CAREER_TIMELINE.map((entry) => {
            const isSelected = entry.id === activeEntry.id;
            return (
              <div key={entry.id} className="relative">
                <span
                  aria-hidden="true"
                  className={`absolute -left-[22px] top-6 h-3 w-3 rounded-full border-2 border-[var(--bg-canvas)] transition-all sm:-left-[26px] ${
                    isSelected
                      ? 'scale-125 bg-[var(--accent)] ring-4 ring-[var(--accent-soft)] shadow-[0_0_12px_var(--glow-primary)]'
                      : 'bg-[var(--border-strong)]'
                  }`}
                />

                <button
                  type="button"
                  onClick={() => onSelectRoleId(entry.id)}
                  aria-pressed={isSelected}
                  className={`holo-sheen cyber-glow-card group flex w-full items-center justify-between gap-3 rounded-xl border p-4 text-left transition-all duration-150 ${
                    isSelected
                      ? 'hud-reticle border-[var(--accent)] bg-[var(--bg-surface)] shadow-[0_0_22px_var(--glow-primary)]'
                      : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:border-[var(--border-strong)]'
                  }`}
                >
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] text-[var(--text-muted)]">
                      <span className={isSelected ? 'font-semibold text-[var(--accent)]' : ''}>
                        {entry.period}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{entry.domain}</span>
                    </div>

                    <p className="mt-1 truncate font-display text-base font-bold text-[var(--text-primary)]">
                      {entry.company}
                    </p>
                    <p className="mt-0.5 truncate text-xs text-[var(--text-secondary)]">
                      {entry.role}
                    </p>
                    <p className="mt-1.5 font-mono text-[11px] font-medium text-[var(--metric-accent)]">
                      {entry.highlightBadge}
                    </p>
                  </div>

                  <ChevronRight
                    className={`h-4 w-4 shrink-0 transition-transform ${
                      isSelected
                        ? 'translate-x-0.5 text-[var(--accent)]'
                        : 'text-[var(--text-muted)] group-hover:text-[var(--accent)]'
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
              className="absolute -left-[22px] top-6 h-3 w-3 rounded-full border-2 border-[var(--bg-canvas)] bg-[var(--metric-accent)] sm:-left-[26px]"
            />
            <div className="theme-card cyber-glow-card hud-reticle rounded-xl p-4">
              <div className="flex items-start gap-3">
                <div className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[var(--metric-accent)]/35 bg-[var(--metric-soft)] text-[var(--metric-accent)] shadow-[0_0_12px_var(--glow-primary)]">
                  <GraduationCap className="h-4 w-4" />
                </div>
                <div className="min-w-0">
                  <p className="font-mono text-[11px] font-medium text-[var(--metric-accent)]">
                    Education · 2007–2011
                  </p>
                  <p className="mt-0.5 font-display text-sm font-bold text-[var(--text-primary)]">
                    B.Tech in Computer Science &amp; Engineering
                  </p>
                  <p className="mt-0.5 text-xs text-[var(--text-muted)]">
                    Sunder Deep Engineering College · UPTU India
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Right Console: Role Dossier */}
      <div className="lg:col-span-7">
        <div className="theme-card cyber-glow-card hud-reticle rounded-2xl p-6 sm:p-8">
          <div className="flex flex-col gap-4 border-b border-[var(--border-subtle)] pb-5 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-[var(--text-muted)]">
                <span className="font-semibold text-[var(--accent)]">{activeEntry.period}</span>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1">
                  <MapPin className="h-3.5 w-3.5" />
                  {activeEntry.location}
                </span>
              </div>

              <h3 className="mt-2 font-display text-2xl font-bold text-[var(--text-primary)]">
                {activeEntry.role}
              </h3>
              <p className="mt-0.5 font-display text-base font-semibold text-[var(--accent)]">
                {activeEntry.company}
              </p>
              {activeEntry.sectorContext && (
                <p className="mt-1 font-mono text-xs text-[var(--text-secondary)]">
                  {activeEntry.sectorContext}
                </p>
              )}
            </div>

            <button
              type="button"
              onClick={() => onAskAiTwin(activeEntry.aiQuestion)}
              className="inline-flex shrink-0 items-center gap-2 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface-muted)] px-3.5 py-2 font-mono text-xs font-semibold text-[var(--text-primary)] transition-all hover:border-[var(--accent)] hover:shadow-[0_0_14px_var(--glow-primary)] whitespace-nowrap"
            >
              <Bot className="h-3.5 w-3.5 text-[var(--accent)]" />
              <span>Ask AI Twin</span>
            </button>
          </div>

          <p className="mt-5 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
            {activeEntry.summary}
          </p>

          {/* Verified Impact Telemetry Bars */}
          <div className="mt-6 grid grid-cols-1 gap-3.5 sm:grid-cols-3">
            {activeEntry.metrics.map((metric) => (
              <div
                key={metric.label}
                className="hud-reticle rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] p-3.5 transition-colors hover:border-[var(--border-strong)]"
              >
                <p className="font-mono text-lg font-bold text-[var(--metric-accent)] tabular-nums">
                  {metric.value}
                </p>
                <p className="mt-0.5 text-xs text-[var(--text-secondary)]">{metric.label}</p>
                <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-[var(--border-subtle)]">
                  <div
                    className="hud-progress-glow h-full rounded-full transition-all duration-500"
                    style={{ width: `${metric.percent}%` }}
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Key Engineering Achievements */}
          <div className="mt-6">
            <p className="flex items-center gap-2 font-mono text-xs font-semibold text-[var(--accent)]">
              <ShieldCheck className="h-4 w-4" />
              <span>Verified Architectural Impact</span>
            </p>
            <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
              {activeEntry.achievements.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <Sparkles className="mt-1 h-3.5 w-3.5 shrink-0 text-[var(--metric-accent)]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Interactive Stack Links */}
          <div className="mt-6 border-t border-[var(--border-subtle)] pt-4">
            <p className="font-mono text-[11px] text-[var(--text-muted)]">
              Click any technology to filter it in the Mind Map &amp; Tech Stack view:
            </p>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {activeEntry.tags.map((tag) => (
                <button
                  key={tag}
                  type="button"
                  onClick={() => handleTagClick(tag)}
                  className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] px-3 py-1 font-mono text-xs text-[var(--text-primary)] transition-all hover:border-[var(--accent)] hover:text-[var(--accent)] hover:shadow-[0_0_12px_var(--glow-primary)] whitespace-nowrap"
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
