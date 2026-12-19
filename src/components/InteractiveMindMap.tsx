import React, { useMemo, useState } from 'react';
import {
  ArrowUpRight,
  Bot,
  Compass,
  Cpu,
  Layers,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import {
  BENTO_DOMAIN_BARS,
  BENTO_OUTCOME_KPI,
  MIND_MAP_EDGES,
  MIND_MAP_NODES,
  type MindMapDomain,
  type MindMapNode,
} from '../data/portfolioData';
import { useThemeRoute, type PageId } from '../context/ThemeContext';

interface InteractiveMindMapProps {
  onAskAiTwin: (prompt: string) => void;
}

const DOMAIN_FILTERS: { id: MindMapDomain; label: string }[] = [
  { id: 'all', label: 'All Domains' },
  { id: 'architecture', label: 'Architecture & Nx' },
  { id: 'domains', label: 'Banking & Aviation' },
  { id: 'ai-qa', label: 'AI & Automation' },
  { id: 'leadership', label: 'Lead & Quality' },
];

const PAGE_LABELS: Record<PageId, string> = {
  overview: 'Overview',
  'mind-map': 'Tech Matrix',
  projects: 'Projects',
  journey: 'Journey',
  'ai-lab': 'AI Lab',
};

function getDomainStroke(
  domain: Exclude<MindMapDomain, 'all'> | 'hub',
  theme: 'light' | 'dark' | 'cyber'
): string {
  if (theme === 'cyber') {
    if (domain === 'architecture') return '#00E5FF';
    if (domain === 'domains') return '#EC37FF';
    if (domain === 'ai-qa') return '#10B981';
    if (domain === 'leadership') return '#8B5CF6';
    return '#00E5FF';
  }
  if (theme === 'dark') {
    if (domain === 'architecture') return '#00CFFF';
    if (domain === 'domains') return '#818CF8';
    if (domain === 'ai-qa') return '#34D399';
    if (domain === 'leadership') return '#38BDF8';
    return '#00CFFF';
  }
  if (domain === 'architecture') return '#0891B2';
  if (domain === 'domains') return '#6366F1';
  if (domain === 'ai-qa') return '#059669';
  if (domain === 'leadership') return '#2563EB';
  return '#0891B2';
}

export const InteractiveMindMap: React.FC<InteractiveMindMapProps> = ({ onAskAiTwin }) => {
  const { theme, navigate } = useThemeRoute();
  const [domainFilter, setDomainFilter] = useState<MindMapDomain>('all');
  const [selectedNodeId, setSelectedNodeId] = useState<string>('hub');
  const [hoveredNodeId, setHoveredNodeId] = useState<string | null>(null);

  const isCyber = theme === 'cyber';
  const isLight = theme === 'light';

  const nodeMap = useMemo(() => {
    const map = new Map<string, MindMapNode>();
    for (const node of MIND_MAP_NODES) {
      map.set(node.id, node);
    }
    return map;
  }, []);

  const activeNode: MindMapNode = nodeMap.get(selectedNodeId) ?? MIND_MAP_NODES[0];
  const focusId = hoveredNodeId ?? selectedNodeId;

  const isEdgeHighlighted = (from: string, to: string, domain: Exclude<MindMapDomain, 'all'>) => {
    if (domainFilter !== 'all' && domain !== domainFilter) return false;
    if (focusId === 'hub') return domainFilter === 'all' || domain === domainFilter;
    return from === focusId || to === focusId;
  };

  const isNodeDimmed = (node: MindMapNode) => {
    if (node.kind === 'hub') return false;
    if (domainFilter !== 'all' && node.domain !== domainFilter) return true;
    return false;
  };

  const handleFilterChange = (next: MindMapDomain) => {
    setDomainFilter(next);
    if (next === 'all') {
      setSelectedNodeId('hub');
      return;
    }
    const branch = MIND_MAP_NODES.find((n) => n.kind === 'branch' && n.domain === next);
    if (branch) setSelectedNodeId(branch.id);
  };

  const visibleNodes = useMemo(
    () =>
      MIND_MAP_NODES.filter(
        (n) => domainFilter === 'all' || n.kind === 'hub' || n.domain === domainFilter
      ),
    [domainFilter]
  );

  const barGradients = [
    'from-sky-500 via-blue-600 to-violet-600',
    'from-violet-500 to-fuchsia-500',
    'from-emerald-500 to-teal-500',
    'from-cyan-500 to-sky-600',
    'from-amber-500 to-orange-500',
  ];

  return (
    <div className="space-y-8">
      {/* 1. Interactive SVG Mind Map & Inspector Grid */}
      <div className="theme-card cyber-glow-card hud-reticle rounded-2xl p-4 sm:p-6 lg:p-7">
        <div className="flex flex-col gap-4 border-b border-[var(--border-subtle)] pb-5 xl:flex-row xl:items-center xl:justify-between">
          <div className="flex items-start gap-3 shrink-0">
            <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--border-strong)] bg-[var(--accent-soft)] text-[var(--accent)]">
              <Cpu className="h-5 w-5" />
            </div>
            <div>
              <p className="font-mono text-xs font-semibold text-[var(--accent)]">
                Interactive Career &amp; Architecture Graph
              </p>
              <h2 className="mt-0.5 text-xl font-bold text-[var(--text-primary)] sm:text-2xl">
                Explore 15+ Years in One Visual Map
              </h2>
            </div>
          </div>

          <div className="flex items-center gap-2 min-w-0 max-w-full">
            <div
              role="tablist"
              aria-label="Filter mind map domains"
              className="flex flex-nowrap items-center gap-1 overflow-x-auto rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] p-1 max-w-full"
            >
              {DOMAIN_FILTERS.map((item) => {
                const active = domainFilter === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => handleFilterChange(item.id)}
                    className={`rounded-lg px-2.5 py-1.5 font-mono text-[11px] font-medium transition-all whitespace-nowrap shrink-0 sm:px-3 sm:text-xs ${
                      active
                        ? 'hud-pill-active font-semibold'
                        : 'text-[var(--text-secondary)] hover:bg-[var(--bg-surface)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>

            {(domainFilter !== 'all' || selectedNodeId !== 'hub') && (
              <button
                type="button"
                onClick={() => {
                  setDomainFilter('all');
                  setSelectedNodeId('hub');
                }}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1.5 font-mono text-xs font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--text-primary)] whitespace-nowrap"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Reset</span>
              </button>
            )}
          </div>
        </div>

        {/* Main Split: SVG Canvas + Node Inspector */}
        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] p-3 sm:p-4">
            <div className="overflow-x-auto">
              <svg
                viewBox="0 0 980 560"
                role="img"
                aria-label="Interactive career and engineering architecture mind map for Mohit Kumar Gupta"
                className="h-auto w-full min-w-[620px] select-none"
              >
                <defs>
                  <pattern
                    id="mindmap-dot-grid"
                    width="28"
                    height="28"
                    patternUnits="userSpaceOnUse"
                  >
                    <circle
                      cx="2"
                      cy="2"
                      r="1"
                      fill={isLight ? 'rgba(2,132,199,0.14)' : 'rgba(56,189,248,0.16)'}
                    />
                  </pattern>
                  <radialGradient id="mindmap-center-aura" cx="50%" cy="50%" r="50%">
                    <stop
                      offset="0%"
                      stopColor={isLight ? 'rgba(0,149,217,0.18)' : 'rgba(0,240,255,0.22)'}
                    />
                    <stop
                      offset="60%"
                      stopColor={
                        isLight
                          ? 'rgba(109,40,217,0.10)'
                          : isCyber
                            ? 'rgba(236,55,255,0.16)'
                            : 'rgba(129,140,248,0.14)'
                      }
                    />
                    <stop offset="100%" stopColor="transparent" />
                  </radialGradient>
                  <filter id="mindmap-neon-glow" x="-25%" y="-25%" width="150%" height="150%">
                    <feGaussianBlur stdDeviation="3.2" result="blur" />
                    <feMerge>
                      <feMergeNode in="blur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                </defs>

                <rect width="980" height="560" rx="14" fill="url(#mindmap-dot-grid)" />
                <circle cx="490" cy="280" r="260" fill="url(#mindmap-center-aura)" />
                {/* Concentric HUD Tactical Radar Rings */}
                <circle
                  cx="490"
                  cy="280"
                  r="128"
                  fill="none"
                  stroke={isLight ? 'rgba(0,149,217,0.18)' : 'rgba(0,229,255,0.2)'}
                  strokeWidth="1"
                />
                <circle
                  cx="490"
                  cy="280"
                  r="195"
                  fill="none"
                  stroke={
                    isLight
                      ? 'rgba(109,40,217,0.22)'
                      : isCyber
                        ? 'rgba(236,55,255,0.26)'
                        : 'rgba(0,207,255,0.24)'
                  }
                  strokeDasharray="4 8"
                />
                <circle
                  cx="490"
                  cy="280"
                  r="262"
                  fill="none"
                  stroke={isLight ? 'rgba(0,149,217,0.14)' : 'rgba(129,140,248,0.18)'}
                  strokeDasharray="2 10"
                />
                <line
                  x1="40"
                  y1="280"
                  x2="940"
                  y2="280"
                  stroke={isLight ? 'rgba(0,149,217,0.1)' : 'rgba(0,229,255,0.1)'}
                />
                <line
                  x1="490"
                  y1="28"
                  x2="490"
                  y2="532"
                  stroke={isLight ? 'rgba(0,149,217,0.1)' : 'rgba(0,229,255,0.1)'}
                />

                {/* Curved Connector Edges */}
                {MIND_MAP_EDGES.map((edge) => {
                  const source = nodeMap.get(edge.from);
                  const target = nodeMap.get(edge.to);
                  if (!source || !target) return null;

                  const highlighted = isEdgeHighlighted(edge.from, edge.to, edge.domain);
                  const strokeColor = getDomainStroke(edge.domain, theme);
                  const midX = (source.x + target.x) / 2;
                  const pathD = `M ${source.x} ${source.y} C ${midX} ${source.y}, ${midX} ${target.y}, ${target.x} ${target.y}`;

                  return (
                    <path
                      key={`${edge.from}-${edge.to}`}
                      d={pathD}
                      fill="none"
                      stroke={strokeColor}
                      strokeWidth={highlighted ? 2.6 : 1.3}
                      strokeOpacity={highlighted ? 0.94 : 0.24}
                      filter={highlighted ? 'url(#mindmap-neon-glow)' : undefined}
                      className={highlighted ? 'synapse-flow-line transition-all duration-200' : 'transition-all duration-200'}
                    />
                  );
                })}

                {/* Interactive Clickable Nodes */}
                {MIND_MAP_NODES.map((node) => {
                  const isSelected = activeNode.id === node.id;
                  const isHovered = hoveredNodeId === node.id;
                  const dimmed = isNodeDimmed(node);
                  const stroke = getDomainStroke(node.domain, theme);

                  const width = node.kind === 'hub' ? 202 : node.kind === 'branch' ? 168 : 152;
                  const height = node.kind === 'hub' ? 68 : node.kind === 'branch' ? 54 : 46;
                  const rx = node.kind === 'hub' ? 16 : 12;

                  const fill = isSelected
                    ? stroke
                    : isLight
                      ? '#FFFFFF'
                      : isCyber
                        ? '#090F20'
                        : '#10233D';

                  const titleColor = isSelected
                    ? isLight || !isCyber
                      ? '#FFFFFF'
                      : '#030712'
                    : isLight
                      ? '#0F172A'
                      : '#F8FAFC';

                  const subColor = isSelected
                    ? isLight || !isCyber
                      ? 'rgba(255,255,255,0.9)'
                      : 'rgba(5,5,10,0.85)'
                    : isLight
                      ? '#526482'
                      : '#94a3b8';

                  return (
                    <g
                      key={node.id}
                      transform={`translate(${node.x - width / 2}, ${node.y - height / 2})`}
                      opacity={dimmed ? 0.25 : 1}
                      role="button"
                      tabIndex={0}
                      aria-label={`${node.label}: ${node.shortDesc}`}
                      aria-pressed={isSelected}
                      onClick={() => setSelectedNodeId(node.id)}
                      onMouseEnter={() => setHoveredNodeId(node.id)}
                      onMouseLeave={() => setHoveredNodeId(null)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setSelectedNodeId(node.id);
                        }
                      }}
                      className="cursor-pointer transition-opacity duration-200 focus:outline-none"
                    >
                      {(isSelected || isHovered) && (
                        <rect
                          x={-4}
                          y={-4}
                          width={width + 8}
                          height={height + 8}
                          rx={rx + 3}
                          fill="none"
                          stroke={stroke}
                          strokeOpacity={0.5}
                          strokeWidth={2}
                        />
                      )}
                      <rect
                        width={width}
                        height={height}
                        rx={rx}
                        fill={fill}
                        stroke={stroke}
                        strokeWidth={isSelected || node.kind === 'hub' ? 2 : 1.4}
                      />
                      <text
                        x={width / 2}
                        y={node.kind === 'hub' ? 28 : node.kind === 'branch' ? 23 : 20}
                        textAnchor="middle"
                        fill={titleColor}
                        fontSize={node.kind === 'hub' ? 14 : node.kind === 'branch' ? 12.5 : 11.5}
                        fontWeight="700"
                        fontFamily="Space Grotesk, Manrope, Inter, sans-serif"
                      >
                        {node.label}
                      </text>
                      <text
                        x={width / 2}
                        y={node.kind === 'hub' ? 47 : node.kind === 'branch' ? 40 : 35}
                        textAnchor="middle"
                        fill={subColor}
                        fontSize={node.kind === 'hub' ? 11 : 10}
                        fontFamily="JetBrains Mono, monospace"
                      >
                        {node.shortDesc}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            {/* Quick-Tap Node Selector Strip */}
            <div className="mt-3 flex flex-wrap items-center gap-1.5 border-t border-[var(--border-subtle)] pt-3">
              <span className="mr-1 font-mono text-[11px] text-[var(--text-muted)]">
                Quick Select:
              </span>
              {visibleNodes.map((n) => {
                const selected = activeNode.id === n.id;
                return (
                  <button
                    key={n.id}
                    type="button"
                    onClick={() => setSelectedNodeId(n.id)}
                    className={`rounded-md border px-2 py-1 font-mono text-[11px] transition-all whitespace-nowrap ${
                      selected
                        ? 'hud-pill-active border-transparent font-semibold'
                        : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--accent)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    {n.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Panel: Selected Node Detail Inspector */}
          <div className="lg:col-span-5 holo-sheen hud-reticle cyber-glow-card flex flex-col justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 sm:p-6">
            <div>
              <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-[var(--text-muted)]">
                <span className="font-semibold text-[var(--accent)]">{activeNode.timeframe}</span>
                <span aria-hidden="true">·</span>
                <span>{activeNode.shortDesc}</span>
              </div>

              <h3 className="mt-2 font-display text-2xl font-bold text-[var(--text-primary)]">
                {activeNode.label}
              </h3>

              <div className="mt-4 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] p-4">
                <p className="font-mono text-[11px] text-[var(--text-muted)]">Verified Outcome</p>
                <p className="mt-1 font-display text-lg font-bold text-[var(--metric-accent)] tabular-nums">
                  {activeNode.metric}
                </p>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)]">
                {activeNode.summary}
              </p>

              <div className="mt-5 border-t border-[var(--border-subtle)] pt-4">
                <p className="font-mono text-[11px] text-[var(--text-muted)]">
                  Core Technologies &amp; Focus
                </p>
                <p className="mt-1.5 font-mono text-xs font-medium text-[var(--text-primary)]">
                  {activeNode.stack.join('  ·  ')}
                </p>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-2.5 border-t border-[var(--border-subtle)] pt-4">
              {activeNode.linkedPage !== 'mind-map' && (
                <button
                  type="button"
                  onClick={() => navigate(activeNode.linkedPage)}
                  className="hud-btn-primary inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg px-4 py-2.5 font-mono text-xs font-semibold whitespace-nowrap"
                >
                  <Compass className="h-3.5 w-3.5" />
                  <span>Open {PAGE_LABELS[activeNode.linkedPage]}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              )}

              <button
                type="button"
                onClick={() => onAskAiTwin(activeNode.aiPrompt)}
                className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface-muted)] px-4 py-2.5 font-mono text-xs font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent)] whitespace-nowrap"
              >
                <Bot className="h-3.5 w-3.5 text-[var(--accent)]" />
                <span>Ask AI Twin</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* 2. Bento Infographics Row */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="theme-card cyber-glow-card hud-reticle rounded-2xl p-5 sm:p-6 lg:col-span-6">
          <div className="flex items-center justify-between gap-2">
            <div>
              <p className="font-mono text-xs font-semibold text-[var(--accent)]">
                Domain Footprint Infographic
              </p>
              <h3 className="mt-1 text-lg font-bold text-[var(--text-primary)]">
                Experience Distribution Across Sectors
              </h3>
            </div>
            <div className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--accent-soft)] text-[var(--accent)] shrink-0">
              <Layers className="h-4 w-4" />
            </div>
          </div>

          <div className="mt-5 space-y-4">
            {BENTO_DOMAIN_BARS.map((item, idx) => (
              <div key={item.label}>
                <div className="flex items-baseline justify-between gap-2 text-xs">
                  <span className="font-semibold text-[var(--text-primary)]">{item.label}</span>
                  <span className="font-mono font-bold text-[var(--accent)] tabular-nums shrink-0">
                    {item.years}
                  </span>
                </div>
                <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-[var(--bg-surface-muted)]">
                  <div
                    className={`h-full rounded-full bg-gradient-to-r ${barGradients[idx % barGradients.length]} transition-all duration-300`}
                    style={{ width: `${item.percent}%` }}
                  />
                </div>
                <p className="mt-1 font-mono text-[11px] text-[var(--text-muted)]">{item.note}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="theme-card cyber-glow-card hud-reticle rounded-2xl p-5 sm:p-6 lg:col-span-6">
          <div className="flex items-center justify-between gap-2">
            <div>
              <p className="font-mono text-xs font-semibold text-[var(--metric-accent)]">
                Verified Impact Scorecard
              </p>
              <h3 className="mt-1 text-lg font-bold text-[var(--text-primary)]">
                Measurable Engineering &amp; Delivery Gains
              </h3>
            </div>
            <div className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--metric-soft)] text-[var(--metric-accent)] shrink-0">
              <Sparkles className="h-4 w-4" />
            </div>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {BENTO_OUTCOME_KPI.map((kpi) => (
              <button
                key={kpi.label}
                type="button"
                onClick={() => navigate(kpi.page)}
                className="holo-sheen cyber-glow-card hud-reticle group flex flex-col justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] p-4 text-left transition-all hover:-translate-y-0.5 hover:border-[var(--accent)]"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-display text-2xl font-bold text-[var(--metric-accent)] tabular-nums">
                    {kpi.value}
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-[var(--text-muted)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--accent)]" />
                </div>
                <p className="mt-1.5 text-xs font-bold text-[var(--text-primary)]">{kpi.label}</p>
                <p className="mt-0.5 text-[11px] leading-snug text-[var(--text-muted)]">
                  {kpi.context}
                </p>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
