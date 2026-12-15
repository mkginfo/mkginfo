import React from 'react';
import {
  CheckSquare,
  Cpu,
  Handshake,
  Landmark,
  Rocket,
  ShieldCheck,
  Star,
  Users,
} from 'lucide-react';
import {
  BANNER_TECH_RIBBON,
  CORE_PILLARS,
  type TechCategory,
} from '../data/portfolioData';

interface ScalableAboutBannerProps {
  onSelectTechCategory: (category: TechCategory) => void;
}

const getPillarStyle = (id: string) => {
  switch (id) {
    case 'architecture':
      return {
        borderGrad: 'from-[#B026FF] via-[#6366F1] to-[#00F0FF]',
        glowShadow:
          'shadow-[0_0_26px_rgba(176,38,255,0.28)] hover:shadow-[0_0_38px_rgba(176,38,255,0.5)]',
        iconBox: 'border-purple-400/50 bg-purple-500/15 text-[#c084fc]',
        checkColor: 'text-sky-400',
        ambientRadial:
          'bg-[radial-gradient(circle_at_50%_100%,rgba(99,102,241,0.28),transparent_68%)]',
      };
    case 'ai':
      return {
        borderGrad: 'from-[#00F0FF] via-cyan-300 to-[#3B82F6]',
        glowShadow:
          'shadow-[0_0_26px_rgba(0,240,255,0.28)] hover:shadow-[0_0_38px_rgba(0,240,255,0.5)]',
        iconBox: 'border-cyan-400/50 bg-cyan-500/15 text-[#00F0FF]',
        checkColor: 'text-[#00F0FF]',
        ambientRadial:
          'bg-[radial-gradient(circle_at_50%_100%,rgba(0,240,255,0.28),transparent_68%)]',
      };
    case 'quality':
      return {
        borderGrad: 'from-[#00FF9D] via-teal-400 to-[#00F0FF]',
        glowShadow:
          'shadow-[0_0_26px_rgba(0,255,157,0.26)] hover:shadow-[0_0_38px_rgba(0,255,157,0.48)]',
        iconBox: 'border-emerald-400/50 bg-emerald-500/15 text-[#00FF9D]',
        checkColor: 'text-[#00FF9D]',
        ambientRadial:
          'bg-[radial-gradient(circle_at_50%_100%,rgba(0,255,157,0.28),transparent_68%)]',
      };
    default:
      return {
        borderGrad: 'from-[#B026FF] via-fuchsia-500 to-indigo-400',
        glowShadow:
          'shadow-[0_0_26px_rgba(176,38,255,0.28)] hover:shadow-[0_0_38px_rgba(176,38,255,0.5)]',
        iconBox: 'border-fuchsia-400/50 bg-purple-500/15 text-purple-300',
        checkColor: 'text-sky-400',
        ambientRadial:
          'bg-[radial-gradient(circle_at_50%_100%,rgba(176,38,255,0.3),transparent_68%)]',
      };
  }
};

const PillarVisualGraphic: React.FC<{ id: string }> = ({ id }) => {
  if (id === 'architecture') {
    return (
      <svg
        viewBox="0 0 220 90"
        aria-hidden="true"
        className="mt-4 h-20 w-full overflow-visible"
      >
        <defs>
          <linearGradient id="arch-top" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#00F0FF" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#6366F1" stopOpacity="0.9" />
          </linearGradient>
          <linearGradient id="arch-side" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#4F46E5" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#1E1B4B" stopOpacity="0.95" />
          </linearGradient>
        </defs>
        {/* Glowing platform halo */}
        <ellipse cx="110" cy="76" rx="74" ry="9" fill="rgba(0,240,255,0.18)" />
        {/* Bottom isometric layer */}
        <g className="animate-float-slow">
          <polygon
            points="110,48 164,64 110,80 56,64"
            fill="url(#arch-side)"
            stroke="#00F0FF"
            strokeWidth="1.1"
            strokeOpacity="0.7"
          />
          {/* Middle isometric block */}
          <polygon
            points="110,28 148,40 110,52 72,40"
            fill="url(#arch-top)"
            stroke="#A5F3FC"
            strokeWidth="1.2"
          />
          <polygon
            points="72,40 110,52 110,63 72,51"
            fill="#312E81"
            stroke="#6366F1"
            strokeWidth="0.9"
          />
          <polygon
            points="148,40 110,52 110,63 148,51"
            fill="#1E1B4B"
            stroke="#00F0FF"
            strokeWidth="0.9"
          />
          {/* Top floating cube */}
          <polygon
            points="110,8 134,16 110,24 86,16"
            fill="#00F0FF"
            stroke="#E0F2FE"
            strokeWidth="1.2"
          />
          <polygon
            points="86,16 110,24 110,34 86,26"
            fill="#0284C7"
            stroke="#38BDF8"
            strokeWidth="0.9"
          />
          <polygon
            points="134,16 110,24 110,34 134,26"
            fill="#4338CA"
            stroke="#A855F7"
            strokeWidth="0.9"
          />
        </g>
        {/* Data nodes */}
        <circle cx="48" cy="48" r="2.5" fill="#00F0FF" className="animate-pulse" />
        <circle cx="172" cy="44" r="2.5" fill="#B026FF" className="animate-pulse" />
      </svg>
    );
  }

  if (id === 'ai') {
    return (
      <svg
        viewBox="0 0 220 90"
        aria-hidden="true"
        className="mt-4 h-20 w-full overflow-visible"
      >
        {/* Energy circuit lines */}
        <path
          d="M15 72 H55 L70 58 M205 72 H165 L150 58"
          fill="none"
          stroke="#00F0FF"
          strokeOpacity="0.45"
          strokeWidth="1.3"
        />
        <ellipse cx="110" cy="76" rx="76" ry="8" fill="rgba(0,240,255,0.22)" />
        {/* Floating Cyber Laptop */}
        <g className="animate-float-slow">
          {/* Screen */}
          <rect
            x="68"
            y="14"
            width="84"
            height="48"
            rx="5"
            fill="#06122B"
            stroke="#00F0FF"
            strokeWidth="1.6"
          />
          <rect
            x="73"
            y="19"
            width="74"
            height="38"
            rx="3"
            fill="rgba(0,240,255,0.12)"
          />
          <text
            x="110"
            y="43"
            textAnchor="middle"
            fill="#00F0FF"
            fontSize="16"
            fontFamily="monospace"
            fontWeight="bold"
          >
            &lt;/&gt;
          </text>
          {/* Keyboard base */}
          <polygon
            points="64,63 156,63 168,74 52,74"
            fill="#0B1F44"
            stroke="#38BDF8"
            strokeWidth="1.3"
          />
          <line x1="92" y1="69" x2="128" y2="69" stroke="#00F0FF" strokeWidth="1.6" />
        </g>
        <circle cx="44" cy="28" r="2.5" fill="#00F0FF" className="animate-pulse" />
        <circle cx="176" cy="24" r="2.5" fill="#60A5FA" className="animate-pulse" />
      </svg>
    );
  }

  if (id === 'quality') {
    return (
      <svg
        viewBox="0 0 220 90"
        aria-hidden="true"
        className="mt-4 h-20 w-full overflow-visible"
      >
        {/* Emerald wave lines */}
        <path
          d="M12 52 Q65 32 110 52 T208 52"
          fill="none"
          stroke="#00FF9D"
          strokeOpacity="0.35"
          strokeWidth="1.5"
        />
        <path
          d="M12 62 Q65 78 110 58 T208 62"
          fill="none"
          stroke="#00F0FF"
          strokeOpacity="0.3"
          strokeWidth="1.3"
        />
        {/* Pulsing sonar rings */}
        <circle
          cx="110"
          cy="45"
          r="26"
          fill="none"
          stroke="#00FF9D"
          strokeWidth="1.5"
          className="animate-cyber-ring"
        />
        {/* Glowing Emerald Shield */}
        <g className="animate-float-slow">
          <path
            d="M110 14 L138 24 V44 C138 60 125 71 110 78 C95 71 82 60 82 44 V24 Z"
            fill="rgba(0,255,157,0.16)"
            stroke="#00FF9D"
            strokeWidth="2"
          />
          <path
            d="M98 45 L106 53 L123 36"
            fill="none"
            stroke="#A7F3D0"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 220 90"
      aria-hidden="true"
      className="mt-4 h-20 w-full overflow-visible"
    >
      <defs>
        <radialGradient id="summit-sun" cx="50%" cy="62%" r="48%">
          <stop offset="0%" stopColor="#FBBF24" stopOpacity="0.85" />
          <stop offset="45%" stopColor="#EC4899" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#3B0764" stopOpacity="0" />
        </radialGradient>
      </defs>
      {/* Glowing Sunrise Aura */}
      <circle cx="110" cy="48" r="42" fill="url(#summit-sun)" className="animate-pulse" />
      {/* Twinkling Horizon Stars */}
      <circle cx="38" cy="20" r="1.5" fill="#FDE68A" className="animate-pulse" />
      <circle cx="182" cy="18" r="1.8" fill="#E879F9" className="animate-pulse" />
      <circle cx="154" cy="12" r="1.2" fill="#00F0FF" />
      {/* Mountain Summit Silhouette */}
      <polygon points="16,84 82,48 114,54 148,46 204,84" fill="#13092D" />
      <polygon points="56,84 110,48 164,84" fill="#1E1042" stroke="#B026FF" strokeOpacity="0.45" strokeWidth="1" />
      {/* Team Figures on Summit */}
      <g fill="#090418" stroke="#E879F9" strokeOpacity="0.55" strokeWidth="0.6">
        <circle cx="80" cy="44" r="2.6" />
        <rect x="78" y="47" width="4" height="10" rx="1.5" />
        <circle cx="94" cy="41" r="2.8" />
        <rect x="92" y="44" width="4.2" height="12" rx="1.5" />
        <circle cx="110" cy="39" r="3.1" />
        <rect x="107.6" y="43" width="4.8" height="13" rx="1.6" />
        <circle cx="126" cy="41" r="2.8" />
        <rect x="124" y="44" width="4.2" height="12" rx="1.5" />
        <circle cx="140" cy="44" r="2.6" />
        <rect x="138" y="47" width="4" height="10" rx="1.5" />
      </g>
    </svg>
  );
};

export const ScalableAboutBanner: React.FC<ScalableAboutBannerProps> = ({
  onSelectTechCategory,
}) => {
  const getHeaderIcon = (id: string) => {
    switch (id) {
      case 'architecture':
        return Rocket;
      case 'ai':
        return Cpu;
      case 'quality':
        return ShieldCheck;
      default:
        return Users;
    }
  };

  return (
    <div className="neon-border-flow hud-reticle relative rounded-3xl bg-gradient-to-r from-[#00F0FF]/80 via-[#B026FF]/75 to-[#00FF9D]/75 p-[1.5px] shadow-[0_0_46px_rgba(0,240,255,0.2)]">
      <div className="relative overflow-hidden rounded-[23px] bg-[#050816]/95 px-4 py-8 backdrop-blur-xl sm:px-7 sm:py-10">
        {/* Subtle Animated Horizontal Laser Sweep */}
        <div
          aria-hidden="true"
          className="cyber-scan-horizontal pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-[#00F0FF]/10 to-transparent"
        />

        {/* Ambient Corner Glows matching Scalable Digital Innovation Banner */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -left-24 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(0,240,255,0.2),transparent_70%)] blur-2xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(176,38,255,0.22),transparent_70%)] blur-2xl"
        />

        {/* 1. Labeled "TECH STACK & EXPERTISE" Chamfered Neon Bar */}
        <div className="relative">
          <div className="absolute -top-3.5 left-1/2 z-20 -translate-x-1/2 rounded-full border border-[#00F0FF]/85 bg-[#081229] px-3.5 py-0.5 sm:px-5 sm:py-1 font-mono text-[10px] sm:text-[11px] font-bold tracking-[0.16em] sm:tracking-[0.22em] text-[#00F0FF] shadow-[0_0_22px_rgba(0,240,255,0.45)] whitespace-nowrap">
            TECH STACK &amp; EXPERTISE
          </div>

          <div className="neon-border-flow rounded-2xl bg-gradient-to-r from-[#00F0FF]/85 via-sky-400/75 to-[#B026FF]/85 p-[1.5px] shadow-[0_0_30px_rgba(0,240,255,0.22)]">
            <div className="hud-chamfer-bar flex flex-wrap items-center justify-center gap-1.5 sm:gap-2 bg-[#070d21]/95 px-2.5 pt-5 pb-3.5 sm:px-6 sm:pt-6 sm:pb-4 backdrop-blur-md sm:justify-between">
              {BANNER_TECH_RIBBON.map((item) => (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => onSelectTechCategory(item.category)}
                  title={`Explore ${item.label} in Tech Stack Matrix`}
                  className="group flex flex-col items-center gap-1.5 rounded-xl px-2 py-1.5 transition-all duration-200 hover:-translate-y-1 hover:bg-cyan-500/12"
                >
                  <span
                    className={`inline-flex h-9 w-9 items-center justify-center rounded-lg border font-mono text-xs font-bold shadow-[0_0_12px_rgba(0,240,255,0.18)] transition-transform duration-200 group-hover:scale-110 ${item.badgeClass}`}
                  >
                    {item.short}
                  </span>
                  <span className="font-mono text-[10px] font-medium text-slate-200 transition-colors group-hover:text-[#00F0FF] whitespace-nowrap">
                    {item.label}
                  </span>
                </button>
              ))}

              <button
                type="button"
                onClick={() => onSelectTechCategory('All')}
                aria-label="Explore all 22 technologies in Tech Stack Matrix"
                className="flex h-12 items-center justify-center rounded-xl px-2.5 font-mono text-lg font-bold tracking-widest text-[#00F0FF] transition-transform hover:scale-110 hover:text-white"
              >
                •••
              </button>
            </div>
          </div>
        </div>

        {/* 2. 4 Glowing Cyber-Border Pillar Cards with Animated Bottom Illustrations */}
        <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {CORE_PILLARS.map((pillar) => {
            const Icon = getHeaderIcon(pillar.id);
            const style = getPillarStyle(pillar.id);
            return (
              <div
                key={pillar.id}
                className={`neon-border-flow group rounded-2xl bg-gradient-to-br ${style.borderGrad} p-[1.5px] transition-all duration-300 hover:-translate-y-1.5 ${style.glowShadow}`}
              >
                <div className="holo-sheen relative flex h-full flex-col justify-between overflow-hidden rounded-[15px] bg-[#070d20]/95 p-5">
                  {/* Card bottom radial neon aura */}
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-0 ${style.ambientRadial}`}
                  />

                  <div className="relative z-10">
                    <div className="flex items-center gap-3">
                      <div
                        className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${style.iconBox}`}
                      >
                        <Icon className="h-5 w-5" />
                      </div>
                      <h3 className="font-display text-base font-bold leading-snug text-white">
                        {pillar.title}
                      </h3>
                    </div>

                    <ul className="mt-4 space-y-2 text-xs leading-relaxed text-slate-200">
                      {pillar.bullets.map((bullet) => (
                        <li key={bullet} className="flex items-start gap-2">
                          <CheckSquare
                            className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${style.checkColor}`}
                          />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="relative z-10">
                    <PillarVisualGraphic id={pillar.id} />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* 3. Bottom Chamfered Neon Command Strip */}
        <div className="mt-7 neon-border-flow rounded-2xl bg-gradient-to-r from-[#00F0FF]/85 via-[#B026FF]/75 to-[#00FF9D]/80 p-[1.5px] shadow-[0_0_32px_rgba(0,240,255,0.22)]">
          <div className="hud-chamfer-bar grid grid-cols-1 items-center gap-4 bg-[#070d20]/95 px-5 py-4 backdrop-blur-md md:grid-cols-2 xl:grid-cols-4">
            {/* 15+ Years Wreath */}
            <div className="flex items-center gap-3.5">
              <div className="relative flex h-14 w-14 shrink-0 items-center justify-center">
                <svg
                  viewBox="0 0 64 64"
                  aria-hidden="true"
                  className="h-14 w-14 text-amber-300 drop-shadow-[0_0_10px_rgba(251,191,36,0.45)]"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.4"
                >
                  <path d="M18 48 C10 38, 10 22, 20 14" strokeLinecap="round" />
                  <path d="M46 48 C54 38, 54 22, 44 14" strokeLinecap="round" />
                  <path d="M14 34 L9 31 M15 24 L11 20 M50 34 L55 31 M49 24 L53 20" strokeLinecap="round" />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center leading-none">
                  <span className="font-display text-sm font-bold text-amber-300">15+</span>
                  <span className="font-mono text-[8px] font-semibold text-amber-200">Years</span>
                </div>
              </div>
              <div>
                <p className="font-display text-sm font-bold text-white">Professional</p>
                <p className="font-display text-sm font-bold text-slate-200">Experience</p>
              </div>
            </div>

            {/* Domains */}
            <div className="flex items-center gap-3 xl:border-l xl:border-cyan-500/25 xl:pl-5">
              <div className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-cyan-400/50 bg-cyan-500/15 text-[#00F0FF] shadow-[0_0_14px_rgba(0,240,255,0.25)]">
                <Landmark className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <p className="font-display text-sm font-bold text-[#00F0FF]">Domains</p>
                <p className="text-xs leading-snug text-slate-200">
                  Banking • Aviation • Media • Hospitality • Education • Credit
                </p>
              </div>
            </div>

            {/* Key Clients */}
            <div className="flex items-center gap-3 xl:border-l xl:border-cyan-500/25 xl:pl-5">
              <div className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-cyan-400/50 bg-cyan-500/15 text-[#00F0FF] shadow-[0_0_14px_rgba(0,240,255,0.25)]">
                <Handshake className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <p className="font-display text-sm font-bold text-[#00F0FF]">Key Clients</p>
                <p className="text-xs leading-snug text-slate-200">
                  ABN AMRO (ICS) • Rabobank • KLM
                </p>
              </div>
            </div>

            {/* Glowing Pill CTA */}
            <div className="flex xl:justify-end">
              <a
                href="#contact"
                className="neon-border-flow inline-flex w-full items-center justify-center gap-2 rounded-full border border-purple-300/50 bg-gradient-to-r from-[#7C3AED] via-[#B026FF] to-[#4F46E5] px-4 py-2.5 sm:px-5 sm:py-3 font-display text-xs font-bold text-white shadow-[0_0_26px_rgba(176,38,255,0.5)] transition-transform hover:scale-[1.03] xl:w-auto text-center sm:whitespace-nowrap"
              >
                <Star className="h-4 w-4 fill-white text-white shrink-0" />
                <span>Let&apos;s Build What&apos;s Next Together</span>
              </a>
            </div>
          </div>
        </div>

        {/* 4. Motto & Glowing Horizon Line */}
        <div className="mt-7 flex flex-col items-center gap-3 text-center">
          <p className="font-mono text-xs font-semibold tracking-[0.26em] text-slate-200 sm:text-sm">
            INNOVATION &nbsp;•&nbsp; COLLABORATION &nbsp;•&nbsp; SUSTAINABLE IMPACT
          </p>
          <div className="h-[2px] w-full max-w-3xl bg-gradient-to-r from-transparent via-[#00F0FF] to-transparent shadow-[0_0_18px_rgba(0,240,255,0.75)]" />
          <div className="inline-flex flex-wrap items-center justify-center gap-2.5 font-display text-xs font-semibold tracking-wide sm:text-sm">
            <span className="text-white">Think Beyond Code</span>
            <span className="text-[#00F0FF]">•</span>
            <span className="text-cyan-300">Build Better Together</span>
            <span className="text-[#B026FF]">•</span>
            <span className="text-purple-300">Embrace Innovation</span>
          </div>
        </div>
      </div>
    </div>
  );
};
