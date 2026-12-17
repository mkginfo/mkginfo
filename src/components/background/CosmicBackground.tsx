import React from 'react';
import type { PageId, ThemeMode } from '../../context/ThemeContext';
import extractedCyberBg from '../../assets/images/extracted_cyber_background_1797511099101.jpg';

const LIGHT_ENTERPRISE_BG_URL = '/assets/aistudio/image_c548f15b.png';
const DARK_EARTH_URL = '/assets/aistudio/image_850f63b2.png';
const DARK_SYNAPSE_URL = '/assets/aistudio/image_a1c1f8aa.png';
const CYBER_CIRCUIT_CORE_URL = '/assets/aistudio/image_3a7993f7.png';
const CYBER_AI_BRAIN_URL = '/assets/aistudio/image_72b6f294.png';
const CYBER_HORIZON_GRID_URL = '/assets/aistudio/image_ba8f92f3.png';
const CYBER_ENERGY_WAVE_URL = '/assets/aistudio/image_021feeab.png';

interface CosmicBackgroundProps {
  theme: ThemeMode;
  page: PageId;
}

export const CosmicBackground: React.FC<CosmicBackgroundProps> = ({ theme, page }) => {
  /* ========================================================================
     THEME 1: HOLO LIGHT — Prismatic Clean-Room Holographic Interface
     ======================================================================== */
  if (theme === 'light') {
    return (
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <img
          src={LIGHT_ENTERPRISE_BG_URL}
          alt=""
          referrerPolicy="no-referrer"
          className={`h-full w-full object-cover object-center transition-opacity duration-500 ${
            page === 'overview' ? 'opacity-[0.58]' : 'opacity-[0.48]'
          }`}
        />

        {/* Holographic Cyan & Violet Orbital HUD Reticle Rings + Horizon Arcs */}
        <svg
          viewBox="0 0 1440 900"
          preserveAspectRatio="xMidYMid slice"
          className="absolute inset-0 h-full w-full opacity-90"
        >
          <defs>
            <radialGradient id="light-horizon-dome" cx="50%" cy="106%" r="74%">
              <stop offset="0%" stopColor="#93C5FD" stopOpacity="0.65" />
              <stop offset="45%" stopColor="#DBEAFE" stopOpacity="0.38" />
              <stop offset="100%" stopColor="#E4F0FF" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="light-arc-stroke" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#0095D9" stopOpacity="0" />
              <stop offset="32%" stopColor="#0095D9" stopOpacity="0.52" />
              <stop offset="68%" stopColor="#6D28D9" stopOpacity="0.5" />
              <stop offset="100%" stopColor="#6D28D9" stopOpacity="0" />
            </linearGradient>
          </defs>
          <rect width="1440" height="900" fill="url(#light-horizon-dome)" />
          <ellipse
            cx="720"
            cy={page === 'overview' ? 980 : 1060}
            rx="980"
            ry="320"
            fill="none"
            stroke="url(#light-arc-stroke)"
            strokeWidth="1.8"
          />
          <ellipse
            cx="720"
            cy={page === 'overview' ? 1020 : 1100}
            rx="1140"
            ry="360"
            fill="none"
            stroke="url(#light-arc-stroke)"
            strokeWidth="1.2"
            strokeDasharray="6 8"
          />
          {/* Subtle Top-Right Holographic HUD Orbital Ring */}
          <circle
            cx="1260"
            cy="150"
            r="145"
            fill="none"
            stroke="#0095D9"
            strokeOpacity="0.22"
            strokeWidth="1.2"
            strokeDasharray="8 6"
          />
          <circle
            cx="1260"
            cy="150"
            r="105"
            fill="none"
            stroke="#6D28D9"
            strokeOpacity="0.18"
            strokeWidth="1"
          />
        </svg>

        <div className="cyber-hud-ring pointer-events-none absolute right-[6%] top-[14%] hidden h-64 w-64 rounded-full border border-dashed border-[#0095D9]/35 opacity-70 lg:block" />

        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 50% 42%, rgba(228,240,255,0.48) 0%, rgba(214,232,255,0.22) 100%)',
          }}
        />
      </div>
    );
  }

  /* ========================================================================
     THEME 2: NEON CYBER — High-Voltage Obsidian, Electric Cyan & Magenta HUD
     ======================================================================== */
  if (theme === 'cyber') {
    return (
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <img
          src={CYBER_CIRCUIT_CORE_URL}
          alt=""
          referrerPolicy="no-referrer"
          className={`h-full w-full object-cover object-center transition-opacity duration-500 saturate-[1.24] contrast-[1.08] ${
            page === 'overview' ? 'opacity-[0.68]' : 'opacity-[0.52]'
          }`}
        />

        <img
          src={CYBER_ENERGY_WAVE_URL}
          alt=""
          referrerPolicy="no-referrer"
          className="absolute inset-0 h-full w-full object-cover object-center opacity-[0.34] mix-blend-screen"
        />

        {(page === 'ai-lab' || page === 'mind-map') && (
          <img
            src={CYBER_AI_BRAIN_URL}
            alt=""
            referrerPolicy="no-referrer"
            className="absolute right-0 top-[8%] h-[68vh] w-auto object-contain opacity-[0.4] mix-blend-screen"
          />
        )}

        {page === 'projects' && (
          <img
            src={CYBER_HORIZON_GRID_URL}
            alt=""
            referrerPolicy="no-referrer"
            className="absolute inset-x-0 bottom-0 h-[55vh] w-full object-cover object-bottom opacity-[0.42] mix-blend-screen"
          />
        )}

        <div className="cyber-hud-ring pointer-events-none absolute right-[6%] top-[14%] hidden h-64 w-64 rounded-full border border-dashed border-[#00F0FF]/40 opacity-85 lg:block" />

        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 50% 42%, rgba(2,4,13,0.22) 0%, rgba(2,4,13,0.68) 100%)',
          }}
        />
      </div>
    );
  }

  /* ========================================================================
     THEME 3: CYBER DARK (DEFAULT) — Deep Space HUD + Panoramic AI Skyline
     ======================================================================== */
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <img
        src={extractedCyberBg}
        alt=""
        className={`h-full w-full object-cover object-center transition-opacity duration-500 saturate-[1.15] contrast-[1.04] ${
          page === 'overview' ? 'opacity-[0.82]' : 'opacity-[0.64]'
        }`}
      />

      {page === 'projects' && (
        <img
          src={DARK_EARTH_URL}
          alt=""
          referrerPolicy="no-referrer"
          className="absolute inset-x-0 bottom-0 h-[55vh] w-full object-cover object-bottom opacity-[0.28] mix-blend-screen"
        />
      )}

      {(page === 'ai-lab' || page === 'mind-map') && (
        <img
          src={DARK_SYNAPSE_URL}
          alt=""
          referrerPolicy="no-referrer"
          className="absolute inset-0 h-full w-full object-cover object-center opacity-[0.26] mix-blend-screen"
        />
      )}

      <div className="cyber-hud-ring pointer-events-none absolute right-[6%] top-[14%] hidden h-64 w-64 rounded-full border border-dashed border-[#00E5FF]/32 opacity-70 lg:block" />

      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 42%, rgba(4,11,26,0.14) 0%, rgba(4,11,26,0.52) 100%)',
        }}
      />
    </div>
  );
};
