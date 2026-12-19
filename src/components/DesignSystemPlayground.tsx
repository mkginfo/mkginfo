import React, { useState } from 'react';
import { Check, Code2, Copy, Eye, Layers, ShieldCheck, Sliders } from 'lucide-react';
import { useThemeRoute } from '../context/ThemeContext';

type DensityPreset = 'compact' | 'balanced' | 'spacious';
type RadiusPreset = 'sharp' | 'hud' | 'soft';
type CodeTarget = 'angular' | 'react' | 'tokens';

const DENSITY_CLASSES: Record<DensityPreset, string> = {
  compact: 'p-3 gap-2',
  balanced: 'p-4 gap-3',
  spacious: 'p-6 gap-4',
};

const RADIUS_VALUES: Record<RadiusPreset, { outer: string; inner: string; label: string }> = {
  sharp: { outer: 'rounded-lg', inner: 'rounded-md', label: '8px / 6px' },
  hud: { outer: 'rounded-2xl', inner: 'rounded-xl', label: '16px / 12px' },
  soft: { outer: 'rounded-3xl', inner: 'rounded-2xl', label: '24px / 16px' },
};

export const DesignSystemPlayground: React.FC = () => {
  const { theme } = useThemeRoute();
  const [density, setDensity] = useState<DensityPreset>('balanced');
  const [radius, setRadius] = useState<RadiusPreset>('hud');
  const [codeTarget, setCodeTarget] = useState<CodeTarget>('angular');
  const [sampleEmail, setSampleEmail] = useState('architect@enterprise.nl');
  const [highContrastPreview, setHighContrastPreview] = useState(false);
  const [copiedCode, setCopiedCode] = useState(false);

  const isEmailValid = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(sampleEmail.trim());
  const rad = RADIUS_VALUES[radius];

  const themeContrastSummary =
    theme === 'light'
      ? { pair: '#07142B on #F3F8FF', ratio: '16.4:1', grade: 'WCAG AAA' }
      : theme === 'cyber'
        ? { pair: '#F8FAFC on #070A1C', ratio: '17.8:1', grade: 'WCAG AAA' }
        : { pair: '#F8FAFC on #071128', ratio: '16.9:1', grade: 'WCAG AAA' };

  const codeSnippets: Record<CodeTarget, string> = {
    angular: `// Enterprise Design System Input (Angular 21 Signals + WCAG 2.2)
@Component({
  selector: 'mkg-accessible-field',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: \`
    <label [for]="fieldId()" class="text-xs font-semibold">{{ label() }}</label>
    <input
      [id]="fieldId()"
      [value]="value()"
      (input)="value.set($any($event.target).value)"
      [attr.aria-invalid]="!isValid()"
      [attr.aria-describedby]="hintId()"
      class="${rad.inner} border px-3 py-2 focus-visible:outline-2"
    />
    <p [id]="hintId()" role="status" class="text-xs">
      {{ isValid() ? 'Verified input format' : 'Enter a valid business email' }}
    </p>
  \`
})
export class AccessibleFieldComponent {
  readonly label = input.required<string>();
  readonly value = model('');
  readonly density = input<'${density}'>('${density}');
  readonly isValid = computed(() => /^[^\\s@]+@[^\\s@]+\\.[^\\s@]{2,}$/.test(this.value()));
}`,
    react: `// Accessible Design Token Surface (React 19 + TypeScript)
export function TelemetrySurface({ title, metric, unit }: SurfaceProps) {
  return (
    <section
      aria-label={title}
      className="${rad.outer} ${DENSITY_CLASSES[density]} border border-[var(--border-subtle)] bg-[var(--bg-surface)]"
    >
      <div className="flex items-baseline justify-between gap-3">
        <h4 className="font-display text-sm font-bold">{title}</h4>
        <span className="font-mono text-base font-bold tabular-nums">
          {metric} {unit}
        </span>
      </div>
    </section>
  );
}`,
    tokens: `/* Active Theme Design Tokens (${theme.toUpperCase()}) */
:root[data-theme="${theme}"] {
  --surface-radius-outer: ${rad.label.split('/')[0].trim()};
  --surface-radius-inner: ${rad.label.split('/')[1].trim()};
  --density-mode: ${density};
  --contrast-pair: "${themeContrastSummary.pair}";
  --wcag-rating: "${themeContrastSummary.grade} (${themeContrastSummary.ratio})";
}`,
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(codeSnippets[codeTarget]);
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 1800);
    } catch {
      setCopiedCode(false);
    }
  };

  return (
    <section
      aria-label="Live Design System and Code Playground"
      className="theme-card cyber-glow-card hud-reticle rounded-2xl p-5 sm:p-8"
    >
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <p className="inline-flex items-center gap-2 font-mono text-xs font-semibold text-[var(--accent)]">
            <Sliders className="h-3.5 w-3.5" />
            <span>Interactive Design System &amp; Token Playground</span>
          </p>
          <h3 className="mt-1.5 text-xl font-bold text-[var(--text-primary)] sm:text-2xl">
            Live Component Architecture &amp; Accessibility Inspector
          </h3>
          <p className="mt-1 max-w-2xl text-xs text-[var(--text-secondary)] sm:text-sm">
            Adjust density, nested corner geometry, and ARIA form validation below to inspect how
            Mohit architects reusable component libraries across Angular Signals and React.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 self-start font-mono text-[11px]">
          <span className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--metric-accent)]/40 bg-[var(--metric-soft)] px-3 py-1.5 font-semibold text-[var(--metric-accent)] tabular-nums">
            <ShieldCheck className="h-3.5 w-3.5" />
            <span>
              {themeContrastSummary.grade} · {themeContrastSummary.ratio}
            </span>
          </span>
        </div>
      </div>

      {/* Controls Row */}
      <div className="mt-6 grid grid-cols-1 gap-4 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] p-4 md:grid-cols-3">
        <div>
          <p className="font-mono text-[10px] font-semibold text-[var(--text-muted)]">
            Spatial Density
          </p>
          <div className="mt-2 inline-flex flex-wrap gap-1 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-0.5 font-mono text-[11px]">
            {(['compact', 'balanced', 'spacious'] as const).map((opt) => (
              <button
                key={opt}
                type="button"
                onClick={() => setDensity(opt)}
                className={`rounded-md px-2.5 py-1 capitalize transition-colors ${
                  density === opt
                    ? 'hud-pill-active font-semibold'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                {opt}
              </button>
            ))}
          </div>
        </div>

        <div>
          <p className="font-mono text-[10px] font-semibold text-[var(--text-muted)]">
            Nested Radius Math ({rad.label})
          </p>
          <div className="mt-2 inline-flex flex-wrap gap-1 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-0.5 font-mono text-[11px]">
            {(['sharp', 'hud', 'soft'] as const).map((opt) => (
              <button
                key={opt}
                type="button"
                onClick={() => setRadius(opt)}
                className={`rounded-md px-2.5 py-1 capitalize transition-colors ${
                  radius === opt
                    ? 'hud-pill-active font-semibold'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                {opt}
              </button>
            ))}
          </div>
        </div>

        <div>
          <p className="font-mono text-[10px] font-semibold text-[var(--text-muted)]">
            Focus &amp; High-Contrast Ring Check
          </p>
          <button
            type="button"
            onClick={() => setHighContrastPreview((p) => !p)}
            aria-pressed={highContrastPreview}
            className={`mt-2 inline-flex items-center gap-2 rounded-lg border px-3 py-1.5 font-mono text-[11px] font-semibold transition-colors ${
              highContrastPreview
                ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]'
                : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)]'
            }`}
          >
            <Eye className="h-3.5 w-3.5" />
            <span>{highContrastPreview ? 'Focus Rings Highlighted' : 'Highlight Focus States'}</span>
          </button>
        </div>
      </div>

      {/* Live Preview Canvas + Generated Code */}
      <div className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* Left: Live Rendered Primitive Surface */}
        <div className="lg:col-span-6">
          <div
            className={`flex h-full flex-col justify-between border border-[var(--border-strong)] bg-[var(--bg-surface)] ${rad.outer} ${DENSITY_CLASSES[density]}`}
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold text-[var(--accent)]">
                  <Layers className="h-3.5 w-3.5" />
                  <span>Live UI Component Preview</span>
                </span>
                <span className="font-mono text-[11px] text-[var(--text-muted)] tabular-nums">
                  {themeContrastSummary.pair}
                </span>
              </div>

              {/* Accessible Form Control with Real-Time ARIA validation */}
              <div
                className={`border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] ${rad.inner} ${DENSITY_CLASSES[density]}`}
              >
                <label
                  htmlFor="ds-playground-email"
                  className="block font-mono text-[11px] font-semibold text-[var(--text-primary)]"
                >
                  Business Email Validation (Live ARIA)
                </label>
                <input
                  id="ds-playground-email"
                  type="email"
                  value={sampleEmail}
                  onChange={(e) => setSampleEmail(e.target.value)}
                  aria-invalid={!isEmailValid}
                  aria-describedby="ds-playground-hint"
                  className={`mt-1.5 w-full border bg-[var(--bg-surface)] px-3 py-2 text-xs text-[var(--text-primary)] focus:outline-none ${rad.inner} ${
                    highContrastPreview ? 'ring-2 ring-[var(--accent)] ring-offset-2 ring-offset-transparent' : ''
                  } ${
                    isEmailValid
                      ? 'border-[var(--metric-accent)]/60'
                      : 'border-rose-500'
                  }`}
                />
                <p
                  id="ds-playground-hint"
                  role="status"
                  className={`mt-1.5 font-mono text-[11px] ${
                    isEmailValid ? 'text-[var(--metric-accent)]' : 'text-rose-400'
                  }`}
                >
                  {isEmailValid
                    ? 'Accessible state: valid business email format'
                    : 'Validation alert: enter a valid email (aria-invalid="true")'}
                </p>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-2.5 border-t border-[var(--border-subtle)] pt-3">
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setSampleEmail('lead.architect@bank.nl')}
                  className={`hud-btn-primary px-3.5 py-2 font-display text-xs font-semibold ${rad.inner} ${
                    highContrastPreview ? 'ring-2 ring-[var(--accent)] ring-offset-2 ring-offset-transparent' : ''
                  }`}
                >
                  Test Valid State
                </button>
                <button
                  type="button"
                  onClick={() => setSampleEmail('invalid-format')}
                  className={`border border-[var(--border-strong)] bg-[var(--bg-surface-muted)] px-3.5 py-2 font-display text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--accent)] ${rad.inner}`}
                >
                  Test Error State
                </button>
              </div>
              <span className="font-mono text-[11px] text-[var(--metric-accent)] tabular-nums">
                Latency: &lt;16ms
              </span>
            </div>
          </div>
        </div>

        {/* Right: Switchable Production Code Blueprint */}
        <div className="lg:col-span-6">
          <div className="flex h-full flex-col overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-code)]">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] px-3.5 py-2.5">
              <div className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-0.5 font-mono text-[10px]">
                {(
                  [
                    { id: 'angular', label: 'Angular Signals' },
                    { id: 'react', label: 'React TSX' },
                    { id: 'tokens', label: 'CSS Tokens' },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setCodeTarget(tab.id)}
                    className={`rounded-md px-2 py-1 transition-colors whitespace-nowrap ${
                      codeTarget === tab.id
                        ? 'hud-pill-active font-semibold'
                        : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 py-1 font-mono text-[10px] font-medium text-[var(--text-secondary)] hover:border-[var(--accent)] hover:text-[var(--text-primary)]"
              >
                {copiedCode ? (
                  <>
                    <Check className="h-3 w-3 text-[var(--metric-accent)]" />
                    <span className="text-[var(--metric-accent)]">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3 w-3" />
                    <span>Copy Code</span>
                  </>
                )}
              </button>
            </div>

            <div className="flex items-center gap-1.5 border-b border-[var(--border-subtle)] px-4 py-1.5 font-mono text-[10px] text-[var(--text-muted)]">
              <Code2 className="h-3 w-3 text-[var(--accent)]" />
              <span>Synchronized live with density ({density}) &amp; radius ({rad.label})</span>
            </div>

            <pre className="flex-1 overflow-x-auto p-4 font-mono text-[11px] leading-relaxed text-[var(--text-primary)]">
              <code>{codeSnippets[codeTarget]}</code>
            </pre>
          </div>
        </div>
      </div>
    </section>
  );
};
