import React from 'react';
import {
  Accessibility,
  BarChart3,
  CheckCircle2,
  ChevronRight,
  Cloud,
  Lightbulb,
  Maximize2,
} from 'lucide-react';
import { BADGE_JOURNEY, type CareerBadge, type TechCategory } from '../data/portfolioData';

interface CareerJourneyBadgesProps {
  selectedRoleId: string;
  onSelectRole: (timelineId: string) => void;
  onSelectTechCategory?: (category: TechCategory) => void;
  onOpenPoster?: () => void;
}

const JOURNEY_HIGHLIGHT_SKILLS: {
  id: string;
  label: string;
  subLabel?: string;
  category: TechCategory;
}[] = [
  { id: 'angular', label: 'Angular', category: 'Front-End' },
  { id: 'nx', label: 'Nx', category: 'Architecture' },
  { id: 'wcag', label: 'Accessibility', subLabel: '(WCAG)', category: 'Architecture' },
  { id: 'playwright', label: 'Testing', subLabel: '(Playwright)', category: 'Testing' },
  { id: 'azure', label: 'Azure DevOps', category: 'Engineering & Delivery' },
  { id: 'analytics', label: 'Analytics', category: 'UI, Analytics & Viz' },
  { id: 'innovation', label: 'Innovation', category: 'AI-Assisted Engineering' },
];

const getBadgeStyleConfig = (tone: CareerBadge['tone']) => {
  switch (tone) {
    case 'purple':
      return {
        topWaveFill: '#7C3AED',
        topWaveAccent: '#5B21B6',
        bottomWaveFill: '#6D28D9',
        bottomWaveHighlight: '#8B5CF6',
        brushGradStart: '#5B21B6',
        brushGradEnd: '#8B5CF6',
        ringActive: 'ring-[#7C3AED]/45 border-[#7C3AED]',
      };
    case 'rose':
      return {
        topWaveFill: '#E2E8F0',
        topWaveAccent: '#CBD5E1',
        bottomWaveFill: '#DC2626',
        bottomWaveHighlight: '#EF4444',
        brushGradStart: '#B91C1C',
        brushGradEnd: '#EF4444',
        ringActive: 'ring-[#DC2626]/45 border-[#DC2626]',
      };
    case 'emerald':
      return {
        topWaveFill: '#DBEAFE',
        topWaveAccent: '#BFDBFE',
        bottomWaveFill: '#0891B2',
        bottomWaveHighlight: '#22D3EE',
        brushGradStart: '#0E7490',
        brushGradEnd: '#06B6D4',
        ringActive: 'ring-[#0891B2]/45 border-[#0891B2]',
      };
    default:
      return {
        topWaveFill: '#1D6FE2',
        topWaveAccent: '#0284C7',
        bottomWaveFill: '#1D4ED8',
        bottomWaveHighlight: '#38BDF8',
        brushGradStart: '#1D4ED8',
        brushGradEnd: '#0284C7',
        ringActive: 'ring-[#1D6FE2]/45 border-[#1D6FE2]',
      };
  }
};

const LanyardBrandMark: React.FC<{ timelineId: string }> = ({ timelineId }) => {
  if (timelineId === 'magic') {
    return (
      <span className="-rotate-90 inline-flex items-center gap-1 font-display text-[11px] font-bold tracking-wide text-white whitespace-nowrap">
        <svg viewBox="0 0 16 16" aria-hidden="true" className="h-2.5 w-2.5 shrink-0 fill-[#F97316]">
          <path d="M8 0 L9.8 6.2 L16 8 L9.8 9.8 L8 16 L6.2 9.8 L0 8 L6.2 6.2 Z" />
        </svg>
        <span>Magic</span>
      </span>
    );
  }
  if (timelineId === 'dell') {
    return (
      <span className="-rotate-90 font-display text-[12px] font-extrabold tracking-widest text-white whitespace-nowrap">
        DELL
      </span>
    );
  }
  if (timelineId === 'tcs') {
    return (
      <span className="font-display text-[13px] font-extrabold tracking-tight bg-gradient-to-r from-[#EC4899] via-[#F97316] to-[#38BDF8] bg-clip-text text-transparent whitespace-nowrap">
        tcs
      </span>
    );
  }
  return (
    <span className="-rotate-90 inline-flex items-center font-display text-[12px] font-bold tracking-tight text-white whitespace-nowrap">
      soget
      <span className="relative inline-block">
        i
        <span
          aria-hidden="true"
          className="absolute -top-0.5 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-[#F97316]"
        />
      </span>
    </span>
  );
};

const CompanyHeaderMark: React.FC<{ badge: CareerBadge }> = ({ badge }) => {
  if (badge.timelineId === 'magic') {
    return (
      <div className="flex min-h-[40px] items-center justify-center gap-1">
        <span className="font-display text-[15px] font-bold tracking-tight text-[#0F295C]">
          MagicSoftware
        </span>
        <svg viewBox="0 0 20 20" aria-hidden="true" className="h-3.5 w-3.5 shrink-0 fill-[#F97316]">
          <path d="M10 0 L12.4 7.6 L20 10 L12.4 12.4 L10 20 L7.6 12.4 L0 10 L7.6 7.6 Z" />
        </svg>
      </div>
    );
  }

  if (badge.timelineId === 'dell') {
    return (
      <div className="flex min-h-[40px] items-center justify-center">
        <span className="font-display text-[22px] font-black tracking-wider text-[#007DB8]">
          D<span className="inline-block -rotate-12">E</span>LL
        </span>
      </div>
    );
  }

  if (badge.timelineId === 'tcs') {
    return (
      <div className="flex min-h-[40px] items-center justify-center gap-2">
        <span className="font-display text-[20px] font-extrabold tracking-tight bg-gradient-to-r from-[#EC4899] via-[#E11D48] to-[#3B82F6] bg-clip-text text-transparent">
          tcs
        </span>
        <div className="border-l border-slate-300 pl-2 text-left font-sans text-[7px] font-bold leading-tight text-[#0369A1]">
          <div>TATA</div>
          <div>CONSULTANCY</div>
          <div>SERVICES</div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-[40px] flex-col items-center justify-center">
      <span className="font-display text-[21px] font-bold leading-none tracking-tight text-[#0070AD]">
        soget
        <span className="relative inline-block">
          i
          <span
            aria-hidden="true"
            className="absolute top-[1px] left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-[#F97316]"
          />
        </span>
      </span>
      <span className="mt-0.5 inline-flex items-center gap-1 font-sans text-[8.5px] font-medium text-[#0284C7]">
        <span>part of</span>
        <span className="italic font-semibold">Capgemini</span>
      </span>
    </div>
  );
};

const BrushStrokeRibbon: React.FC<{
  label: string;
  startColor: string;
  endColor: string;
  gradId: string;
  isSelected: boolean;
}> = ({ label, startColor, endColor, gradId, isSelected }) => {
  const words = label.split(' ');
  const splitTwoLines = label.length > 15 && words.length >= 3;

  return (
    <div
      className={`relative flex h-12 w-[178px] items-center justify-center transition-transform duration-200 group-hover/badge:scale-105 ${
        isSelected ? 'scale-105 drop-shadow-[0_6px_14px_rgba(15,41,92,0.28)]' : 'drop-shadow-[0_4px_8px_rgba(15,41,92,0.18)]'
      }`}
    >
      <svg
        viewBox="0 0 220 62"
        aria-hidden="true"
        className="absolute inset-0 h-full w-full overflow-visible"
      >
        <defs>
          <linearGradient id={gradId} x1="0%" y1="30%" x2="100%" y2="70%">
            <stop offset="0%" stopColor={startColor} />
            <stop offset="100%" stopColor={endColor} />
          </linearGradient>
        </defs>
        {/* Jagged Painterly Brushstroke Shape */}
        <path
          d="M14 22 L4 17 L28 11 L195 4 L214 10 L199 17 L218 24 L203 33 L215 41 L191 49 L198 55 L26 59 L6 52 L19 45 L3 38 L18 30 Z"
          fill={`url(#${gradId})`}
        />
        <path
          d="M28 15 L188 9 M22 52 L182 47"
          stroke="rgba(255,255,255,0.25)"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
      </svg>
      <span className="relative z-10 px-4 text-center font-display text-[13px] font-bold italic leading-tight tracking-tight text-white">
        {splitTwoLines ? (
          <>
            {words.slice(0, 2).join(' ')}
            <br />
            {words.slice(2).join(' ')}
          </>
        ) : label === 'Broader Impact' ? (
          <>
            Broader
            <br />
            Impact
          </>
        ) : (
          label
        )}
      </span>
    </div>
  );
};

const renderSkillPillIcon = (id: string) => {
  switch (id) {
    case 'angular':
      return (
        <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-[#DD0031] font-display text-xs font-extrabold text-white shadow-xs">
          A
        </span>
      );
    case 'nx':
      return (
        <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center font-display text-base font-black tracking-tighter text-[#143055]">
          Nx
        </span>
      );
    case 'wcag':
      return (
        <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#1D6FE2] text-white shadow-xs">
          <Accessibility className="h-4 w-4" />
        </span>
      );
    case 'playwright':
      return (
        <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#16A34A] text-white shadow-xs">
          <CheckCircle2 className="h-4 w-4" />
        </span>
      );
    case 'azure':
      return (
        <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center text-[#0284C7]">
          <Cloud className="h-6 w-6 fill-[#E0F2FE]" />
        </span>
      );
    case 'analytics':
      return (
        <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center text-[#1D6FE2]">
          <BarChart3 className="h-6 w-6" />
        </span>
      );
    default:
      return (
        <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center text-[#F59E0B]">
          <Lightbulb className="h-6 w-6 fill-[#FEF3C7]" />
        </span>
      );
  }
};

export const CareerJourneyBadges: React.FC<CareerJourneyBadgesProps> = ({
  selectedRoleId,
  onSelectRole,
  onSelectTechCategory,
  onOpenPoster,
}) => {
  return (
    <div className="cyber-glow-card relative mt-8 overflow-hidden rounded-3xl border border-[#BFDBFE] bg-gradient-to-br from-[#F7FAFF] via-[#EBF3FF] to-[#DCE9FC] px-4 py-7 shadow-[0_14px_40px_rgba(15,41,92,0.16)] sm:px-8 sm:py-9">
      {/* Exact Sweeping Corner Blue/Amber Waves & Halftone Matrix from Reference Design */}
      <svg
        viewBox="0 0 1200 720"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full"
      >
        {/* Top-left blue & orange ribbon swoosh */}
        <path d="M0 0 L240 0 C150 55 75 98 0 140 Z" fill="#0B3B96" />
        <path d="M0 98 C75 62 155 24 235 0 L262 0 C172 42 92 84 0 124 Z" fill="#F59E0B" />
        <path d="M195 0 C125 38 65 72 0 104 L0 74 C60 44 115 18 160 0 Z" fill="#2563EB" />

        {/* Bottom-left sweeping wave */}
        <path d="M0 575 C95 625 185 675 295 720 L0 720 Z" fill="#0B3B96" />
        <path d="M0 605 C95 645 180 684 265 720 L232 720 C155 685 78 650 0 622 Z" fill="#F59E0B" />
        <path d="M0 632 C85 668 158 696 225 720 L145 720 C90 698 42 678 0 660 Z" fill="#2563EB" />

        {/* Bottom-right sweeping wave */}
        <path d="M905 720 C1025 668 1120 622 1200 570 L1200 720 Z" fill="#0B3B96" />
        <path d="M935 720 C1038 674 1125 634 1200 594 L1200 614 C1128 652 1045 686 968 720 Z" fill="#F59E0B" />
        <path d="M980 720 C1065 682 1138 648 1200 618 L1200 658 C1140 685 1075 706 1025 720 Z" fill="#1D6FE2" />

        {/* Top-right subtle halftone dot cluster */}
        <g fill="#93C5FD" fillOpacity="0.4">
          {[0, 1, 2, 3, 4, 5].map((col) =>
            [0, 1, 2, 3].map((row) => (
              <circle key={`${col}-${row}`} cx={1075 + col * 18} cy={22 + row * 18} r="4" />
            ))
          )}
        </g>
      </svg>

      {onOpenPoster && (
        <button
          type="button"
          onClick={onOpenPoster}
          aria-label="Open original Career Journey infographic fullscreen"
          className="absolute top-3.5 right-3.5 z-20 inline-flex items-center gap-1.5 rounded-lg border border-blue-200 bg-white/85 px-2.5 py-1.5 font-mono text-[11px] font-semibold text-[#0E3173] shadow-xs backdrop-blur-sm transition-colors hover:border-[#1D6FE2] hover:text-[#1D6FE2]"
        >
          <Maximize2 className="h-3.5 w-3.5" />
          <span className="hidden sm:inline">View Poster</span>
        </button>
      )}

      {/* Exact Top Banner Title & Tagline */}
      <div className="relative z-10 text-center">
        <h2 className="font-display text-2xl font-extrabold tracking-tight text-[#0E3173] sm:text-4xl">
          Mohit Kumar Gupta
        </h2>
        <p className="mt-1 font-display text-xs font-semibold text-[#153E82] sm:text-base">
          Senior / Lead Front-End Engineer &nbsp;|&nbsp; Angular • Nx • Scalable UI Architecture
        </p>

        <div className="mx-auto mt-2.5 flex max-w-4xl items-center justify-center gap-3 sm:gap-5">
          <span className="hidden h-[1.5px] flex-1 bg-[#1D6FE2]/65 sm:block" />
          <p className="font-display text-xs font-semibold italic tracking-wide text-[#0E3173] sm:text-base">
            Think Again, and Try Again, everything is possible!
          </p>
          <span className="hidden h-[1.5px] flex-1 bg-[#1D6FE2]/65 sm:block" />
        </div>
      </div>

      {/* 4 Hanging Lanyard ID Badges + Chevron Connectors + Brushstroke Ribbons */}
      <div className="relative z-10 mt-6 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-7">
        {BADGE_JOURNEY.map((badge, index) => {
          const isSelected = selectedRoleId === badge.timelineId;
          const style = getBadgeStyleConfig(badge.tone);

          return (
            <div key={badge.timelineId} className="group/badge relative flex flex-col items-center">
              {index < BADGE_JOURNEY.length - 1 && (
                <ChevronRight
                  aria-hidden="true"
                  strokeWidth={3.5}
                  className="pointer-events-none absolute top-[46%] -right-5 hidden h-7 w-7 -translate-y-1/2 text-[#0E3E9E] lg:block"
                />
              )}

              <div className="lanyard-swing flex w-full flex-col items-center">
                {/* Navy-Blue Branded Woven Lanyard Strap */}
                <div className="relative flex h-14 w-11 items-center justify-center overflow-hidden rounded-t-sm bg-gradient-to-b from-[#062269] via-[#0F3F9E] to-[#1A58C8] shadow-md">
                  <div className="pointer-events-none absolute inset-y-0 left-1 w-px bg-white/15" />
                  <div className="pointer-events-none absolute inset-y-0 right-1 w-px bg-white/15" />
                  <LanyardBrandMark timelineId={badge.timelineId} />
                </div>

                {/* Gold Metallic Carabiner Clasp */}
                <svg
                  viewBox="0 0 48 26"
                  aria-hidden="true"
                  className="-mt-1.5 z-10 h-6 w-12 shrink-0 drop-shadow-sm"
                >
                  <rect x="15" y="1" width="18" height="7" rx="2.5" fill="#B45309" />
                  <rect x="16.5" y="2" width="15" height="5" rx="1.5" fill="#FBBF24" />
                  <circle cx="24" cy="13" r="6" fill="#FDE68A" stroke="#92400E" strokeWidth="1.6" />
                  <circle cx="24" cy="13" r="3" fill="none" stroke="#B45309" strokeWidth="1" />
                  <rect x="18" y="17" width="12" height="7" rx="2" fill="#D97706" />
                  <rect x="20" y="18.5" width="8" height="4" rx="1" fill="#FDE68A" />
                </svg>

                {/* Glossy White ID Badge Holder */}
                <button
                  type="button"
                  onClick={() => onSelectRole(badge.timelineId)}
                  aria-pressed={isSelected}
                  className={`relative -mt-1.5 flex w-full max-w-[238px] flex-col items-center overflow-hidden rounded-[20px] border bg-white px-4 pt-3 pb-5 text-center shadow-[0_12px_28px_rgba(15,41,92,0.16)] transition-all duration-200 group-hover/badge:-translate-y-1 ${
                    isSelected
                      ? `${style.ringActive} ring-4 shadow-[0_16px_34px_rgba(15,41,92,0.24)]`
                      : 'border-slate-200/90 hover:border-blue-300'
                  }`}
                >
                  {/* Badge Slot Cutout */}
                  <span
                    aria-hidden="true"
                    className="mb-1.5 h-2 w-10 rounded-full border border-slate-300 bg-slate-100 shadow-inner"
                  />

                  {/* Top Curved Color Wave */}
                  <svg
                    viewBox="0 0 240 24"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                    className="pointer-events-none absolute top-0 left-0 h-5 w-full"
                  >
                    <path
                      d="M0 0 L240 0 L240 12 Q180 24 120 12 Q60 2 0 14 Z"
                      fill={style.topWaveFill}
                      fillOpacity="0.92"
                    />
                    <path
                      d="M0 0 L240 0 L240 7 Q160 15 80 8 Q35 4 0 9 Z"
                      fill={style.topWaveAccent}
                      fillOpacity="0.55"
                    />
                  </svg>

                  {/* Specular Glass Highlight Strip */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 left-2 w-3 bg-gradient-to-r from-white/50 to-transparent"
                  />

                  <div className="relative z-10 mt-1 w-full">
                    <CompanyHeaderMark badge={badge} />
                  </div>

                  {/* Crisp Square Portrait Frame */}
                  <div className="relative z-10 mt-2 aspect-square w-32 overflow-hidden rounded-lg border border-slate-200 bg-slate-100 shadow-xs">
                    <img
                      src={badge.portrait}
                      alt={`${badge.companyName} — Mohit Kumar Gupta`}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover transition-transform duration-300 group-hover/badge:scale-105"
                    />
                  </div>

                  <p className="relative z-10 mt-3 flex min-h-[38px] items-center justify-center font-display text-[13px] font-bold leading-snug text-[#0F295C]">
                    {badge.roleTitle}
                  </p>
                  <p className="relative z-10 mt-0.5 font-mono text-[10.5px] font-medium text-slate-500 tabular-nums">
                    {badge.period}
                  </p>

                  {/* Bottom Curved Color Wave */}
                  <svg
                    viewBox="0 0 240 28"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                    className="pointer-events-none absolute bottom-0 left-0 h-6 w-full"
                  >
                    <path
                      d="M0 28 L240 28 L240 8 Q170 22 105 14 Q45 6 0 16 Z"
                      fill={style.bottomWaveHighlight}
                      fillOpacity="0.55"
                    />
                    <path
                      d="M0 28 L240 28 L240 13 Q175 24 115 16 Q55 8 0 19 Z"
                      fill={style.bottomWaveFill}
                    />
                  </svg>
                </button>
              </div>

              {/* Painterly Brushstroke Action Ribbon */}
              <button
                type="button"
                onClick={() => onSelectRole(badge.timelineId)}
                aria-label={`Inspect ${badge.companyName} — ${badge.actionRibbon}`}
                className="mt-3 focus-visible:outline-2 focus-visible:outline-[#1D6FE2]"
              >
                <BrushStrokeRibbon
                  label={badge.actionRibbon}
                  startColor={style.brushGradStart}
                  endColor={style.brushGradEnd}
                  gradId={`brush-${badge.timelineId}`}
                  isSelected={isSelected}
                />
              </button>
            </div>
          );
        })}
      </div>

      {/* Frosted White 7-Item Skill Bar with Vertical Gold Dividers */}
      <div className="relative z-10 mx-auto mt-8 max-w-5xl rounded-2xl border border-blue-200/90 bg-white/90 px-3 py-2.5 shadow-[0_8px_22px_rgba(15,41,92,0.08)] backdrop-blur-sm sm:px-5">
        <div className="flex flex-wrap items-center justify-center gap-y-2 sm:justify-between">
          {JOURNEY_HIGHLIGHT_SKILLS.map((skill, idx) => (
            <React.Fragment key={skill.id}>
              <button
                type="button"
                onClick={() => onSelectTechCategory?.(skill.category)}
                className="group flex items-center gap-2 rounded-xl px-2.5 py-1.5 text-left transition-colors hover:bg-blue-50/90"
              >
                {renderSkillPillIcon(skill.id)}
                <div className="leading-tight">
                  <p className="font-display text-xs font-semibold text-[#0F295C] group-hover:text-[#1D6FE2] whitespace-nowrap">
                    {skill.label}
                  </p>
                  {skill.subLabel && (
                    <p className="font-sans text-[11px] font-medium text-[#1E3A8A] whitespace-nowrap">
                      {skill.subLabel}
                    </p>
                  )}
                </div>
              </button>
              {idx < JOURNEY_HIGHLIGHT_SKILLS.length - 1 && (
                <span
                  aria-hidden="true"
                  className="hidden h-7 w-[1.5px] bg-gradient-to-b from-amber-300 via-amber-500 to-amber-300 md:block"
                />
              )}
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* Exact Footer Tagline */}
      <div className="relative z-10 mx-auto mt-6 flex max-w-3xl items-center justify-center gap-4">
        <span className="hidden h-[1.5px] flex-1 bg-[#0E3173]/55 sm:block" />
        <p className="text-center font-display text-xs font-extrabold italic tracking-[0.2em] text-[#0E3173] uppercase sm:text-sm">
          BIGGER DREAMS. GREATER IMPACT.
        </p>
        <span className="hidden h-[1.5px] flex-1 bg-[#0E3173]/55 sm:block" />
      </div>
    </div>
  );
};
