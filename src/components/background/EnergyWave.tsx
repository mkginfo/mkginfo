import React from 'react';
import type { ThemeMode } from '../../context/ThemeContext';

interface EnergyWaveProps {
  theme: ThemeMode;
  position?: 'horizon' | 'inline';
  className?: string;
}

export const EnergyWave: React.FC<EnergyWaveProps> = ({
  theme,
  position = 'inline',
  className = '',
}) => {
  const gradient =
    theme === 'light'
      ? 'linear-gradient(90deg, transparent, #0095D9, #2563EB, #6D28D9, transparent)'
      : theme === 'cyber'
        ? 'linear-gradient(90deg, transparent, #00F0FF, #8B5CF6, #EC37FF, transparent)'
        : 'linear-gradient(90deg, transparent, #00E5FF, #1677FF, #818CF8, transparent)';

  if (position === 'horizon') {
    return (
      <div aria-hidden="true" className={`pointer-events-none fixed inset-0 z-0 overflow-hidden ${className}`}>
        <div
          className="absolute inset-x-0 bottom-[18%] h-px opacity-55"
          style={{ background: gradient }}
        />
        <div
          className="energy-wave-bar absolute bottom-[18%] left-0 h-[2px] w-[40%]"
          style={{ background: gradient }}
        />
      </div>
    );
  }

  return (
    <div aria-hidden="true" className={`relative h-px w-full overflow-hidden ${className}`}>
      <div className="h-px w-full opacity-60" style={{ background: gradient }} />
      <div
        className="energy-wave-bar absolute inset-y-0 left-0 h-px w-[38%]"
        style={{ background: gradient }}
      />
    </div>
  );
};
