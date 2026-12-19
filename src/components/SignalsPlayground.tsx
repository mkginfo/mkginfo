import React, { useMemo, useState } from 'react';
import { Check, Code2, Copy, RotateCcw, Sparkles, Zap } from 'lucide-react';

export const SignalsPlayground: React.FC = () => {
  const [baseAmount, setBaseAmount] = useState<number>(25000);
  const [taxRatePct, setTaxRatePct] = useState<number>(21);
  const [tier, setTier] = useState<'standard' | 'enterprise' | 'private'>('enterprise');
  const [signalReads, setSignalReads] = useState<number>(1);
  const [effectLogs, setEffectLogs] = useState<string[]>([
    'effect(): initialized commercial fee model (EUR 25,000)',
  ]);
  const [copied, setCopied] = useState<boolean>(false);

  const feeMultiplier = tier === 'standard' ? 1.0 : tier === 'enterprise' ? 0.65 : 0.4;

  const computedResult = useMemo(() => {
    const netFee = Math.round(baseAmount * 0.008 * feeMultiplier);
    const tax = Math.round(netFee * (taxRatePct / 100));
    const total = netFee + tax;
    return { netFee, tax, total };
  }, [baseAmount, taxRatePct, feeMultiplier]);

  const recordUpdate = (label: string) => {
    setSignalReads((prev) => prev + 1);
    setEffectLogs((prev) => [`effect(): ${label}`, ...prev].slice(0, 4));
  };

  const handleReset = () => {
    setBaseAmount(25000);
    setTaxRatePct(21);
    setTier('enterprise');
    setSignalReads(1);
    setEffectLogs(['effect(): reset signals to baseline snapshot']);
  };

  const angularSnippet = `// Angular 21 Signals — Fine-Grained Reactive State
import { signal, computed, effect } from '@angular/core';

export class OnboardingFeeStore {
  readonly amount = signal(${baseAmount});
  readonly taxRate = signal(${taxRatePct});
  readonly tier = signal<'standard' | 'enterprise' | 'private'>('${tier}');

  readonly netFee = computed(() => {
    const mult = this.tier() === 'standard' ? 1 : this.tier() === 'enterprise' ? 0.65 : 0.4;
    return Math.round(this.amount() * 0.008 * mult);
  });

  readonly totalDue = computed(() =>
    this.netFee() + Math.round(this.netFee() * (this.taxRate() / 100))
  );

  constructor() {
    effect(() => console.info('[Audit]', { total: this.totalDue() }));
  }
}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(angularSnippet);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      aria-label="Interactive Angular Signals Code Sandbox"
      className="theme-card cyber-glow-card hud-reticle rounded-3xl p-5 sm:p-8"
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="inline-flex items-center gap-2 font-mono text-xs font-semibold text-[var(--accent)]">
            <Code2 className="h-3.5 w-3.5" />
            <span>Interactive State Architecture Sandbox</span>
          </p>
          <h3 className="mt-1 text-xl font-bold text-[var(--text-primary)] sm:text-2xl">
            Angular Signals &amp; Computed Graph Playground
          </h3>
          <p className="mt-1 text-xs text-[var(--text-secondary)] sm:text-sm">
            Adjust input signals below to inspect synchronous derived recalculation without manual
            RxJS subscription teardown.
          </p>
        </div>

        <button
          type="button"
          onClick={handleReset}
          className="inline-flex min-h-[36px] items-center gap-1.5 self-start rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] px-3 font-mono text-xs text-[var(--text-secondary)] hover:border-[var(--accent)] hover:text-[var(--text-primary)]"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          <span>Reset Signals</span>
        </button>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left: Writable Signals + Live Computed Graph */}
        <div className="space-y-4 lg:col-span-6">
          <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] p-4 space-y-4">
            <div>
              <div className="flex items-center justify-between font-mono text-xs">
                <label htmlFor="sig-amount" className="font-semibold text-[var(--text-primary)]">
                  amount = signal(...)
                </label>
                <span className="text-[var(--accent)] tabular-nums">
                  €{baseAmount.toLocaleString('en-US')}
                </span>
              </div>
              <input
                id="sig-amount"
                type="range"
                min={5000}
                max={100000}
                step={5000}
                value={baseAmount}
                onChange={(e) => {
                  const val = Number(e.target.value);
                  setBaseAmount(val);
                  recordUpdate(`amount.set(${val})`);
                }}
                className="mt-2 w-full accent-[var(--accent)]"
              />
            </div>

            <div>
              <div className="flex items-center justify-between font-mono text-xs">
                <label htmlFor="sig-tax" className="font-semibold text-[var(--text-primary)]">
                  taxRate = signal(...)
                </label>
                <span className="text-[var(--accent-secondary)] tabular-nums">{taxRatePct}%</span>
              </div>
              <input
                id="sig-tax"
                type="range"
                min={0}
                max={27}
                step={1}
                value={taxRatePct}
                onChange={(e) => {
                  const val = Number(e.target.value);
                  setTaxRatePct(val);
                  recordUpdate(`taxRate.set(${val})`);
                }}
                className="mt-2 w-full accent-[var(--accent-secondary)]"
              />
            </div>

            <div>
              <p className="font-mono text-xs font-semibold text-[var(--text-primary)]">
                tier = signal(...)
              </p>
              <div className="mt-2 grid grid-cols-3 gap-2 font-mono text-[11px]">
                {(['standard', 'enterprise', 'private'] as const).map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => {
                      setTier(opt);
                      recordUpdate(`tier.set('${opt}')`);
                    }}
                    aria-pressed={tier === opt}
                    className={`min-h-[38px] rounded-lg border px-2 py-1.5 capitalize transition-all ${
                      tier === opt
                        ? 'hud-pill-active font-semibold'
                        : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--accent)]'
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Computed Outputs */}
          <div className="grid grid-cols-3 gap-2.5">
            <div className="rounded-xl border border-[var(--accent)]/35 bg-[var(--accent-soft)] p-3">
              <p className="font-mono text-[10px] text-[var(--text-muted)]">netFee()</p>
              <p className="mt-1 font-display text-lg font-bold text-[var(--accent)] tabular-nums">
                €{computedResult.netFee}
              </p>
            </div>
            <div className="rounded-xl border border-[var(--accent-secondary)]/35 bg-[var(--accent-secondary-soft)] p-3">
              <p className="font-mono text-[10px] text-[var(--text-muted)]">vatAmount()</p>
              <p className="mt-1 font-display text-lg font-bold text-[var(--accent-secondary)] tabular-nums">
                €{computedResult.tax}
              </p>
            </div>
            <div className="rounded-xl border border-[var(--metric-accent)]/35 bg-[var(--metric-soft)] p-3">
              <p className="font-mono text-[10px] text-[var(--text-muted)]">totalDue()</p>
              <p className="mt-1 font-display text-lg font-bold text-[var(--metric-accent)] tabular-nums">
                €{computedResult.total}
              </p>
            </div>
          </div>

          {/* Effect Audit Trail */}
          <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] p-3 font-mono text-[10px]">
            <div className="flex items-center justify-between text-[var(--metric-accent)] font-semibold">
              <span className="inline-flex items-center gap-1">
                <Zap className="h-3 w-3" />
                <span>Reactive Effect Log</span>
              </span>
              <span className="tabular-nums">Sync Cycles: {signalReads}</span>
            </div>
            <ul className="mt-1.5 space-y-1 text-[var(--text-secondary)]">
              {effectLogs.map((entry, idx) => (
                <li key={`${entry}-${idx}`} className={idx === 0 ? 'text-[var(--text-primary)] font-semibold' : 'opacity-70'}>
                  › {entry}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Right: Live Synced Angular TypeScript Code */}
        <div className="flex flex-col overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-code)] lg:col-span-6">
          <div className="flex items-center justify-between gap-2 border-b border-[var(--border-subtle)] bg-[var(--bg-surface-muted)]/60 px-4 py-2.5">
            <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[var(--accent)]">
              <Sparkles className="h-3.5 w-3.5" />
              <span>onboarding-fee.store.ts</span>
            </span>
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 py-1 font-mono text-[10px] text-[var(--text-secondary)] hover:border-[var(--accent)] hover:text-[var(--text-primary)]"
            >
              {copied ? (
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
          <pre className="flex-1 overflow-auto p-4 font-mono text-[11px] leading-relaxed text-[var(--text-primary)]">
            <code>{angularSnippet}</code>
          </pre>
          <div className="border-t border-[var(--border-subtle)] bg-[var(--bg-surface-muted)]/60 px-4 py-2 font-mono text-[10px] text-[var(--text-muted)]">
            Zero manual subscriptions · Glitch-free synchronous evaluation · Zoneless ready
          </div>
        </div>
      </div>
    </section>
  );
};
