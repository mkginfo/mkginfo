import React from 'react';
import {
  ArrowRight,
  BarChart3,
  CheckSquare,
  Cpu,
  Globe,
  Landmark,
  Rocket,
  ShieldCheck,
  Users,
} from 'lucide-react';
import {
  BANNER_TECH_RIBBON,
  CORE_CAPABILITY_PANELS,
  PORTFOLIO_PROFILE,
  type TechCategory,
} from '../data/portfolioData';
import { useThemeRoute, type ThemeMode } from '../context/ThemeContext';

interface ScalableAboutBannerProps {
  onSelectTechCategory: (category: TechCategory) => void;
  onContactClick?: () => void;
}

const getTechBadgeColor = (label: string) => {
  switch (label) {
    case 'Angular':
      return 'border-rose-400/50 bg-rose-500/12 text-rose-600 dark:text-rose-300';
    case 'React':
      return 'border-sky-400/50 bg-sky-500/12 text-sky-600 dark:text-sky-300';
    case 'Vue.js':
      return 'border-emerald-400/50 bg-emerald-500/12 text-emerald-700 dark:text-emerald-300';
    case 'Nx Monorepos':
      return 'border-indigo-400/50 bg-indigo-500/12 text-indigo-700 dark:text-indigo-200';
    case 'TypeScript':
      return 'border-blue-500/50 bg-blue-500/12 text-blue-700 dark:text-sky-300';
    case 'RxJS':
      return 'border-fuchsia-400/50 bg-fuchsia-500/12 text-fuchsia-700 dark:text-fuchsia-300';
    case 'Signals':
      return 'border-violet-500/50 bg-violet-500/12 text-violet-700 dark:text-violet-300';
    case 'Ionic':
      return 'border-cyan-500/50 bg-cyan-500/12 text-cyan-700 dark:text-cyan-300';
    case 'Playwright':
      return 'border-amber-500/50 bg-amber-500/12 text-amber-700 dark:text-amber-300';
    case 'Cypress':
      return 'border-teal-500/50 bg-teal-500/12 text-teal-700 dark:text-teal-300';
    case 'GitHub Copilot':
      return 'border-violet-500/50 bg-violet-500/12 text-violet-700 dark:text-purple-300';
    default:
      return 'border-sky-500/50 bg-sky-500/12 text-sky-700 dark:text-cyan-300';
  }
};

const getPillarAccent = (accent: 'cyan' | 'purple' | 'emerald') => {
  switch (accent) {
    case 'purple':
      return {
        topLine: 'from-indigo-500 via-violet-500 to-cyan-500',
        iconBox:
          'border-indigo-400/45 bg-indigo-500/12 text-indigo-700 dark:text-indigo-300',
        checkColor: 'text-indigo-600 dark:text-indigo-300',
      };
    case 'emerald':
      return {
        topLine: 'from-emerald-500 via-teal-400 to-cyan-500',
        iconBox:
          'border-emerald-400/45 bg-emerald-500/12 text-emerald-700 dark:text-emerald-300',
        checkColor: 'text-emerald-600 dark:text-emerald-300',
      };
    default:
      return {
        topLine: 'from-cyan-500 via-sky-400 to-indigo-500',
        iconBox: 'border-cyan-400/45 bg-cyan-500/12 text-cyan-700 dark:text-cyan-300',
        checkColor: 'text-cyan-600 dark:text-cyan-300',
      };
  }
};

const PillarVisualGraphic: React.FC<{ id: string; theme: ThemeMode }> = ({ id, theme }) => {
  const isLight = theme === 'light';
  const isCyber = theme === 'cyber';
  const primaryHex = isLight ? '#0891B2' : isCyber ? '#00E5FF' : '#00CFFF';
  const secondaryHex = isLight ? '#6366F1' : isCyber ? '#EC37FF' : '#818CF8';
  if (id === 'scalable-architecture') {
    return (
      <svg viewBox="0 0 220 76" aria-hidden="true" className="mt-4 h-14 w-full overflow-visible">
        <ellipse
          cx="110"
          cy="64"
          rx="66"
          ry="7"
          fill={
            isLight
              ? 'rgba(8,145,178,0.14)'
              : isCyber
                ? 'rgba(236,55,255,0.22)'
                : 'rgba(0,207,255,0.2)'
          }
        />
        <g className="animate-float-slow">
          <polygon
            points="110,40 158,54 110,68 62,54"
            fill={isLight ? '#DBEAFE' : '#14243D'}
            stroke={primaryHex}
            strokeWidth="1.2"
          />
          <polygon
            points="110,22 142,32 110,42 78,32"
            fill={isLight ? '#93C5FD' : primaryHex}
            stroke={isLight ? '#0891B2' : '#A5F3FC'}
            strokeWidth="1.1"
          />
          <polygon
            points="110,6 130,13 110,20 90,13"
            fill={secondaryHex}
            stroke={isLight ? '#E0E7FF' : '#E0F2FE'}
            strokeWidth="1.1"
          />
        </g>
      </svg>
    );
  }

  if (id === 'ai-driven') {
    return (
      <svg viewBox="0 0 220 76" aria-hidden="true" className="mt-4 h-14 w-full overflow-visible">
        <path
          d="M18 62 H56 L70 50 M202 62 H164 L150 50"
          fill="none"
          stroke={primaryHex}
          strokeOpacity="0.48"
          strokeWidth="1.3"
        />
        <g className="animate-float-slow">
          <rect
            x="68"
            y="10"
            width="84"
            height="42"
            rx="5"
            fill={isLight ? '#0F172A' : '#07111F'}
            stroke={primaryHex}
            strokeWidth="1.4"
          />
          <text
            x="110"
            y="36"
            textAnchor="middle"
            fill={isLight ? '#38BDF8' : isCyber ? '#EC37FF' : '#00E5FF'}
            fontSize="14"
            fontFamily="monospace"
            fontWeight="bold"
          >
            &lt;/&gt;
          </text>
          <polygon
            points="62,54 158,54 168,64 52,64"
            fill={isLight ? '#CBD5E1' : '#14243D'}
            stroke={isLight ? '#64748B' : secondaryHex}
            strokeWidth="1.1"
          />
        </g>
      </svg>
    );
  }

  if (id === 'quality-a11y') {
    return (
      <svg viewBox="0 0 220 76" aria-hidden="true" className="mt-4 h-14 w-full overflow-visible">
        <path
          d="M16 44 Q65 26 110 44 T204 44"
          fill="none"
          stroke="#059669"
          strokeOpacity="0.38"
          strokeWidth="1.5"
        />
        <g className="animate-float-slow">
          <path
            d="M110 10 L134 19 V37 C134 51 123 61 110 67 C97 61 86 51 86 37 V19 Z"
            fill={isLight ? 'rgba(5,150,105,0.14)' : 'rgba(52,211,153,0.16)'}
            stroke={isLight ? '#059669' : '#34D399'}
            strokeWidth="1.8"
          />
          <path
            d="M99 38 L106 45 L121 30"
            fill="none"
            stroke={isLight ? '#047857' : '#A7F3D0'}
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      </svg>
    );
  }

  if (id === 'leadership') {
    return (
      <svg viewBox="0 0 220 76" aria-hidden="true" className="mt-4 h-14 w-full overflow-visible">
        <defs>
          <radialGradient id="cap-horizon" cx="50%" cy="62%" r="48%">
            <stop offset="0%" stopColor={secondaryHex} stopOpacity={isLight ? '0.35' : '0.68'} />
            <stop offset="100%" stopColor="transparent" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="110" cy="40" r="34" fill="url(#cap-horizon)" />
        <polygon
          points="24,70 84,42 110,48 144,40 196,70"
          fill={isLight ? '#CBD5E1' : '#0B1830'}
        />
        <polygon
          points="60,70 110,38 160,70"
          fill={isLight ? '#64748B' : '#14243D'}
          stroke={secondaryHex}
          strokeOpacity="0.65"
          strokeWidth="1"
        />
        <g fill={isLight ? '#0F172A' : '#E0E7FF'}>
          <circle cx="88" cy="37" r="2.4" />
          <rect x="86" y="40" width="4" height="9" rx="1.4" />
          <circle cx="110" cy="31" r="2.8" />
          <rect x="107.6" y="35" width="4.8" height="12" rx="1.5" />
          <circle cx="132" cy="37" r="2.4" />
          <rect x="130" y="40" width="4" height="9" rx="1.4" />
        </g>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 220 76" aria-hidden="true" className="mt-4 h-14 w-full overflow-visible">
      <path
        d="M28 58 L70 42 L110 48 L152 24 L194 14"
        fill="none"
        stroke={primaryHex}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {[
        [28, 58],
        [70, 42],
        [110, 48],
        [152, 24],
        [194, 14],
      ].map(([cx, cy], idx) => (
        <circle
          key={idx}
          cx={cx}
          cy={cy}
          r="3.2"
          fill={idx % 2 === 0 ? primaryHex : secondaryHex}
        />
      ))}
      <g fill={isLight ? 'rgba(8,145,178,0.2)' : 'rgba(0,207,255,0.22)'}>
        <rect x="44" y="52" width="12" height="16" rx="2" />
        <rect x="84" y="44" width="12" height="24" rx="2" />
        <rect x="124" y="36" width="12" height="32" rx="2" />
        <rect x="164" y="24" width="12" height="44" rx="2" />
      </g>
    </svg>
  );
};

export const ScalableAboutBanner: React.FC<ScalableAboutBannerProps> = ({
  onSelectTechCategory,
  onContactClick,
}) => {
  const { theme, navigate } = useThemeRoute();

  const getHeaderIcon = (id: string) => {
    switch (id) {
      case 'scalable-architecture':
        return Rocket;
      case 'ai-driven':
        return Cpu;
      case 'quality-a11y':
        return ShieldCheck;
      case 'leadership':
        return Users;
      default:
        return BarChart3;
    }
  };

  return (
    <div className="theme-card cyber-glow-card hud-reticle rounded-2xl p-5 sm:p-7">
      {/* 1. Interactive Tech Stack Ribbon */}
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3">
          <div>
            <p className="font-mono text-xs font-semibold text-[var(--accent)]">
              Core Engineering Capabilities &amp; Stack
            </p>
            <h2 className="mt-1 text-xl font-bold text-[var(--text-primary)] sm:text-2xl">
              Five Pillars of Enterprise Architecture
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onSelectTechCategory('All')}
            className="inline-flex items-center gap-1 font-mono text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--accent)] whitespace-nowrap"
          >
            <span>Explore Technology Universe</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)]/90 px-3 py-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] sm:justify-between sm:px-5">
          {BANNER_TECH_RIBBON.map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={() => onSelectTechCategory(item.category)}
              title={`Filter ${item.label} in Technology Universe`}
              className="group flex flex-col items-center gap-1.5 rounded-lg border border-transparent px-2 py-1.5 transition-all duration-150 hover:-translate-y-0.5 hover:border-[var(--border-subtle)] hover:bg-[var(--bg-surface)]"
            >
              <span
                className={`inline-flex h-9 w-9 items-center justify-center rounded-lg border font-mono text-[11px] font-bold shadow-[0_0_12px_rgba(0,0,0,0.06)] transition-transform group-hover:scale-105 ${getTechBadgeColor(item.label)}`}
              >
                {item.short}
              </span>
              <span className="font-mono text-[10px] font-medium text-[var(--text-secondary)] group-hover:text-[var(--text-primary)] whitespace-nowrap">
                {item.label}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* 2. Five Distinctive Core Engineering Capability Panels */}
      <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
        {CORE_CAPABILITY_PANELS.map((panel) => {
          const Icon = getHeaderIcon(panel.id);
          const style = getPillarAccent(panel.accent);
          return (
            <div
              key={panel.id}
              className="holo-sheen hud-reticle cyber-glow-card flex flex-col justify-between overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] transition-all hover:-translate-y-0.5 hover:border-[var(--border-strong)]"
            >
              <div className={`h-1 w-full bg-gradient-to-r ${style.topLine}`} />
              <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
                <div>
                  <div className="flex items-center gap-2.5">
                    <div
                      className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border ${style.iconBox}`}
                    >
                      <Icon className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="font-mono text-[10px] font-semibold text-[var(--text-muted)]">
                        Capability {panel.code}
                      </p>
                      <h3 className="font-display text-sm font-bold leading-snug text-[var(--text-primary)]">
                        {panel.title}
                      </h3>
                    </div>
                  </div>

                  <p className="mt-3 text-xs leading-relaxed text-[var(--text-muted)]">
                    {panel.description}
                  </p>

                  <ul className="mt-3.5 space-y-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                    {panel.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-2">
                        <CheckSquare className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${style.checkColor}`} />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <PillarVisualGraphic id={panel.id} theme={theme} />
              </div>
            </div>
          );
        })}
      </div>

      {/* 3. Domain Footprint & Collaboration Strip (No Client Identities) */}
      <div className="mt-6 grid grid-cols-1 items-center gap-4 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] px-5 py-4 md:grid-cols-2 xl:grid-cols-4">
        <div className="flex items-center gap-3">
          <div className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[var(--border-strong)] bg-[var(--accent-soft)] font-display text-sm font-bold text-[var(--accent)] tabular-nums">
            15+
          </div>
          <div>
            <p className="font-display text-sm font-bold text-[var(--text-primary)]">
              Years Enterprise Tech
            </p>
            <p className="text-xs text-[var(--text-muted)]">Architecture &amp; Leadership</p>
          </div>
        </div>

        <div className="flex items-center gap-3 xl:border-l xl:border-[var(--border-subtle)] xl:pl-5">
          <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--accent-soft)] text-[var(--accent)]">
            <Landmark className="h-5 w-5" />
          </div>
          <div className="min-w-0">
            <p className="font-display text-sm font-bold text-[var(--text-primary)]">Core Sectors</p>
            <p className="text-xs leading-snug text-[var(--text-secondary)]">
              Digital Banking · Aviation · Education · CoE
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 xl:border-l xl:border-[var(--border-subtle)] xl:pl-5">
          <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--accent-secondary-soft)] text-[var(--accent-secondary)]">
            <Globe className="h-5 w-5" />
          </div>
          <div className="min-w-0">
            <p className="font-display text-sm font-bold text-[var(--text-primary)]">
              Additional Domains
            </p>
            <p className="text-xs leading-snug text-[var(--text-secondary)]">
              {PORTFOLIO_PROFILE.otherIndustries}
            </p>
          </div>
        </div>

        <div className="flex xl:justify-end">
          <button
            type="button"
            onClick={() =>
              onContactClick ? onContactClick() : navigate('journey', 'contact')
            }
            className="hud-btn-primary inline-flex w-full items-center justify-center gap-2 rounded-lg px-4 py-2.5 font-display text-xs font-semibold xl:w-auto whitespace-nowrap"
          >
            <span>Let&apos;s Connect</span>
            <ArrowRight className="h-4 w-4 shrink-0" />
          </button>
        </div>
      </div>
    </div>
  );
};
