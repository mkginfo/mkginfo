import React from 'react';
import type { PageId, ThemeMode } from '../../context/ThemeContext';

interface CircuitPatternProps {
  theme: ThemeMode;
  page?: PageId;
}

export const CircuitPattern: React.FC<CircuitPatternProps> = ({ theme, page = 'overview' }) => {
  const opacity =
    theme === 'light' ? 'opacity-45' : theme === 'dark' ? 'opacity-50' : 'opacity-65';

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1440 900"
      preserveAspectRatio="xMidYMid slice"
      className={`pointer-events-none fixed inset-0 z-0 h-full w-full ${opacity}`}
    >
      <g
        fill="none"
        stroke="var(--circuit-stroke)"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {/* Top-left modular circuit traces */}
        <path d="M 0 110 H 140 L 175 145 H 310 L 340 115 H 430" />
        <path d="M 0 155 H 95 L 125 185 H 240" />
        {/* Bottom-right architectural bus pathways */}
        <path d="M 1440 760 H 1260 L 1220 720 H 1080 L 1045 755 H 940" />
        <path d="M 1440 705 H 1310 L 1275 670 H 1160" />
        {/* Edge corner traces */}
        <path d="M 1440 140 H 1320 L 1285 175 H 1190" />
        <path d="M 0 740 H 120 L 155 705 H 265" />

        {/* Page-specific geometric circuit pathways */}
        {page === 'projects' && (
          <>
            <path d="M 180 60 V 140 L 220 180 H 390" />
            <path d="M 1260 820 V 740 L 1210 690 H 1030" />
            <rect x="64" y="250" width="22" height="22" rx="3" />
            <rect x="1350" y="540" width="22" height="22" rx="3" />
          </>
        )}

        {page === 'journey' && (
          <>
            <path d="M 92 210 V 680" strokeDasharray="4 6" />
            <path d="M 92 330 H 165 L 195 360 H 255" />
            <path d="M 92 520 H 170 L 205 485 H 265" />
          </>
        )}

        {(page === 'mind-map' || page === 'ai-lab') && (
          <>
            <path d="M 540 85 H 640 L 675 120 H 810" />
            <path d="M 620 820 H 730 L 765 785 H 910" />
          </>
        )}
      </g>

      <g fill="var(--circuit-node)">
        <circle cx="310" cy="145" r="3" />
        <circle cx="430" cy="115" r="3.5" />
        <circle cx="240" cy="185" r="2.5" />
        <circle cx="1080" cy="720" r="3" />
        <circle cx="940" cy="755" r="3.5" />
        <circle cx="1160" cy="670" r="2.5" />
        <circle cx="1190" cy="175" r="3" />
        <circle cx="265" cy="705" r="3" />
        {page === 'journey' && (
          <>
            <circle cx="92" cy="330" r="4" />
            <circle cx="92" cy="520" r="4" />
          </>
        )}
      </g>
    </svg>
  );
};
