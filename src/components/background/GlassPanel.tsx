import React from 'react';

interface GlassPanelProps {
  children: React.ReactNode;
  className?: string;
  reticle?: boolean;
  sheen?: boolean;
}

export const GlassPanel: React.FC<GlassPanelProps> = ({
  children,
  className = '',
  reticle = false,
  sheen = false,
}) => {
  return (
    <div
      className={`theme-card cyber-glow-card ${reticle ? 'hud-reticle' : ''} ${
        sheen ? 'holo-sheen' : ''
      } ${className}`}
    >
      {children}
    </div>
  );
};
