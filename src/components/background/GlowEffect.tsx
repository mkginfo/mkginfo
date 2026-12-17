import React from 'react';
import type { ThemeMode } from '../../context/ThemeContext';

export const GlowEffect: React.FC<{ theme: ThemeMode }> = ({ theme }) => {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {/* Upper-left subtle ambient wash */}
      <div
        className="absolute -left-40 -top-32 h-[30rem] w-[30rem] rounded-full blur-[120px]"
        style={{
          background:
            theme === 'light'
              ? 'radial-gradient(circle, rgba(8,145,178,0.14) 0%, transparent 72%)'
              : theme === 'dark'
                ? 'radial-gradient(circle, rgba(0,207,255,0.18) 0%, transparent 72%)'
                : 'radial-gradient(circle, rgba(0,229,255,0.22) 0%, transparent 72%)',
        }}
      />

      {/* Upper-right indigo/violet depth glow */}
      <div
        className="absolute right-[-7rem] top-[12%] h-[32rem] w-[32rem] rounded-full blur-[130px]"
        style={{
          background:
            theme === 'light'
              ? 'radial-gradient(circle, rgba(99,102,241,0.12) 0%, transparent 72%)'
              : theme === 'dark'
                ? 'radial-gradient(circle, rgba(129,140,248,0.16) 0%, transparent 72%)'
                : 'radial-gradient(circle, rgba(139,92,246,0.22) 0%, transparent 72%)',
        }}
      />

      {/* Lower horizon accent glow */}
      <div
        className="absolute bottom-[-9rem] left-[28%] h-[26rem] w-[32rem] rounded-full blur-[130px]"
        style={{
          background:
            theme === 'light'
              ? 'radial-gradient(circle, rgba(219,234,254,0.55) 0%, transparent 72%)'
              : theme === 'dark'
                ? 'radial-gradient(circle, rgba(0,207,255,0.12) 0%, transparent 72%)'
                : 'radial-gradient(circle, rgba(236,55,255,0.16) 0%, transparent 72%)',
        }}
      />

      {/* Restrained Energy Wave Horizon Sweep across themes */}
      <div
        className="energy-wave-bar absolute top-[54%] left-0 h-px w-[38%]"
        style={{
          background:
            theme === 'light'
              ? 'linear-gradient(90deg, transparent, rgba(8,145,178,0.42), rgba(99,102,241,0.35), transparent)'
              : theme === 'cyber'
                ? 'linear-gradient(90deg, transparent, #00E5FF, #EC37FF, transparent)'
                : 'linear-gradient(90deg, transparent, #00CFFF, #818CF8, transparent)',
        }}
      />
    </div>
  );
};
