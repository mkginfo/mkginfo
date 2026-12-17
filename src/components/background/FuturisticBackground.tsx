import React from 'react';
import type { PageId, ThemeMode } from '../../context/ThemeContext';
import { CircuitPattern } from './CircuitPattern';
import { CosmicBackground } from './CosmicBackground';
import { DigitalGrid } from './DigitalGrid';
import { EnergyWave } from './EnergyWave';
import { GlowEffect } from './GlowEffect';
import { NeuralNetworkBackground } from './NeuralNetworkBackground';
import { ParticleLayer } from './ParticleLayer';

interface FuturisticBackgroundProps {
  theme: ThemeMode;
  page: PageId;
}

export const FuturisticBackground: React.FC<FuturisticBackgroundProps> = ({ theme, page }) => {
  return (
    <>
      <CosmicBackground theme={theme} page={page} />
      <GlowEffect theme={theme} />
      <DigitalGrid theme={theme} page={page} />
      <CircuitPattern theme={theme} page={page} />
      <NeuralNetworkBackground theme={theme} />
      <EnergyWave theme={theme} position="horizon" />
      <ParticleLayer theme={theme} />
    </>
  );
};
