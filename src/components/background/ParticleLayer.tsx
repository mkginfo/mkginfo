import React from 'react';
import type { ThemeMode } from '../../context/ThemeContext';
import { NeuroGalaxyCanvas } from '../NeuroGalaxyCanvas';

export const ParticleLayer: React.FC<{ theme: ThemeMode }> = ({ theme }) => {
  return <NeuroGalaxyCanvas theme={theme} />;
};
