import React, { useState } from 'react';
import {
  ArrowRight,
  Bot,
  BrainCircuit,
  Compass,
  Cpu,
  Layers,
  Maximize2,
  Network,
  ShieldCheck,
  Sparkles,
  Zap,
} from 'lucide-react';
import { PORTFOLIO_PROFILE } from '../data/portfolioData';
import type { PageId } from '../context/ThemeContext';
import { GlassPanel } from './background/GlassPanel';

interface HeroAiConsoleProps {
  onOpenLightbox: (img: { src: string; alt: string; title: string }) => void;
  onOpenInfographicCv: () => void;
  onNavigate: (page: PageId, sectionId?: string) => void;
  onAskAiTwin: (prompt: string) => void;
}

type ConsoleViewMode = 'visual' | 'neural';

interface NeuralNodeItem {
  id: string;
  title: string;
  shortLabel: string;
  stack: string;
  detail: string;
  x: number;
  y: number;
  tone: 'cyan' | 'purple' | 'emerald';
  targetPage: PageId;
  prompt: string;
}

const VISUAL_SLIDES = [
  {
    id: 'next',
    label: "What's Next",
    src: PORTFOLIO_PROFILE.bannerBuildingNext,
    alt: 'Mohit Kumar Gupta — Building Scalable Digital Experiences Infographic',
    title: "Building What's Next · Architecture Summary",
  },
  {
    id: 'beyond',
    label: 'Beyond Code',
    src: PORTFOLIO_PROFILE.bannerBeyondCode,
    alt: 'Mohit Kumar Gupta — Think Beyond Code Engineering Infographic',
    title: 'Think Beyond Code · AI & Sustainable Engineering',
  },
  {
    id: 'leadership',
    label: 'Leadership',
    src: PORTFOLIO_PROFILE.bannerLeadershipCyber,
    alt: 'Mohit Kumar Gupta — Engineering Leadership Architecture Infographic',
    title: 'Engineering Leadership & Enterprise Delivery',
  },
] as const;

const NEURAL_NODES: NeuralNodeItem[] = [
  {
    id: 'ai-sdlc',
    title: 'AI-Assisted Engineering',
    shortLabel: 'AI SDLC',
    stack: 'GitHub Copilot · Prompt Engineering · Figma-to-Playwright',
    detail:
      'Structured AI workflows accelerating scaffolding, refactoring, and automated E2E authoring across enterprise teams.',
    x: 92,
    y: 52,
    tone: 'cyan',
    targetPage: 'ai-lab',
    prompt: 'How does Mohit apply GitHub Copilot and AI-assisted workflows across the SDLC?',
  },
  {
    id: 'architecture',
    title: 'Enterprise Architecture',
    shortLabel: 'Nx & Micro-FEs',
    stack: 'Angular 21 · React · Nx Monorepos · Design Systems',
    detail:
      'Modular monorepo boundaries, reusable UI component libraries, and micro-frontend governance built for scale.',
    x: 348,
    y: 52,
    tone: 'purple',
    targetPage: 'projects',
    prompt: 'Walk me through Mohit’s Nx monorepo and micro-frontend architecture experience.',
  },
  {
    id: 'performance',
    title: 'Reactive State & 3D Web',
    shortLabel: 'Signals & 3D',
    stack: 'Signals · NgRx Signal Store · RxJS · Three.js / WebGL',
    detail:
      'Fine-grained reactivity and real-time 3D WebGL field tools engineered for high-throughput banking and aviation platforms.',
    x: 92,
    y: 168,
    tone: 'emerald',
    targetPage: 'mind-map',
    prompt: 'How has Mohit used Signals, RxJS, and Three.js WebGL in production?',
  },
  {
    id: 'quality',
    title: 'Quality, A11y & Delivery',
    shortLabel: 'WCAG & CI/CD',
    stack: 'WCAG 2.1/2.2 · Playwright · Jest · Azure DevOps',
    detail:
      'Accessible-by-default design systems paired with automated CI/CD quality gates and Center of Excellence mentorship.',
    x: 348,
    y: 168,
    tone: 'cyan',
    targetPage: 'journey',
    prompt: 'Tell me about Mohit’s accessibility leadership, CoE work, and testing strategy.',
  },
];

const CAPABILITY_MATRIX = [
  {
    id: 'ai',
    title: 'AI-Driven SDLC',
    detail: 'Copilot Workflows · Prompt Eng · E2E',
    icon: Sparkles,
    tone: 'cyan' as const,
    page: 'ai-lab' as PageId,
  },
  {
    id: 'arch',
    title: 'Frontend Architecture',
    detail: 'Angular · React · Nx · Micro-FEs',
    icon: Layers,
    tone: 'purple' as const,
    page: 'projects' as PageId,
  },
  {
    id: 'impact',
    title: 'Verified Delivery',
    detail: '+35% Velocity · +60% Perf · -75% Reg',
    icon: Zap,
    tone: 'emerald' as const,
    page: 'journey' as PageId,
  },
  {
    id: 'a11y',
    title: 'Quality & Governance',
    detail: 'WCAG 2.2 · Playwright · CoE Lead',
    icon: ShieldCheck,
    tone: 'cyan' as const,
    page: 'mind-map' as PageId,
  },
];

export const HeroAiConsole: React.FC<HeroAiConsoleProps> = ({
  onOpenLightbox,
  onOpenInfographicCv,
  onNavigate,
  onAskAiTwin,
}) => {
  const [viewMode, setViewMode] = useState<ConsoleViewMode>('visual');
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);
  const [selectedNodeId, setSelectedNodeId] = useState<string>('ai-sdlc');

  const activeSlide = VISUAL_SLIDES[activeSlideIndex] ?? VISUAL_SLIDES[0];
  const activeNode = NEURAL_NODES.find((node) => node.id === selectedNodeId) ?? NEURAL_NODES[0];

  return (
    <GlassPanel
      reticle
      className="flex h-full flex-col justify-between gap-3.5 rounded-2xl p-3.5 sm:p-4"
    >
      {/* Top Console Control Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-2.5">
        <div className="flex items-center gap-2 min-w-0">
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-[var(--accent)]/40 bg-[var(--accent-soft)] text-[var(--accent)] shadow-[0_0_12px_var(--glow-primary)]">
            <BrainCircuit className="h-4 w-4" />
          </span>
          <div className="min-w-0">
            <p className="truncate font-display text-xs font-bold text-[var(--text-primary)] sm:text-[13px]">
              AI Engineering Console
            </p>
            <p className="truncate font-mono text-[10px] text-[var(--text-muted)]">
              Architecture Visual &amp; Neural Capability Matrix
            </p>
          </div>
        </div>

        <div
          role="tablist"
          aria-label="Hero console view switcher"
          className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] p-0.5"
        >
          <button
            type="button"
            role="tab"
            aria-selected={viewMode === 'visual'}
            onClick={() => setViewMode('visual')}
            className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 font-mono text-[11px] font-medium transition-all whitespace-nowrap shrink-0 ${
              viewMode === 'visual'
                ? 'hud-pill-active font-semibold'
                : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
            }`}
          >
            <Cpu className="h-3 w-3" />
            <span>Visual Deck</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={viewMode === 'neural'}
            onClick={() => setViewMode('neural')}
            className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 font-mono text-[11px] font-medium transition-all whitespace-nowrap shrink-0 ${
              viewMode === 'neural'
                ? 'hud-pill-active font-semibold'
                : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
            }`}
          >
            <Network className="h-3 w-3" />
            <span>Neural Map</span>
          </button>
        </div>
      </div>

      {/* Main Interactive Viewport */}
      {viewMode === 'visual' ? (
        <div className="space-y-2">
          <button
            type="button"
            onClick={() =>
              onOpenLightbox({
                src: activeSlide.src,
                alt: activeSlide.alt,
                title: activeSlide.title,
              })
            }
            aria-label={`Expand ${activeSlide.title} fullscreen`}
            className="group relative block w-full cursor-zoom-in overflow-hidden rounded-xl border border-[var(--border-strong)] bg-[#050a18] text-left shadow-[0_0_24px_var(--glow-primary)]"
          >
            <img
              src={activeSlide.src}
              alt={activeSlide.alt}
              referrerPolicy="no-referrer"
              className="block h-auto w-full object-contain transition-transform duration-300 group-hover:scale-[1.015]"
            />
            <span className="absolute bottom-2 right-2 inline-flex items-center gap-1 rounded-md border border-cyan-400/45 bg-slate-950/85 px-2 py-1 font-mono text-[10px] font-semibold text-cyan-200 backdrop-blur-sm transition-colors group-hover:border-cyan-300 group-hover:text-white">
              <Maximize2 className="h-3 w-3" />
              <span>Expand</span>
            </span>
          </button>

          {/* Slide Selector Strip */}
          <div className="flex items-center justify-between gap-2">
            <div className="inline-flex flex-wrap items-center gap-1">
              {VISUAL_SLIDES.map((slide, idx) => {
                const active = idx === activeSlideIndex;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    onClick={() => setActiveSlideIndex(idx)}
                    className={`rounded-md px-2 py-1 font-mono text-[10px] font-medium transition-colors whitespace-nowrap ${
                      active
                        ? 'bg-[var(--accent-soft)] text-[var(--accent)] border border-[var(--accent)]/40 font-semibold'
                        : 'text-[var(--text-muted)] hover:bg-[var(--bg-surface-muted)] hover:text-[var(--text-primary)] border border-transparent'
                    }`}
                  >
                    {slide.label}
                  </button>
                );
              })}
            </div>
            <button
              type="button"
              onClick={onOpenInfographicCv}
              className="inline-flex items-center gap-1 font-mono text-[10px] font-semibold text-[var(--accent)] hover:underline whitespace-nowrap shrink-0"
            >
              <Sparkles className="h-3 w-3" />
              <span>Infographic Resume</span>
            </button>
          </div>
        </div>
      ) : (
        <div className="flex flex-col gap-2.5">
          {/* Interactive AI Neural Architecture SVG Topology */}
          <div className="relative overflow-hidden rounded-xl border border-[var(--border-strong)] bg-[var(--bg-canvas)]/90 p-2">
            <svg
              viewBox="0 0 440 220"
              className="h-auto w-full select-none"
              role="img"
              aria-label="Interactive AI and Frontend Architecture Neural Topology"
            >
              <defs>
                <radialGradient id="heroHubGlow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.42" />
                  <stop offset="70%" stopColor="var(--accent-secondary)" stopOpacity="0.16" />
                  <stop offset="100%" stopColor="transparent" stopOpacity="0" />
                </radialGradient>
                <linearGradient id="heroSynapseGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.85" />
                  <stop offset="100%" stopColor="var(--accent-secondary)" stopOpacity="0.85" />
                </linearGradient>
              </defs>

              {/* Subtle orbital radar rings */}
              <circle
                cx="220"
                cy="110"
                r="88"
                fill="none"
                stroke="var(--border-subtle)"
                strokeDasharray="3 5"
                strokeWidth="1"
              />
              <circle
                cx="220"
                cy="110"
                r="54"
                fill="url(#heroHubGlow)"
                stroke="var(--accent)"
                strokeOpacity="0.35"
                strokeWidth="1"
              />

              {/* Synapse connections from central core to 4 capability hubs */}
              {NEURAL_NODES.map((node) => {
                const isSelected = node.id === activeNode.id;
                return (
                  <g key={`link-${node.id}`}>
                    <line
                      x1="220"
                      y1="110"
                      x2={node.x}
                      y2={node.y}
                      stroke={isSelected ? 'url(#heroSynapseGrad)' : 'var(--circuit-stroke)'}
                      strokeWidth={isSelected ? 2.4 : 1.3}
                      className={isSelected ? 'synapse-flow-line' : ''}
                    />
                  </g>
                );
              })}

              {/* Central Architectural Hub */}
              <g>
                <circle
                  cx="220"
                  cy="110"
                  r="31"
                  fill="var(--bg-surface-solid)"
                  stroke="var(--accent)"
                  strokeWidth="2"
                />
                <text
                  x="220"
                  y="106"
                  textAnchor="middle"
                  fill="var(--text-primary)"
                  fontSize="10.5"
                  fontWeight="700"
                  fontFamily="var(--font-display)"
                >
                  AI + FE
                </text>
                <text
                  x="220"
                  y="120"
                  textAnchor="middle"
                  fill="var(--accent)"
                  fontSize="8.5"
                  fontWeight="600"
                  fontFamily="var(--font-mono)"
                >
                  15+ YRS
                </text>
              </g>

              {/* Clickable Domain Nodes */}
              {NEURAL_NODES.map((node) => {
                const isSelected = node.id === activeNode.id;
                const strokeColor =
                  node.tone === 'purple'
                    ? 'var(--accent-secondary)'
                    : node.tone === 'emerald'
                      ? 'var(--metric-accent)'
                      : 'var(--accent)';
                return (
                  <g
                    key={node.id}
                    role="button"
                    tabIndex={0}
                    aria-label={`Inspect ${node.title}`}
                    onClick={() => setSelectedNodeId(node.id)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setSelectedNodeId(node.id);
                      }
                    }}
                    className="cursor-pointer outline-none"
                  >
                    <rect
                      x={node.x - 66}
                      y={node.y - 22}
                      width="132"
                      height="44"
                      rx="10"
                      fill="var(--bg-surface-solid)"
                      fillOpacity={isSelected ? '0.96' : '0.84'}
                      stroke={strokeColor}
                      strokeWidth={isSelected ? '2' : '1'}
                    />
                    <text
                      x={node.x}
                      y={node.y - 3}
                      textAnchor="middle"
                      fill="var(--text-primary)"
                      fontSize="10"
                      fontWeight="700"
                      fontFamily="var(--font-display)"
                    >
                      {node.shortLabel}
                    </text>
                    <text
                      x={node.x}
                      y={node.y + 11}
                      textAnchor="middle"
                      fill={strokeColor}
                      fontSize="8"
                      fontFamily="var(--font-mono)"
                    >
                      {isSelected ? 'Selected' : 'Inspect node'}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Active Neural Node Readout */}
          <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] p-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="font-display text-xs font-bold text-[var(--text-primary)]">
                {activeNode.title}
              </p>
              <button
                type="button"
                onClick={() => onNavigate(activeNode.targetPage)}
                className="inline-flex items-center gap-1 font-mono text-[10px] font-semibold text-[var(--accent)] hover:underline whitespace-nowrap"
              >
                <span>Explore Section</span>
                <ArrowRight className="h-3 w-3" />
              </button>
            </div>
            <p className="mt-1 font-mono text-[10px] font-medium text-[var(--accent-secondary)]">
              {activeNode.stack}
            </p>
            <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
              {activeNode.detail}
            </p>
          </div>
        </div>
      )}

      {/* Futuristic 2x2 Capability Telemetry Matrix (fills vertical Hero balance cleanly) */}
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
        {CAPABILITY_MATRIX.map((item) => {
          const Icon = item.icon;
          const iconTone =
            item.tone === 'purple'
              ? 'text-[var(--accent-secondary)] bg-[var(--accent-secondary-soft)] border-[var(--accent-secondary)]/30'
              : item.tone === 'emerald'
                ? 'text-[var(--metric-accent)] bg-[var(--metric-soft)] border-[var(--metric-accent)]/30'
                : 'text-[var(--accent)] bg-[var(--accent-soft)] border-[var(--accent)]/30';

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate(item.page)}
              className="group flex items-start gap-2.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)]/85 p-2.5 text-left transition-all hover:-translate-y-0.5 hover:border-[var(--accent)] hover:bg-[var(--bg-surface)]"
            >
              <span
                className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border ${iconTone}`}
              >
                <Icon className="h-3.5 w-3.5" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="flex items-center justify-between gap-1">
                  <span className="truncate font-display text-xs font-bold text-[var(--text-primary)] group-hover:text-[var(--accent)]">
                    {item.title}
                  </span>
                  <ArrowRight className="h-3 w-3 shrink-0 text-[var(--text-muted)] transition-transform group-hover:translate-x-0.5 group-hover:text-[var(--accent)]" />
                </span>
                <span className="mt-0.5 block truncate font-mono text-[10px] tabular-nums text-[var(--text-muted)]">
                  {item.detail}
                </span>
              </span>
            </button>
          );
        })}
      </div>

      {/* Bottom Interactive Console Actions */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-subtle)] pt-2.5">
        <button
          type="button"
          onClick={() =>
            onAskAiTwin(
              viewMode === 'neural'
                ? activeNode.prompt
                : 'Summarize Mohit Kumar Gupta’s frontend architecture and AI-assisted engineering strengths.'
            )
          }
          className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--accent)]/40 bg-[var(--accent-soft)] px-2.5 py-1.5 font-mono text-[11px] font-semibold text-[var(--accent)] transition-colors hover:border-[var(--accent)] hover:bg-[var(--accent)]/20 whitespace-nowrap"
        >
          <Bot className="h-3.5 w-3.5" />
          <span>Ask AI Twin</span>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('mind-map')}
          className="inline-flex items-center gap-1 font-mono text-[11px] font-semibold text-[var(--accent-secondary)] hover:underline whitespace-nowrap"
        >
          <Compass className="h-3.5 w-3.5" />
          <span>Open Interactive Graph</span>
          <ArrowRight className="h-3 w-3" />
        </button>
      </div>
    </GlassPanel>
  );
};
