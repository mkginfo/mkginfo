import React from 'react';
import {
  Accessibility,
  BarChart3,
  CheckCircle2,
  ChevronRight,
  Cloud,
  Lightbulb,
} from 'lucide-react';
import { BADGE_JOURNEY, type CareerBadge, type TechCategory } from '../data/portfolioData';

interface CareerJourneyBadgesProps {
  selectedRoleId: string;
  onSelectRole: (timelineId: string) => void;
  onSelectTechCategory?: (category: TechCategory) => void;
}

const JOURNEY_HIGHLIGHT_SKILLS: {
  id: string;
  label: string;
  category: TechCategory;
}[] = [
  { id: 'angular', label: 'Angular', category: 'Frontend & State' },
  { id: 'nx', label: 'Nx', category: 'Architecture' },
  { id: 'wcag', label: 'Accessibility (WCAG)', category: 'Architecture' },
  { id: 'playwright', label: 'Testing (Playwright)', category: 'Testing & CI/CD' },
  { id: 'azure', label: 'Azure DevOps', category: 'Testing & CI/CD' },
  { id: 'analytics', label: 'Analytics', category: 'AI & Data Viz' },
  { id: 'innovation', label: 'Innovation', category: 'AI & Data Viz' },
];

const getBadgeToneClasses = (tone: CareerBadge['tone'], active: boolean) => {
  switch (tone) {
    case 'purple':
      return {
        strap: 'from-indigo-800 via-purple-700 to-purple-500',
        borderGrad: 'from-[#B026FF] via-fuchsia-400 to-amber-400',
        topBar: 'from-purple-500 via-fuchsia-500 to-amber-400',
        ribbon:
          'from-[#7C3AED] via-[#9333EA] to-fuchsia-600 shadow-[0_0_24px_rgba(176,38,255,0.5)]',
        glow: active
          ? 'shadow-[0_0_38px_rgba(176,38,255,0.62)] ring-1 ring-purple-300/60'
          : 'shadow-[0_0_24px_rgba(176,38,255,0.28)] group-hover/badge:shadow-[0_0_34px_rgba(176,38,255,0.5)]',
        photoBorder: 'border-purple-400/50',
      };
    case 'rose':
      return {
        strap: 'from-blue-800 via-indigo-700 to-rose-600',
        borderGrad: 'from-[#FF2E93] via-[#B026FF] to-[#00F0FF]',
        topBar: 'from-cyan-400 via-purple-500 to-rose-500',
        ribbon:
          'from-rose-600 via-red-500 to-pink-600 shadow-[0_0_24px_rgba(244,63,94,0.48)]',
        glow: active
          ? 'shadow-[0_0_38px_rgba(255,46,147,0.58)] ring-1 ring-rose-300/60'
          : 'shadow-[0_0_24px_rgba(255,46,147,0.25)] group-hover/badge:shadow-[0_0_34px_rgba(255,46,147,0.46)]',
        photoBorder: 'border-rose-400/50',
      };
    case 'emerald':
      return {
        strap: 'from-sky-800 via-teal-700 to-[#00FF9D]/85',
        borderGrad: 'from-[#00FF9D] via-teal-400 to-[#00F0FF]',
        topBar: 'from-cyan-400 via-teal-400 to-[#00FF9D]',
        ribbon:
          'from-teal-500 via-cyan-500 to-[#00FF9D] shadow-[0_0_24px_rgba(0,255,157,0.45)]',
        glow: active
          ? 'shadow-[0_0_38px_rgba(0,255,157,0.6)] ring-1 ring-emerald-300/60'
          : 'shadow-[0_0_24px_rgba(0,255,157,0.25)] group-hover/badge:shadow-[0_0_34px_rgba(0,255,157,0.46)]',
        photoBorder: 'border-emerald-400/55',
      };
    default:
      return {
        strap: 'from-blue-900 via-sky-700 to-[#00F0FF]',
        borderGrad: 'from-[#00F0FF] via-sky-400 to-blue-500',
        topBar: 'from-sky-400 via-[#00F0FF] to-blue-500',
        ribbon:
          'from-blue-600 via-sky-500 to-cyan-500 shadow-[0_0_24px_rgba(0,240,255,0.48)]',
        glow: active
          ? 'shadow-[0_0_38px_rgba(0,240,255,0.62)] ring-1 ring-cyan-300/60'
          : 'shadow-[0_0_24px_rgba(0,240,255,0.26)] group-hover/badge:shadow-[0_0_34px_rgba(0,240,255,0.48)]',
        photoBorder: 'border-cyan-400/50',
      };
  }
};

const CompanyHeaderMark: React.FC<{ badge: CareerBadge }> = ({ badge }) => {
  if (badge.timelineId === 'magic') {
    return (
      <div className="flex min-h-[44px] items-center justify-center gap-1.5">
        <span className="font-display text-base font-bold tracking-tight text-white">
          MagicSoftware
        </span>
        <svg viewBox="0 0 24 24" aria-hidden="true" className="h-4 w-4 shrink-0 text-amber-400">
          <path
            fill="currentColor"
            d="M12 2L14.4 9.6L22 12L14.4 14.4L12 22L9.6 14.4L2 12L9.6 9.6Z"
          />
        </svg>
      </div>
    );
  }

  if (badge.timelineId === 'dell') {
    return (
      <div className="flex min-h-[44px] items-center justify-center">
        <span className="font-display text-xl font-extrabold tracking-widest text-[#00F0FF] drop-shadow-[0_0_10px_rgba(0,240,255,0.45)]">
          DELL
        </span>
      </div>
    );
  }

  if (badge.timelineId === 'tcs') {
    return (
      <div className="flex min-h-[44px] items-center justify-center gap-2">
        <span className="bg-gradient-to-r from-[#FF2E93] via-purple-400 to-[#00F0FF] bg-clip-text font-display text-xl font-extrabold tracking-tight text-transparent">
          tcs
        </span>
        <div className="border-l border-slate-600 pl-2 text-left font-mono text-[8px] font-bold leading-tight text-cyan-200">
          <div>TATA</div>
          <div>CONSULTANCY</div>
          <div>SERVICES</div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-[44px] flex-col items-center justify-center">
      <span className="font-display text-xl font-bold tracking-tight text-[#00F0FF]">
        sogeti
      </span>
      <span className="font-mono text-[9px] text-emerald-200">part of Capgemini ♠</span>
    </div>
  );
};

const renderMiniSkillIcon = (id: string) => {
  switch (id) {
    case 'angular':
      return (
        <span className="inline-flex h-6 w-6 items-center justify-center rounded-md border border-rose-500/60 bg-rose-500/20 font-mono text-[11px] font-bold text-rose-300">
          A
        </span>
      );
    case 'nx':
      return (
        <span className="inline-flex h-6 w-6 items-center justify-center rounded-md border border-cyan-400/60 bg-cyan-500/20 font-mono text-[10px] font-bold text-cyan-200">
          Nx
        </span>
      );
    case 'wcag':
      return (
        <span className="inline-flex h-6 w-6 items-center justify-center rounded-full border border-sky-400/60 bg-sky-500/20 text-sky-300">
          <Accessibility className="h-3.5 w-3.5" />
        </span>
      );
    case 'playwright':
      return (
        <span className="inline-flex h-6 w-6 items-center justify-center rounded-full border border-emerald-400/60 bg-emerald-500/20 text-[#00FF9D]">
          <CheckCircle2 className="h-3.5 w-3.5" />
        </span>
      );
    case 'azure':
      return (
        <span className="inline-flex h-6 w-6 items-center justify-center rounded-md border border-cyan-400/60 bg-cyan-500/20 text-cyan-300">
          <Cloud className="h-3.5 w-3.5" />
        </span>
      );
    case 'analytics':
      return (
        <span className="inline-flex h-6 w-6 items-center justify-center rounded-md border border-purple-400/60 bg-purple-500/20 text-purple-300">
          <BarChart3 className="h-3.5 w-3.5" />
        </span>
      );
    default:
      return (
        <span className="inline-flex h-6 w-6 items-center justify-center rounded-md border border-amber-400/60 bg-amber-500/20 text-amber-300">
          <Lightbulb className="h-3.5 w-3.5" />
        </span>
      );
  }
};

export const CareerJourneyBadges: React.FC<CareerJourneyBadgesProps> = ({
  selectedRoleId,
  onSelectRole,
  onSelectTechCategory,
}) => {
  return (
    <div className="neon-border-flow mt-8 rounded-3xl bg-gradient-to-r from-[#00F0FF]/80 via-[#B026FF]/75 to-[#00FF9D]/75 p-[1.5px] shadow-[0_0_44px_rgba(0,240,255,0.18)]">
      <div className="relative overflow-hidden rounded-[23px] bg-[#050816]/95 px-5 py-8 backdrop-blur-xl sm:px-8">
        {/* Horizontal Cyber Laser Sweep */}
        <div
          aria-hidden="true"
          className="cyber-scan-horizontal pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-[#B026FF]/10 to-transparent"
        />

        {/* Ambient Radial Corner Halos */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-20 left-1/4 h-56 w-56 rounded-full bg-[radial-gradient(circle,rgba(0,240,255,0.16),transparent_70%)] blur-2xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-20 right-1/4 h-56 w-56 rounded-full bg-[radial-gradient(circle,rgba(176,38,255,0.18),transparent_70%)] blur-2xl"
        />

        {/* Header Lockup matching Image 1 */}
        <div className="relative z-10 text-center">
          <p className="font-display text-2xl font-bold text-white sm:text-3xl">
            Mohit Kumar{' '}
            <span className="bg-gradient-to-r from-[#00F0FF] to-[#B026FF] bg-clip-text text-transparent">
              Gupta
            </span>
          </p>
          <p className="mt-1 font-display text-xs font-semibold text-slate-300 sm:text-sm">
            Senior / Lead Front-End Engineer <span className="text-[#00F0FF]">|</span> Angular • Nx •
            Scalable UI Architecture
          </p>

          <div className="mt-3.5 flex items-center justify-center gap-4">
            <span
              aria-hidden="true"
              className="hidden h-[1.5px] flex-1 bg-gradient-to-r from-transparent via-[#00F0FF]/55 to-[#00F0FF] sm:block"
            />
            <p className="font-display text-sm italic text-cyan-200 sm:text-base">
              Think Again, and Try Again, everything is possible!
            </p>
            <span
              aria-hidden="true"
              className="hidden h-[1.5px] flex-1 bg-gradient-to-l from-transparent via-[#B026FF]/55 to-[#B026FF] sm:block"
            />
          </div>
        </div>

        {/* 4 Hanging Cyber-Lanyard ID Badges */}
        <div className="relative z-10 mt-8 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-7">
          {BADGE_JOURNEY.map((badge, index) => {
            const isSelected = selectedRoleId === badge.timelineId;
            const styles = getBadgeToneClasses(badge.tone, isSelected);
            return (
              <div
                key={badge.timelineId}
                className="group/badge relative flex flex-col items-center"
              >
                {/* Inter-Badge Animated Progression Arrow */}
                {index < BADGE_JOURNEY.length - 1 && (
                  <ChevronRight
                    aria-hidden="true"
                    className="animate-chevron-flow pointer-events-none absolute top-[54%] -right-5 hidden h-7 w-7 -translate-y-1/2 text-[#00F0FF] drop-shadow-[0_0_12px_rgba(0,240,255,0.9)] lg:block"
                  />
                )}

                {/* Hanging Lanyard Assembly (Sways Smoothly on Hover) */}
                <div className="lanyard-swing flex w-full flex-col items-center">
                  {/* Branded Lanyard Strap */}
                  <div
                    className={`flex h-12 w-11 items-center justify-center rounded-t-md bg-gradient-to-b ${styles.strap} shadow-[0_4px_14px_rgba(0,0,0,0.6)]`}
                  >
                    <span className="-rotate-90 font-mono text-[10px] font-bold tracking-wider text-white/95 whitespace-nowrap">
                      {badge.lanyardLabel}
                    </span>
                  </div>

                  {/* Gold Metallic Carabiner Clasp SVG */}
                  <svg
                    viewBox="0 0 44 22"
                    aria-hidden="true"
                    className="-mt-1 h-5 w-11 shrink-0 drop-shadow-[0_2px_6px_rgba(251,191,36,0.45)]"
                  >
                    <rect x="14" y="1" width="16" height="6" rx="2" fill="#f59e0b" />
                    <circle
                      cx="22"
                      cy="12"
                      r="5.5"
                      fill="#fbbf24"
                      stroke="#78350f"
                      strokeWidth="1.5"
                    />
                    <rect x="16" y="15" width="12" height="5" rx="1.5" fill="#d97706" />
                  </svg>

                  {/* Glowing Neon-Bordered ID Card */}
                  <div
                    className={`neon-border-flow -mt-1 w-full max-w-[252px] rounded-2xl bg-gradient-to-br ${styles.borderGrad} p-[1.5px] transition-all duration-300 group-hover/badge:-translate-y-1.5 ${styles.glow}`}
                  >
                    <button
                      type="button"
                      onClick={() => onSelectRole(badge.timelineId)}
                      aria-pressed={isSelected}
                      className="flex w-full flex-col items-center overflow-hidden rounded-[15px] bg-[#080f24]/95 p-4 text-center"
                    >
                      {/* Top Card Neon Accent Strip */}
                      <div
                        className={`-mx-4 -mt-4 mb-3 h-1.5 w-[calc(100%+2rem)] bg-gradient-to-r ${styles.topBar}`}
                      />

                      {/* Stylized Company Logo Header */}
                      <CompanyHeaderMark badge={badge} />

                      {/* Headshot Frame */}
                      <div
                        className={`mt-2 h-28 w-28 overflow-hidden rounded-xl border ${styles.photoBorder} bg-[#05050A] shadow-[0_0_16px_rgba(0,240,255,0.16)]`}
                      >
                        <img
                          src={badge.portrait}
                          alt={`${badge.companyName} — Mohit Kumar Gupta`}
                          referrerPolicy="no-referrer"
                          className="h-full w-full object-cover transition-transform duration-300 group-hover/badge:scale-105"
                        />
                      </div>

                      {/* Role & Tenure */}
                      <p className="mt-3 min-h-[38px] font-display text-xs font-bold leading-snug text-white">
                        {badge.roleTitle}
                      </p>
                      <p className="mt-1 font-mono text-[11px] text-slate-300">{badge.period}</p>

                      {/* Bottom Card Glowing Curve Strip */}
                      <div
                        className={`-mx-4 -mb-4 mt-3 h-2.5 w-[calc(100%+2rem)] bg-gradient-to-r ${styles.topBar} opacity-90`}
                      />
                    </button>
                  </div>
                </div>

                {/* Tilted Action Ribbon */}
                <button
                  type="button"
                  onClick={() => onSelectRole(badge.timelineId)}
                  className={`mt-3.5 -rotate-2 rounded-lg bg-gradient-to-r ${styles.ribbon} px-4 py-1.5 font-display text-xs font-bold text-white transition-all duration-200 hover:rotate-0 hover:scale-105`}
                >
                  {badge.actionRibbon}
                </button>
              </div>
            );
          })}
        </div>

        {/* 7-Item Skill Bar matching Career Journey Template (Image 1) */}
        <div className="relative z-10 mt-8 neon-border-flow rounded-2xl bg-gradient-to-r from-[#00F0FF]/75 via-[#B026FF]/65 to-[#00FF9D]/75 p-[1.5px] shadow-[0_0_24px_rgba(0,240,255,0.16)]">
          <div className="hud-chamfer-bar flex flex-wrap items-center justify-center gap-3 bg-[#070d20]/95 px-4 py-3 backdrop-blur-md sm:justify-between sm:px-6">
            {JOURNEY_HIGHLIGHT_SKILLS.map((skill, idx) => (
              <React.Fragment key={skill.id}>
                <button
                  type="button"
                  onClick={() => onSelectTechCategory?.(skill.category)}
                  className="group flex items-center gap-2 rounded-lg px-2 py-1 transition-colors hover:bg-cyan-500/10"
                >
                  {renderMiniSkillIcon(skill.id)}
                  <span className="font-mono text-[11px] font-medium text-slate-200 group-hover:text-[#00F0FF] whitespace-nowrap">
                    {skill.label}
                  </span>
                </button>
                {idx < JOURNEY_HIGHLIGHT_SKILLS.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="hidden h-5 w-px bg-gradient-to-b from-transparent via-amber-400/55 to-transparent lg:block"
                  />
                )}
              </React.Fragment>
            ))}
          </div>
        </div>

        {/* Bottom Motto */}
        <div className="relative z-10 mt-7 flex items-center justify-center gap-4">
          <span
            aria-hidden="true"
            className="hidden h-[1.5px] flex-1 bg-gradient-to-r from-transparent to-[#00F0FF]/70 sm:block"
          />
          <p className="font-mono text-xs font-bold tracking-[0.26em] text-cyan-200 sm:text-sm">
            BIGGER DREAMS. GREATER IMPACT.
          </p>
          <span
            aria-hidden="true"
            className="hidden h-[1.5px] flex-1 bg-gradient-to-l from-transparent to-[#B026FF]/70 sm:block"
          />
        </div>
      </div>
    </div>
  );
};
