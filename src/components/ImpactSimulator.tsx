import React, { useState } from 'react';
import { Gauge, Layers, ShieldCheck } from 'lucide-react';

export const ImpactSimulator: React.FC = () => {
  const [modernizationLevel, setModernizationLevel] = useState<number>(100);

  const isModern = modernizationLevel >= 50;

  // Interpolate metrics smoothly from Legacy Monolith (0%) -> Mohit's Nx + AI Workflow (100%)
  const buildSpeed = Math.round(28 + (modernizationLevel / 100) * 66); // 28% -> 94%
  const bundleEfficiency = Math.round(35 + (modernizationLevel / 100) * 60); // 35% -> 95%
  const qaAutomation = Math.round(22 + (modernizationLevel / 100) * 73); // 22% -> 95%

  const metrics = [
    {
      label: 'Build Speed & CI Caching',
      value: buildSpeed,
      note: isModern ? 'Nx affected builds + Azure Pipelines' : 'Full monolithic rebuilds',
      icon: Gauge,
      barClass: 'from-[#00F0FF] to-blue-500',
      textClass: 'text-[#00F0FF]',
    },
    {
      label: 'Bundle Efficiency & Green Web',
      value: bundleEfficiency,
      note: isModern ? 'Route lazy loading + Signals tree-shaking' : 'Coupled vendor bundle',
      icon: Layers,
      barClass: 'from-[#00FF9D] to-teal-400',
      textClass: 'text-[#00FF9D]',
    },
    {
      label: 'QA Automation & Regression',
      value: qaAutomation,
      note: isModern ? 'Copilot-authored Playwright + Cucumber BDD' : 'Manual regression cycles',
      icon: ShieldCheck,
      barClass: 'from-[#B026FF] to-indigo-400',
      textClass: 'text-[#B026FF]',
    },
  ];

  return (
    <div className="neon-border-flow rounded-2xl bg-gradient-to-r from-[#00F0FF]/80 via-[#B026FF]/75 to-[#00FF9D]/80 p-[1.5px] shadow-[0_0_36px_rgba(0,240,255,0.2)]">
      <div className="hud-chamfer-card bg-[#070d20]/95 p-6 backdrop-blur-md sm:p-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="font-mono text-xs font-semibold text-[#00F0FF]">
              Interactive Architecture Impact Simulator
            </p>
            <h3 className="mt-1.5 text-2xl font-bold text-white">
              Legacy Monolith vs. Mohit&apos;s Nx + AI Workflow
            </h3>
            <p className="mt-1 text-sm text-slate-400">
              Select a real-world architecture preset or drag the slider to simulate engineering
              gains across enterprise frontends.
            </p>
          </div>

          <div className="inline-flex flex-wrap items-center gap-1.5 rounded-xl border border-cyan-500/30 bg-[#05050A] p-1 self-start">
            <button
              type="button"
              onClick={() => setModernizationLevel(0)}
              className={`rounded-lg px-3.5 py-2 font-mono text-xs font-medium transition-colors whitespace-nowrap ${
                modernizationLevel < 35
                  ? 'bg-slate-800 text-white'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Legacy Monolith
            </button>
            <button
              type="button"
              onClick={() => setModernizationLevel(65)}
              className={`rounded-lg px-3.5 py-2 font-mono text-xs font-semibold transition-colors whitespace-nowrap ${
                modernizationLevel >= 35 && modernizationLevel < 90
                  ? 'bg-purple-500 text-white'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Micro-Frontend (65%)
            </button>
            <button
              type="button"
              onClick={() => setModernizationLevel(100)}
              className={`rounded-lg px-3.5 py-2 font-mono text-xs font-semibold transition-colors whitespace-nowrap ${
                modernizationLevel >= 90
                  ? 'bg-[#00F0FF] text-[#05050A]'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Nx + AI Target (100%)
            </button>
          </div>
        </div>

      {/* Modernization Slider */}
      <div className="mt-6 rounded-xl border border-slate-800 bg-[#05050A]/70 p-4">
        <div className="flex items-center justify-between font-mono text-xs">
          <span className="text-slate-400">Legacy Baseline (0%)</span>
          <span className="font-semibold text-[#00FF9D] tabular-nums">
            Architecture Maturity: {modernizationLevel}%
          </span>
          <span className="text-slate-400">Nx + AI Target (100%)</span>
        </div>
        <input
          type="range"
          min={0}
          max={100}
          value={modernizationLevel}
          onChange={(e) => setModernizationLevel(Number(e.target.value))}
          aria-label="Architecture modernization percentage"
          className="mt-3 h-2 w-full cursor-pointer appearance-none rounded-lg bg-slate-800 accent-[#00F0FF]"
        />
      </div>

      {/* Visual Meters */}
      <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
        {metrics.map((m) => {
          const Icon = m.icon;
          return (
            <div
              key={m.label}
              className="rounded-xl border border-slate-800 bg-[#05050A]/60 p-5"
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Icon className={`h-4 w-4 ${m.textClass}`} />
                  <span className="text-sm font-semibold text-white">{m.label}</span>
                </div>
                <span className={`font-mono text-base font-bold tabular-nums ${m.textClass}`}>
                  {m.value}%
                </span>
              </div>

              <div className="mt-3 h-2.5 w-full overflow-hidden rounded-full bg-slate-800">
                <div
                  style={{ width: `${m.value}%` }}
                  className={`h-full rounded-full bg-gradient-to-r ${m.barClass} transition-all duration-300`}
                />
              </div>

              <p className="mt-2.5 font-mono text-[11px] text-slate-400">{m.note}</p>
            </div>
          );
        })}
      </div>
      </div>
    </div>
  );
};
