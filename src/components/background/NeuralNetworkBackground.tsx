import React from 'react';
import type { ThemeMode } from '../../context/ThemeContext';

const NODES: [number, number, number][] = [
  [180, 210, 3],
  [275, 165, 3.5],
  [355, 250, 2.8],
  [1120, 215, 3.5],
  [1215, 155, 4],
  [1310, 240, 3],
  [1255, 315, 3.2],
  [1135, 330, 2.8],
];

const LINKS: [number, number][] = [
  [0, 1],
  [1, 2],
  [0, 2],
  [3, 4],
  [4, 5],
  [5, 6],
  [6, 7],
  [7, 3],
  [3, 5],
  [4, 6],
];

export const NeuralNetworkBackground: React.FC<{ theme: ThemeMode }> = ({ theme }) => {
  const opacity = theme === 'light' ? 'opacity-35' : theme === 'dark' ? 'opacity-50' : 'opacity-65';

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1440 720"
      preserveAspectRatio="xMidYMin slice"
      className={`pointer-events-none fixed inset-0 z-0 h-full w-full ${opacity}`}
    >
      <defs>
        <linearGradient id="bg-horizon-grad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="transparent" />
          <stop offset="28%" stopColor="var(--accent)" stopOpacity="0.45" />
          <stop offset="50%" stopColor="var(--accent-secondary)" stopOpacity="0.7" />
          <stop offset="72%" stopColor="var(--accent)" stopOpacity="0.45" />
          <stop offset="100%" stopColor="transparent" />
        </linearGradient>
      </defs>

      {/* Neural Lattice Links */}
      <g stroke="var(--circuit-stroke)" strokeWidth="1.2">
        {LINKS.map(([a, b], idx) => (
          <line
            key={idx}
            x1={NODES[a][0]}
            y1={NODES[a][1]}
            x2={NODES[b][0]}
            y2={NODES[b][1]}
          />
        ))}
      </g>

      {/* Interconnected Synaptic Nodes */}
      {NODES.map(([cx, cy, r], idx) => (
        <g key={idx}>
          <circle cx={cx} cy={cy} r={r * 2.4} fill="var(--accent-soft)" />
          <circle
            cx={cx}
            cy={cy}
            r={r}
            fill={idx % 2 === 0 ? 'var(--accent)' : 'var(--accent-secondary)'}
            fillOpacity="0.6"
          />
        </g>
      ))}

      {/* Subtle Digital Horizon Line */}
      <line x1="80" y1="430" x2="1360" y2="430" stroke="url(#bg-horizon-grad)" strokeWidth="1.2" />
    </svg>
  );
};
