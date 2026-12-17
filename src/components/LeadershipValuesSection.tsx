import React from 'react';
import {
  Accessibility,
  Compass,
  GraduationCap,
  HeartHandshake,
  Leaf,
  Rocket,
  ShieldCheck,
} from 'lucide-react';
import { LEADERSHIP_VALUES, PORTFOLIO_PROFILE } from '../data/portfolioData';

const getValueIcon = (id: string) => {
  switch (id) {
    case 'excellence':
      return ShieldCheck;
    case 'people-first':
      return HeartHandshake;
    case 'mentoring':
      return Compass;
    case 'learning':
      return GraduationCap;
    case 'a11y':
      return Accessibility;
    case 'sustainable':
      return Leaf;
    default:
      return Rocket;
  }
};

export const LeadershipValuesSection: React.FC = () => {
  return (
    <section
      aria-labelledby="leadership-values-heading"
      className="theme-card cyber-glow-card hud-reticle rounded-2xl p-6 sm:p-8"
    >
      <div className="flex flex-col gap-3 border-b border-[var(--border-subtle)] pb-5 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="font-mono text-xs font-semibold text-[var(--accent)]">
            Leadership &amp; Professional Values
          </p>
          <h2
            id="leadership-values-heading"
            className="mt-1.5 text-2xl font-bold text-[var(--text-primary)] sm:text-3xl"
          >
            How People &amp; Architecture Thrive Together
          </h2>
        </div>

        <p className="font-mono text-xs font-semibold text-[var(--metric-accent)]">
          {PORTFOLIO_PROFILE.tagline}
        </p>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {LEADERSHIP_VALUES.map((val, idx) => {
          const Icon = getValueIcon(val.id);
          const toneClass =
            idx % 3 === 1
              ? 'border-[var(--accent-secondary)]/30 bg-[var(--accent-secondary-soft)] text-[var(--accent-secondary)]'
              : idx % 3 === 2
                ? 'border-[var(--metric-accent)]/30 bg-[var(--metric-soft)] text-[var(--metric-accent)]'
                : 'border-[var(--accent)]/30 bg-[var(--accent-soft)] text-[var(--accent)]';

          return (
            <div
              key={val.id}
              className="holo-sheen cyber-glow-card hud-reticle flex flex-col justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] p-5 transition-all hover:-translate-y-0.5 hover:border-[var(--border-strong)]"
            >
              <div>
                <div
                  className={`inline-flex h-10 w-10 items-center justify-center rounded-xl border ${toneClass}`}
                >
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-3.5 font-display text-base font-bold text-[var(--text-primary)]">
                  {val.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm">
                  {val.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
