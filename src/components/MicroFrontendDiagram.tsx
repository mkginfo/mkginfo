import React, { useState } from 'react';
import {
  ArrowRight,
  Bot,
  Boxes,
  GitBranch,
  Layers,
  Lock,
  Network,
  Pause,
  Play,
  ShieldCheck,
  Zap,
} from 'lucide-react';

interface MfeNode {
  id: string;
  label: string;
  layer: 'Host Shell' | 'Domain Remote' | 'Shared Core' | 'Platform Gateway';
  runtime: string;
  boundaryTag: string;
  summary: string;
  responsibilities: string[];
  deployMode: string;
  connections: string[];
  tone: 'cyan' | 'purple' | 'emerald';
}

const MFE_NODES: MfeNode[] = [
  {
    id: 'host-shell',
    label: 'App Shell Host',
    layer: 'Host Shell',
    runtime: 'Angular 21 · Signals Router',
    boundaryTag: 'scope:shell',
    summary:
      'Lightweight orchestrator loading federated domain remotes on demand, owning SSO auth context, navigation chrome, and global WCAG skip-links.',
    responsibilities: [
      'Dynamic Module Federation manifest loading',
      'Shared SSO session & route guard enforcement',
      'Theme tokens, localisation & A11y focus management',
    ],
    deployMode: 'Independent release pipeline · <120 kB initial chunk',
    connections: ['mfe-onboarding', 'mfe-portfolio', 'mfe-field-3d', 'shared-ds', 'signal-bus'],
    tone: 'cyan',
  },
  {
    id: 'mfe-onboarding',
    label: 'Onboarding MFE',
    layer: 'Domain Remote',
    runtime: 'Angular · Reactive Forms',
    boundaryTag: 'scope:onboarding',
    summary:
      'Commercial onboarding remote handling signatory verification, reusable KVK company lookup, and WCAG 2.2 AA accessible multi-step workflows.',
    responsibilities: [
      'Reusable KVK lookup widget across journeys',
      'Server-backed draft persistence & validation',
      'Playwright + Cucumber BDD regression gate',
    ],
    deployMode: 'Autonomous squad CI · Canary feature flags',
    connections: ['host-shell', 'shared-ds', 'signal-bus', 'api-bff'],
    tone: 'purple',
  },
  {
    id: 'mfe-portfolio',
    label: 'Analytics & Accounts MFE',
    layer: 'Domain Remote',
    runtime: 'Angular / React Interop',
    boundaryTag: 'scope:accounts',
    summary:
      'High-frequency financial views modernized from legacy monoliths to modular micro-frontends with lazy routes and fine-grained Signal state.',
    responsibilities: [
      '20+ modernized flows (+60% runtime lift)',
      'A/B testing & feature-flag telemetry hooks',
      'Zero PII leakage via analytics allowlist',
    ],
    deployMode: 'Nx affected builds · Zero-downtime rollout',
    connections: ['host-shell', 'shared-ds', 'signal-bus', 'api-bff'],
    tone: 'cyan',
  },
  {
    id: 'mfe-field-3d',
    label: '3D Spatial Field MFE',
    layer: 'Domain Remote',
    runtime: 'Three.js · WebGL · Ionic',
    boundaryTag: 'scope:spatial',
    summary:
      'Tablet-ready aviation maintenance remote pairing interactive 3D structural aircraft models with real-time WebSocket telemetry and encrypted offline export.',
    responsibilities: [
      'Procedural Three.js WebGL scene optimization',
      'Live WebSocket state sync & reconnect queues',
      'Offline-resilient inspection bundle exports',
    ],
    deployMode: 'Isolated GPU bundle · Lazy loaded only on route',
    connections: ['host-shell', 'shared-ds', 'api-bff'],
    tone: 'emerald',
  },
  {
    id: 'shared-ds',
    label: 'Shared Design System',
    layer: 'Shared Core',
    runtime: 'Nx UI Library · Tokens',
    boundaryTag: 'type:ui',
    summary:
      'Versioned accessible component library consumed uniformly across all remotes, guaranteeing keyboard navigation, ARIA semantics, and multi-theme parity.',
    responsibilities: [
      'WCAG 2.1/2.2 AA tested UI primitives',
      'Three-theme CSS custom property tokens',
      'Enforced ESLint / Nx module boundary tags',
    ],
    deployMode: 'Published internal package · Visual diff checked',
    connections: ['host-shell', 'mfe-onboarding', 'mfe-portfolio', 'mfe-field-3d'],
    tone: 'purple',
  },
  {
    id: 'signal-bus',
    label: 'Signal Store Contract Bus',
    layer: 'Shared Core',
    runtime: 'NgRx Signal Store · RxJS',
    boundaryTag: 'type:contract',
    summary:
      'Typed cross-remote event and auth state contract preventing tight coupling between domain squads while enabling instant UI reactivity.',
    responsibilities: [
      'Strict TypeScript DTO & event contracts',
      'Decoupled toast, locale & session signals',
      'No circular imports across feature scopes',
    ],
    deployMode: 'Semantic-versioned contract library',
    connections: ['host-shell', 'mfe-onboarding', 'mfe-portfolio'],
    tone: 'emerald',
  },
  {
    id: 'api-bff',
    label: 'API Gateway & BFF',
    layer: 'Platform Gateway',
    runtime: 'REST · WebSockets · Node.js',
    boundaryTag: 'layer:gateway',
    summary:
      'Backend-for-Frontend aggregation layer terminating SSO tokens, normalizing microservice payloads, and keeping sensitive credentials strictly server-side.',
    responsibilities: [
      'Token validation & rate-limited proxying',
      'Unified REST + WebSocket telemetry streams',
      'Schema validation before reaching UI state',
    ],
    deployMode: 'Containerized Azure Pipelines deployment',
    connections: ['mfe-onboarding', 'mfe-portfolio', 'mfe-field-3d'],
    tone: 'cyan',
  },
];

interface MicroFrontendDiagramProps {
  onAskAiTwin: (prompt: string) => void;
}

type ScenarioMode = 'normal' | 'isolate-onboarding' | 'nx-affected';
type PacketFlowMode = 'auth' | 'signals' | 'telemetry';

export const MicroFrontendDiagram: React.FC<MicroFrontendDiagramProps> = ({ onAskAiTwin }) => {
  const [selectedId, setSelectedId] = useState<string>('host-shell');
  const [scenario, setScenario] = useState<ScenarioMode>('normal');
  const [packetFlow, setPacketFlow] = useState<PacketFlowMode>('auth');
  const [packetsRunning, setPacketsRunning] = useState<boolean>(true);

  const activeNode = MFE_NODES.find((n) => n.id === selectedId) ?? MFE_NODES[0];

  const isNodeHighlighted = (nodeId: string) => {
    if (scenario === 'isolate-onboarding') {
      return nodeId === 'mfe-onboarding';
    }
    if (scenario === 'nx-affected') {
      return nodeId === 'shared-ds' || nodeId === 'host-shell' || nodeId === 'mfe-onboarding' || nodeId === 'mfe-portfolio' || nodeId === 'mfe-field-3d';
    }
    return nodeId === activeNode.id || activeNode.connections.includes(nodeId);
  };

  const getToneBorder = (tone: MfeNode['tone'], selected: boolean) => {
    if (tone === 'purple') {
      return selected
        ? 'border-[var(--accent-secondary)] bg-[var(--accent-secondary-soft)] shadow-[0_0_20px_var(--glow-secondary)]'
        : 'border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] hover:border-[var(--accent-secondary)]';
    }
    if (tone === 'emerald') {
      return selected
        ? 'border-[var(--metric-accent)] bg-[var(--metric-soft)] shadow-[0_0_20px_var(--glow-primary)]'
        : 'border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] hover:border-[var(--metric-accent)]';
    }
    return selected
      ? 'border-[var(--accent)] bg-[var(--accent-soft)] shadow-[0_0_20px_var(--glow-primary)]'
      : 'border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] hover:border-[var(--accent)]';
  };

  const scenarioNote =
    scenario === 'isolate-onboarding'
      ? 'Fault Isolation Simulation: Only Onboarding MFE is affected; Host Shell, Accounts, and 3D Spatial remotes remain live and responsive.'
      : scenario === 'nx-affected'
        ? 'Nx Affected CI Simulation: Updating Shared Design System automatically triggers cached builds & Playwright checks only for dependent remotes.'
        : 'Click any architecture layer below to inspect module boundaries, deployment independence, and runtime contracts.';

  return (
    <section
      aria-label="Interactive Micro-Frontend and Nx Federation Architecture Diagram"
      className="theme-card cyber-glow-card hud-reticle rounded-3xl p-5 sm:p-8"
    >
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <p className="inline-flex items-center gap-2 font-mono text-xs font-semibold text-[var(--accent)]">
            <Boxes className="h-3.5 w-3.5" />
            <span>Interactive Micro-Frontend Architecture</span>
          </p>
          <h2 className="mt-1 text-xl font-bold text-[var(--text-primary)] sm:text-2xl">
            Nx Monorepo &amp; Module Federation Topology
          </h2>
          <p className="mt-1 max-w-2xl text-xs text-[var(--text-secondary)] sm:text-sm">
            Explore how domain squads deploy independently behind strict Nx boundaries, shared
            WCAG 2.2 design systems, and typed Signal contracts.
          </p>
        </div>

        <div
          role="group"
          aria-label="Architecture simulation modes"
          className="inline-flex flex-wrap gap-1 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] p-1 self-start font-mono text-[11px]"
        >
          {(
            [
              { id: 'normal', label: 'Topology View' },
              { id: 'isolate-onboarding', label: 'Fault Isolation' },
              { id: 'nx-affected', label: 'Nx Affected CI' },
            ] as const
          ).map((mode) => (
            <button
              key={mode.id}
              type="button"
              onClick={() => {
                setScenario(mode.id);
                if (mode.id === 'isolate-onboarding') setSelectedId('mfe-onboarding');
                if (mode.id === 'nx-affected') setSelectedId('shared-ds');
              }}
              aria-pressed={scenario === mode.id}
              className={`rounded-lg px-3 py-1.5 transition-all whitespace-nowrap ${
                scenario === mode.id
                  ? 'hud-pill-active font-semibold'
                  : 'text-[var(--text-secondary)] hover:bg-[var(--bg-surface)] hover:text-[var(--text-primary)]'
              }`}
            >
              {mode.label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-4 flex flex-col gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="font-mono text-xs text-[var(--text-secondary)]">{scenarioNote}</p>
        <div className="flex flex-wrap items-center gap-1.5 font-mono text-[10px] shrink-0">
          {(
            [
              { id: 'auth', label: 'SSO Auth Packet' },
              { id: 'signals', label: 'Signal Sync' },
              { id: 'telemetry', label: '3D Telemetry' },
            ] as const
          ).map((flow) => (
            <button
              key={flow.id}
              type="button"
              onClick={() => setPacketFlow(flow.id)}
              aria-pressed={packetFlow === flow.id}
              className={`rounded-md border px-2 py-1 transition-colors whitespace-nowrap ${
                packetFlow === flow.id
                  ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)] font-semibold'
                  : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-muted)] hover:text-[var(--text-primary)]'
              }`}
            >
              {flow.label}
            </button>
          ))}
          <button
            type="button"
            onClick={() => setPacketsRunning((prev) => !prev)}
            aria-label={packetsRunning ? 'Pause packet flow animation' : 'Play packet flow animation'}
            className="inline-flex items-center gap-1 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2 py-1 text-[var(--text-primary)] hover:border-[var(--accent)]"
          >
            {packetsRunning ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3" />}
            <span>{packetsRunning ? 'Pause' : 'Play'}</span>
          </button>
        </div>
      </div>

      {/* Main Split: Interactive Layer Topology + Node Inspector */}
      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
        {/* Left: 4-Layer Architectural Blueprint */}
        <div className="flex flex-col gap-2.5 lg:col-span-7">
          {/* Layer 1: Host Shell */}
          <div className="space-y-1.5">
            <p className="font-mono text-[10px] font-semibold text-[var(--text-muted)]">
              Layer 01 · Orchestration Host
            </p>
            {MFE_NODES.filter((n) => n.layer === 'Host Shell').map((node) => {
              const selected = node.id === activeNode.id;
              const lit = isNodeHighlighted(node.id);
              return (
                <button
                  key={node.id}
                  type="button"
                  onClick={() => setSelectedId(node.id)}
                  className={`w-full rounded-xl border p-3.5 text-left transition-all ${getToneBorder(node.tone, selected)} ${
                    lit ? 'opacity-100' : 'opacity-45'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-2 font-display text-sm font-bold text-[var(--text-primary)]">
                      <Layers className="h-4 w-4 text-[var(--accent)]" />
                      <span>{node.label}</span>
                    </span>
                    <span className="font-mono text-[10px] text-[var(--accent)]">{node.runtime}</span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Animated SVG Packet Flow Bus */}
          <div className="relative flex flex-col items-center py-0.5" aria-hidden="true">
            <svg viewBox="0 0 600 32" className="h-8 w-full overflow-visible">
              <path
                d="M 300 0 L 300 12 M 100 12 L 500 12 M 100 12 L 100 32 M 300 12 L 300 32 M 500 12 L 500 32"
                fill="none"
                stroke="var(--border-subtle)"
                strokeWidth="1.5"
              />
              {packetsRunning && (
                <>
                  <path
                    d="M 300 0 L 300 12 L 100 12 L 100 32"
                    fill="none"
                    stroke={packetFlow === 'auth' ? 'var(--accent)' : 'var(--border-subtle)'}
                    strokeWidth={packetFlow === 'auth' ? '2.5' : '1'}
                    className={packetFlow === 'auth' ? 'mfe-packet-line' : ''}
                  />
                  <path
                    d="M 300 0 L 300 32"
                    fill="none"
                    stroke={packetFlow === 'signals' ? 'var(--accent-secondary)' : 'var(--border-subtle)'}
                    strokeWidth={packetFlow === 'signals' ? '2.5' : '1'}
                    className={packetFlow === 'signals' ? 'mfe-packet-line' : ''}
                  />
                  <path
                    d="M 300 0 L 300 12 L 500 12 L 500 32"
                    fill="none"
                    stroke={packetFlow === 'telemetry' ? 'var(--metric-accent)' : 'var(--border-subtle)'}
                    strokeWidth={packetFlow === 'telemetry' ? '2.5' : '1'}
                    className={packetFlow === 'telemetry' ? 'mfe-packet-line-slow' : ''}
                  />
                </>
              )}
            </svg>
            <span className="font-mono text-[10px] text-[var(--text-muted)]">
              {packetFlow === 'auth'
                ? 'Active Packet: SSO JWT Handshake → Onboarding MFE'
                : packetFlow === 'signals'
                  ? 'Active Packet: Typed NgRx Signal Store Delta → Accounts MFE'
                  : 'Active Packet: Live WebSocket Inspection Stream → 3D Spatial MFE'}
            </span>
          </div>

          {/* Layer 2: Domain Remotes */}
          <div className="space-y-1.5">
            <p className="font-mono text-[10px] font-semibold text-[var(--text-muted)]">
              Layer 02 · Autonomous Domain Remotes
            </p>
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
              {MFE_NODES.filter((n) => n.layer === 'Domain Remote').map((node) => {
                const selected = node.id === activeNode.id;
                const lit = isNodeHighlighted(node.id);
                const faulted = scenario === 'isolate-onboarding' && node.id === 'mfe-onboarding';
                return (
                  <button
                    key={node.id}
                    type="button"
                    onClick={() => setSelectedId(node.id)}
                    className={`rounded-xl border p-3 text-left transition-all ${getToneBorder(node.tone, selected)} ${
                      faulted ? 'ring-2 ring-amber-400/70' : ''
                    } ${lit ? 'opacity-100' : 'opacity-45'}`}
                  >
                    <p className="font-display text-xs font-bold text-[var(--text-primary)]">
                      {node.label}
                    </p>
                    <p className="mt-1 font-mono text-[10px] text-[var(--text-muted)]">
                      {node.boundaryTag}
                    </p>
                    <p className="mt-1 font-mono text-[10px] font-semibold text-[var(--metric-accent)]">
                      {faulted ? 'Contained Fallback' : 'Independent Deploy'}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Layer 3: Shared Core Libraries */}
          <div className="space-y-1.5">
            <p className="font-mono text-[10px] font-semibold text-[var(--text-muted)]">
              Layer 03 · Shared Nx Core &amp; Contracts
            </p>
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {MFE_NODES.filter((n) => n.layer === 'Shared Core').map((node) => {
                const selected = node.id === activeNode.id;
                const lit = isNodeHighlighted(node.id);
                return (
                  <button
                    key={node.id}
                    type="button"
                    onClick={() => setSelectedId(node.id)}
                    className={`rounded-xl border p-3 text-left transition-all ${getToneBorder(node.tone, selected)} ${
                      lit ? 'opacity-100' : 'opacity-45'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-display text-xs font-bold text-[var(--text-primary)]">
                        {node.label}
                      </span>
                      <GitBranch className="h-3.5 w-3.5 text-[var(--accent-secondary)]" />
                    </div>
                    <p className="mt-1 font-mono text-[10px] text-[var(--text-muted)]">
                      {node.runtime}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Layer 4: Platform Gateway / BFF */}
          <div className="space-y-1.5">
            <p className="font-mono text-[10px] font-semibold text-[var(--text-muted)]">
              Layer 04 · Security &amp; Microservice Edge
            </p>
            {MFE_NODES.filter((n) => n.layer === 'Platform Gateway').map((node) => {
              const selected = node.id === activeNode.id;
              const lit = isNodeHighlighted(node.id);
              return (
                <button
                  key={node.id}
                  type="button"
                  onClick={() => setSelectedId(node.id)}
                  className={`w-full rounded-xl border p-3.5 text-left transition-all ${getToneBorder(node.tone, selected)} ${
                    lit ? 'opacity-100' : 'opacity-45'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-2 font-display text-sm font-bold text-[var(--text-primary)]">
                      <Lock className="h-4 w-4 text-[var(--metric-accent)]" />
                      <span>{node.label}</span>
                    </span>
                    <span className="font-mono text-[10px] text-[var(--metric-accent)]">
                      {node.runtime}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right: Active Layer Inspector */}
        <div className="flex flex-col justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] p-5 lg:col-span-5">
          <div>
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-[11px] font-semibold text-[var(--accent)]">
                {activeNode.layer}
              </span>
              <span className="inline-flex items-center gap-1 font-mono text-[10px] text-[var(--accent-secondary)]">
                <Network className="h-3 w-3" />
                <span>{activeNode.boundaryTag}</span>
              </span>
            </div>

            <h3 className="mt-2 font-display text-xl font-bold text-[var(--text-primary)]">
              {activeNode.label}
            </h3>
            <p className="mt-0.5 font-mono text-xs text-[var(--metric-accent)]">
              {activeNode.runtime}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
              {activeNode.summary}
            </p>

            <div className="mt-4 space-y-2 border-t border-[var(--border-subtle)] pt-4">
              <p className="font-mono text-[11px] font-semibold text-[var(--text-primary)]">
                Architectural Guarantees
              </p>
              {activeNode.responsibilities.map((item) => (
                <div key={item} className="flex items-start gap-2 text-xs text-[var(--text-secondary)]">
                  <ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--metric-accent)]" />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            <div className="mt-4 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3 font-mono text-[11px]">
              <span className="inline-flex items-center gap-1.5 text-[var(--accent)] font-semibold">
                <Zap className="h-3.5 w-3.5" />
                <span>Delivery Cadence</span>
              </span>
              <p className="mt-1 text-[var(--text-secondary)]">{activeNode.deployMode}</p>
            </div>
          </div>

          <button
            type="button"
            onClick={() =>
              onAskAiTwin(
                `Explain Mohit's experience architecting ${activeNode.label} (${activeNode.runtime}) in enterprise Nx monorepos.`
              )
            }
            className="hud-btn-primary mt-5 inline-flex w-full items-center justify-center gap-2 rounded-lg px-4 py-2.5 font-mono text-xs font-semibold"
          >
            <Bot className="h-4 w-4" />
            <span>Ask AI Twin about {activeNode.label}</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </section>
  );
};
