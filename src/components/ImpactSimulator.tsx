import React, { useState } from 'react';
import { Gauge, Layers, ShieldCheck } from 'lucide-react';

export const ImpactSimulator: React.FC = () => {
  const [modernizationLevel, setModernizationLevel] = useState<number>(100);

  const isModern = modernizationLevel >= 50;

  const buildSpeed = Math.round(28 + (modernizationLevel / 100) * 66);
  const bundleEfficiency = Math.round(35 + (modernizationLevel / 100) * 60);
  const qaAutomation = Math.round(22 + (modernizationLevel / 100) * 73);

  const metrics = [
    {
      label: 'Build Speed & CI Caching',
      value: buildSpeed,
      note: isModern ? 'Nx affected builds + Azure Pipelines' : 'Full monolithic rebuilds',
      icon: Gauge,
      ringStart: 'var(--accent)',
      ringEnd: 'var(--accent-blue)',
      textColor: 'text-[var(--accent)]',
      gradId: 'sim-ring-speed',
    },
    {
      label: 'Bundle Efficiency & Green Web',
      value: bundleEfficiency,
      note: isModern ? 'Route lazy loading + Signals tree-shaking' : 'Coupled vendor bundle',
      icon: Layers,
      ringStart: 'var(--metric-accent)',
      ringEnd: 'var(--accent)',
      textColor: 'text-[var(--metric-accent)]',
      gradId: 'sim-ring-bundle',
    },
    {
      label: 'QA Automation & Regression',
      value: qaAutomation,
      note: isModern ? 'Copilot-authored Playwright + Cucumber BDD' : 'Manual regression cycles',
      icon: ShieldCheck,
      ringStart: 'var(--accent-secondary)',
      ringEnd: 'var(--accent)',
      textColor: 'text-[var(--accent-secondary)]',
      gradId: 'sim-ring-qa',
    },
  ];

  const radius = 26;
  const circumference = 2 * Math.PI * radius;

  return (
    <div className="theme-card cyber-glow-card hud-reticle rounded-2xl p-6 sm:p-8">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <p className="font-mono text-xs font-semibold text-[var(--accent)]">
            Interactive Architecture Impact Simulator
          </p>
          <h3 className="mt-1.5 text-2xl font-bold text-[var(--text-primary)]">
            Legacy Monolith vs. Nx + AI Workflow
          </h3>
          <p className="mt-1 text-sm text-[var(--text-muted)]">
            Select an architecture stage or drag the slider to simulate engineering gains across
            enterprise frontends.
          </p>
        </div>

        <div className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] p-1 self-start">
          <button
            type="button"
            onClick={() => setModernizationLevel(0)}
            className={`rounded-lg px-3.5 py-2 font-mono text-xs font-medium transition-all whitespace-nowrap ${
              modernizationLevel < 35
                ? 'hud-pill-active font-semibold'
                : 'text-[var(--text-secondary)] hover:bg-[var(--bg-surface)] hover:text-[var(--text-primary)]'
            }`}
          >
            Legacy Monolith
          </button>
          <button
            type="button"
            onClick={() => setModernizationLevel(65)}
            className={`rounded-lg px-3.5 py-2 font-mono text-xs font-medium transition-all whitespace-nowrap ${
              modernizationLevel >= 35 && modernizationLevel < 90
                ? 'hud-pill-active font-semibold'
                : 'text-[var(--text-secondary)] hover:bg-[var(--bg-surface)] hover:text-[var(--text-primary)]'
            }`}
          >
            Micro-Frontend (65%)
          </button>
          <button
            type="button"
            onClick={() => setModernizationLevel(100)}
            className={`rounded-lg px-3.5 py-2 font-mono text-xs font-semibold transition-all whitespace-nowrap ${
              modernizationLevel >= 90
                ? 'hud-pill-active'
                : 'text-[var(--text-secondary)] hover:bg-[var(--bg-surface)] hover:text-[var(--text-primary)]'
            }`}
          >
            Nx + AI Target (100%)
          </button>
        </div>
      </div>

      {/* Holographic Modernization Slider */}
      <div className="mt-6 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] p-4">
        <div className="flex items-center justify-between font-mono text-xs">
          <span className="text-[var(--text-muted)]">Legacy Baseline (0%)</span>
          <span className="font-semibold text-[var(--metric-accent)] tabular-nums">
            Architecture Maturity: {modernizationLevel}%
          </span>
          <span className="text-[var(--text-muted)]">Nx + AI Target (100%)</span>
        </div>
        <input
          type="range"
          min={0}
          max={100}
          value={modernizationLevel}
          onChange={(e) => setModernizationLevel(Number(e.target.value))}
          aria-label="Architecture modernization percentage"
          className="mt-3 h-2 w-full cursor-pointer appearance-none rounded-lg bg-[var(--border-strong)] accent-[var(--accent)]"
        />
      </div>

      {/* Holographic Circular Progress Gauges + Energy Flow Bars */}
      <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
        {metrics.map((m) => {
          const Icon = m.icon;
          const dashOffset = circumference - (m.value / 100) * circumference;

          return (
            <div
              key={m.label}
              className="holo-sheen cyber-glow-card hud-reticle rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] p-5"
            >
              <div className="flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)]">
                      <Icon className={`h-4 w-4 ${m.textColor}`} />
                    </span>
                    <span className="text-sm font-bold leading-snug text-[var(--text-primary)]">
                      {m.label}
                    </span>
                  </div>
                  <p className="mt-2 font-mono text-[11px] text-[var(--text-muted)]">{m.note}</p>
                </div>

                {/* Circular Neon Progress Gauge */}
                <div className="relative flex h-16 w-16 shrink-0 items-center justify-center">
                  <svg viewBox="0 0 64 64" className="h-16 w-16 -rotate-90">
                    <defs>
                      <linearGradient id={m.gradId} x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor={m.ringStart} />
                        <stop offset="100%" stopColor={m.ringEnd} />
                      </linearGradient>
                    </defs>
                    <circle
                      cx="32"
                      cy="32"
                      r={radius}
                      fill="none"
                      stroke="var(--border-subtle)"
                      strokeWidth="5"
                    />
                    <circle
                      cx="32"
                      cy="32"
                      r={radius}
                      fill="none"
                      stroke={`url(#${m.gradId})`}
                      strokeWidth="5"
                      strokeLinecap="round"
                      strokeDasharray={circumference}
                      strokeDashoffset={dashOffset}
                      className="transition-all duration-300"
                    />
                  </svg>
                  <span
                    className={`absolute font-mono text-xs font-extrabold tabular-nums ${m.textColor}`}
                  >
                    {m.value}%
                  </span>
                </div>
              </div>

              <div className="mt-4 h-2 w-full overflow-hidden rounded-full bg-[var(--border-subtle)]">
                <div
                  style={{ width: `${m.value}%` }}
                  className="hud-progress-glow h-full rounded-full transition-all duration-300"
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
