import React, { useState } from 'react';
import { Cpu } from 'lucide-react';

interface OrbitNode {
  id: string;
  label: string;
  short: string;
  metric: string;
  detail: string;
  colorClass: string;
  positionClass: string;
}

const ORBIT_NODES: OrbitNode[] = [
  {
    id: 'angular',
    label: 'Angular',
    short: 'NG 2–21',
    metric: '10+ Years Mastery',
    detail: 'Signals, standalone components & reactive enterprise SPAs',
    colorClass: 'border-cyan-400/70 text-cyan-300 shadow-[0_0_20px_rgba(0,240,255,0.35)]',
    positionClass: '-top-5 left-1/2 -translate-x-1/2',
  },
  {
    id: 'typescript',
    label: 'TypeScript',
    short: 'TS 5',
    metric: 'Strict Architecture',
    detail: 'End-to-end type safety across banking & aviation monorepos',
    colorClass: 'border-purple-400/70 text-purple-300 shadow-[0_0_20px_rgba(176,38,255,0.35)]',
    positionClass: 'top-1/2 -right-6 -translate-y-1/2',
  },
  {
    id: 'nx',
    label: 'Nx',
    short: 'NX MONO',
    metric: '+60% Performance',
    detail: 'Micro-frontends, shared Node UI packages & cached CI builds',
    colorClass: 'border-emerald-400/70 text-emerald-300 shadow-[0_0_20px_rgba(0,255,157,0.35)]',
    positionClass: '-bottom-5 left-1/2 -translate-x-1/2',
  },
  {
    id: 'ai',
    label: 'AI',
    short: 'AI // DX',
    metric: 'Copilot & Agents',
    detail: 'Prompt-driven refactoring, code reuse & automated test authoring',
    colorClass: 'border-cyan-300/80 text-cyan-200 shadow-[0_0_20px_rgba(0,240,255,0.4)]',
    positionClass: 'top-1/2 -left-6 -translate-y-1/2',
  },
];

export const HolographicNeuralCore: React.FC = () => {
  const [activeNode, setActiveNode] = useState<OrbitNode>(ORBIT_NODES[0]);

  return (
    <div className="relative mx-auto flex h-[280px] w-[280px] max-w-full items-center justify-center sm:h-[310px] sm:w-[310px]">
      {/* Ambient Core Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute h-52 w-52 rounded-full bg-[radial-gradient(circle,rgba(0,240,255,0.24)_0%,rgba(176,38,255,0.14)_50%,transparent_75%)] blur-xl"
      />

      {/* Outer Rotating Orbital Ring with 4 Interactive Tech Nodes */}
      <div className="orbit-ring-slow absolute h-[232px] w-[232px] rounded-full border border-cyan-500/35 sm:h-[256px] sm:w-[256px]">
        {ORBIT_NODES.map((node) => {
          const isSelected = activeNode.id === node.id;
          return (
            <button
              key={node.id}
              type="button"
              onClick={() => setActiveNode(node)}
              onMouseEnter={() => setActiveNode(node)}
              className={`counter-orbit-slow absolute ${node.positionClass} flex h-11 w-11 items-center justify-center rounded-xl border bg-[#0f1423]/90 font-mono text-[10px] font-bold transition-transform hover:scale-110 focus-visible:outline-2 focus-visible:outline-cyan-400 sm:h-12 sm:w-12 ${
                isSelected ? 'scale-110 ring-2 ring-cyan-400/60' : ''
              } ${node.colorClass}`}
              aria-label={`Inspect ${node.label} neural node`}
            >
              <span>{node.label}</span>
            </button>
          );
        })}
      </div>

      {/* Inner Reverse Rotating Ring */}
      <div
        aria-hidden="true"
        className="orbit-ring-reverse pointer-events-none absolute h-[170px] w-[170px] rounded-full border border-dashed border-purple-500/45 sm:h-[188px] sm:w-[188px]"
      />

      {/* Animated SVG Neural Synapse Lattice */}
      <svg
        viewBox="0 0 220 220"
        aria-hidden="true"
        className="neural-core-pulse pointer-events-none absolute h-[156px] w-[156px] sm:h-[172px] sm:w-[172px]"
      >
        <defs>
          <linearGradient id="neuralGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#00F0FF" stopOpacity="0.9" />
            <stop offset="50%" stopColor="#B026FF" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#00FF9D" stopOpacity="0.9" />
          </linearGradient>
        </defs>
        <polygon
          points="110,16 192,63 192,157 110,204 28,157 28,63"
          fill="rgba(15,20,35,0.72)"
          stroke="url(#neuralGrad)"
          strokeWidth="1.5"
        />
        <polygon
          points="110,36 174,73 174,147 110,184 46,147 46,73"
          fill="none"
          stroke="rgba(0,240,255,0.3)"
          strokeWidth="1"
          strokeDasharray="4 4"
        />
        {/* Neural Synapse Web Lines */}
        <g stroke="url(#neuralGrad)" strokeWidth="1" strokeOpacity="0.55">
          <line x1="110" y1="16" x2="110" y2="204" />
          <line x1="28" y1="63" x2="192" y2="157" />
          <line x1="192" y1="63" x2="28" y2="157" />
          <line x1="46" y1="73" x2="174" y2="73" />
          <line x1="46" y1="147" x2="174" y2="147" />
        </g>
        {/* Glowing Vertex Nodes */}
        {[
          [110, 16],
          [192, 63],
          [192, 157],
          [110, 204],
          [28, 157],
          [28, 63],
        ].map(([cx, cy], idx) => (
          <circle
            key={idx}
            cx={cx}
            cy={cy}
            r="3.5"
            fill={idx % 2 === 0 ? '#00F0FF' : '#B026FF'}
          />
        ))}
      </svg>

      {/* Center Interactive Telemetry Core Readout */}
      <div className="relative z-10 flex w-36 flex-col items-center rounded-2xl border border-cyan-500/40 bg-[#05050A]/90 px-3 py-2.5 text-center shadow-[0_0_30px_rgba(0,240,255,0.2)] backdrop-blur-md sm:w-40">
        <Cpu className="h-4 w-4 text-[#00F0FF]" />
        <p className="mt-1 font-mono text-[10px] font-semibold tracking-wider text-[#00FF9D]">
          {activeNode.short}
        </p>
        <p className="mt-0.5 font-display text-xs font-bold text-white">{activeNode.metric}</p>
        <p className="mt-0.5 text-[10px] leading-snug text-slate-400">{activeNode.detail}</p>
      </div>
    </div>
  );
};
