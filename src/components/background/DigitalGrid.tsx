import React from 'react';
import type { PageId, ThemeMode } from '../../context/ThemeContext';

interface DigitalGridProps {
  theme: ThemeMode;
  page?: PageId;
}

export const DigitalGrid: React.FC<DigitalGridProps> = ({ theme, page = 'overview' }) => {
  const gridOpacity =
    page === 'projects'
      ? theme === 'light'
        ? 'opacity-75'
        : theme === 'dark'
          ? 'opacity-65'
          : 'opacity-80'
      : theme === 'light'
        ? 'opacity-55'
        : theme === 'dark'
          ? 'opacity-45'
          : 'opacity-65';

  return (
    <>
      <div
        aria-hidden="true"
        className={`cyber-grid-bg pointer-events-none fixed inset-0 z-0 ${gridOpacity}`}
      />
      {theme === 'cyber' && (
        <div
          aria-hidden="true"
          className="cyber-scanlines pointer-events-none fixed inset-0 z-0 opacity-60"
        />
      )}
    </>
  );
};
