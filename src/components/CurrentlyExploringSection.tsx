import React, { useState } from 'react';
import {
  Bot,
  Boxes,
  Compass,
  FlaskConical,
  Layers,
  Radar,
  Sparkles,
  Workflow,
} from 'lucide-react';
import { CURRENTLY_EXPLORING, type ExploringItem } from '../data/portfolioData';

type ExploringFilter = 'All' | 'Exploring Next' | 'Active Integration';

interface CurrentlyExploringSectionProps {
  onAskAiTwin: (prompt: string) => void;
}

const getTopicIcon = (id: string) => {
  switch (id) {
    case 'ai-agents':
    case 'prompt-eng':
      return Sparkles;
    case 'ai-sdlc':
      return Workflow;
    case 'nx-angular-next':
    case 'mfe-evolution':
      return Boxes;
    case 'visual-regression':
    case 'figma-playwright':
      return FlaskConical;
    case 'design-reuse':
      return Layers;
    default:
      return Compass;
  }
};

export const CurrentlyExploringSection: React.FC<CurrentlyExploringSectionProps> = ({
  onAskAiTwin,
}) => {
  const [filter, setFilter] = useState<ExploringFilter>('All');

  const items = CURRENTLY_EXPLORING.filter(
    (item) => filter === 'All' || item.stage === filter
  );

  return (
    <section
      aria-labelledby="currently-exploring-heading"
      className="theme-card cyber-glow-card hud-reticle rounded-2xl p-5 sm:p-8"
    >
      <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex items-start gap-3.5">
          <div className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[var(--border-strong)] bg-[var(--accent-secondary-soft)] text-[var(--accent-secondary)]">
            <Radar className="h-5 w-5" />
          </div>
          <div>
            <p className="font-mono text-xs font-semibold text-[var(--accent-secondary)]">
              Future Technology &amp; Continuous Learning
            </p>
            <h2
              id="currently-exploring-heading"
              className="mt-1 text-xl font-bold text-[var(--text-primary)] sm:text-2xl"
            >
              Currently Exploring vs. Active Production Integration
            </h2>
            <p className="mt-1 max-w-2xl text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm">
              Distinguishing capabilities deployed daily in enterprise platforms from emerging AI,
              automation, and architecture workflows under active research.
            </p>
          </div>
        </div>

        <div className="inline-flex flex-wrap gap-1 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] p-1 self-start font-mono text-xs">
          {(['All', 'Exploring Next', 'Active Integration'] as ExploringFilter[]).map((tab) => {
            const active = filter === tab;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => setFilter(tab)}
                aria-pressed={active}
                className={`rounded-lg px-3 py-1.5 transition-all whitespace-nowrap ${
                  active
                    ? 'hud-pill-active font-semibold'
                    : 'text-[var(--text-secondary)] hover:bg-[var(--bg-surface)] hover:text-[var(--text-primary)]'
                }`}
              >
                {tab}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {items.map((item: ExploringItem) => {
          const Icon = getTopicIcon(item.id);
          const isExploringNext = item.stage === 'Exploring Next';

          return (
            <div
              key={item.id}
              className="holo-sheen cyber-glow-card hud-reticle flex flex-col justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] p-5 transition-all hover:-translate-y-0.5 hover:border-[var(--border-strong)]"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div
                    className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border ${
                      isExploringNext
                        ? 'border-[var(--accent-secondary)]/35 bg-[var(--accent-secondary-soft)] text-[var(--accent-secondary)]'
                        : 'border-[var(--metric-accent)]/35 bg-[var(--metric-soft)] text-[var(--metric-accent)]'
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                  </div>
                  <span
                    className={`font-mono text-[11px] font-semibold ${
                      isExploringNext ? 'text-[var(--accent-secondary)]' : 'text-[var(--metric-accent)]'
                    }`}
                  >
                    {item.stage}
                  </span>
                </div>

                <h3 className="mt-3.5 font-display text-base font-bold text-[var(--text-primary)]">
                  {item.title}
                </h3>
                <p className="mt-0.5 font-mono text-[11px] text-[var(--accent)]">{item.focus}</p>
                <p className="mt-2.5 text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm">
                  {item.description}
                </p>
              </div>

              <div className="mt-4 border-t border-[var(--border-subtle)] pt-3">
                <button
                  type="button"
                  onClick={() =>
                    onAskAiTwin(`Explain Mohit's perspective on ${item.title}`)
                  }
                  className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold text-[var(--text-secondary)] transition-colors hover:text-[var(--accent)]"
                >
                  <Bot className="h-3.5 w-3.5 text-[var(--accent)]" />
                  <span>Explore with AI Twin</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
