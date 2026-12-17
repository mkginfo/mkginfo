import React from 'react';

interface SectionDividerProps {
  label?: string;
}

export const SectionDivider: React.FC<SectionDividerProps> = ({ label }) => {
  return (
    <div className="relative my-8 flex items-center justify-center" aria-hidden={!label}>
      <div className="relative h-px flex-1 bg-gradient-to-r from-transparent via-[var(--border-strong)] to-[var(--accent)]/70">
        <span className="absolute right-0 -top-[2px] h-[5px] w-[5px] rounded-full bg-[var(--accent)]/80" />
      </div>

      <div className="mx-3 flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)]/80 px-3 py-1 backdrop-blur-sm">
        <span className="h-2 w-2 rotate-45 border border-[var(--accent)] bg-[var(--accent-soft)] shadow-[0_0_8px_var(--glow-primary)]" />
        {label && (
          <span className="font-mono text-[11px] font-semibold tracking-wide text-[var(--text-secondary)]">
            {label}
          </span>
        )}
        <span className="h-2 w-2 rotate-45 border border-[var(--accent-secondary)] bg-[var(--accent-secondary-soft)] shadow-[0_0_8px_var(--glow-secondary)]" />
      </div>

      <div className="relative h-px flex-1 bg-gradient-to-l from-transparent via-[var(--border-strong)] to-[var(--accent-secondary)]/70">
        <span className="absolute left-0 -top-[2px] h-[5px] w-[5px] rounded-full bg-[var(--accent-secondary)]/80" />
      </div>
    </div>
  );
};

