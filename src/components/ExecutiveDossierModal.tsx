import React, { useEffect, useState } from 'react';
import { Award, Check, Download, Linkedin, Mail, MapPin, Phone, Printer, X } from 'lucide-react';
import {
  BANNER_STATS,
  CAREER_TIMELINE,
  FEATURED_CASE_STUDIES,
  PORTFOLIO_PROFILE,
} from '../data/portfolioData';
import { downloadExecutiveDossierPdf } from '../utils/pdfExport';

interface ExecutiveDossierModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenFullCv: () => void;
}

export const ExecutiveDossierModal: React.FC<ExecutiveDossierModalProps> = ({
  isOpen,
  onClose,
  onOpenFullCv,
}) => {
  const [pdfSaved, setPdfSaved] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSavePdf = () => {
    downloadExecutiveDossierPdf();
    setPdfSaved(true);
    setTimeout(() => setPdfSaved(false), 2600);
    try {
      window.print();
    } catch {
      // PDF file download already succeeded even if preview iframe restricts window.print()
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Print-Ready Executive Dossier"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-3 backdrop-blur-sm sm:p-6 print:static print:block print:bg-white print:p-0"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="theme-card flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl shadow-2xl print:max-h-none print:rounded-none print:border-0 print:shadow-none"
      >
        {/* Action Header (hidden when printing) */}
        <div className="print-hide flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] px-4 py-3 sm:px-6">
          <div>
            <p className="font-mono text-xs font-semibold text-[var(--accent)]">
              Print-Ready Executive Dossier
            </p>
            <p className="text-[11px] text-[var(--text-muted)]">
              Consolidated one-page summary for recruiters, hiring panels &amp; PDF export
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onOpenFullCv}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 py-2 font-mono text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--accent)]"
            >
              <Download className="h-3.5 w-3.5 text-[var(--accent)]" />
              <span className="hidden sm:inline">Official PDF CV</span>
            </button>
            <button
              type="button"
              onClick={handleSavePdf}
              className="hud-btn-primary inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 font-mono text-xs font-semibold"
            >
              {pdfSaved ? <Check className="h-3.5 w-3.5" /> : <Printer className="h-3.5 w-3.5" />}
              <span>{pdfSaved ? 'PDF Saved!' : 'Print / Save PDF'}</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close Executive Dossier"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-muted)] hover:border-[var(--accent)] hover:text-[var(--text-primary)]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Printable Document Body */}
        <article className="print-clean overflow-y-auto bg-[var(--bg-surface)] p-6 text-[var(--text-primary)] sm:p-8 print:bg-white print:text-slate-900">
          <header className="flex flex-col justify-between gap-4 border-b border-[var(--border-subtle)] pb-5 sm:flex-row sm:items-end print:border-slate-300">
            <div>
              <h2 className="font-display text-2xl font-extrabold tracking-tight sm:text-3xl">
                {PORTFOLIO_PROFILE.name}
              </h2>
              <p className="mt-0.5 font-mono text-xs font-semibold text-[var(--accent)] print:text-sky-700">
                {PORTFOLIO_PROFILE.subtitle}
              </p>
              <p className="mt-2 max-w-xl text-xs leading-relaxed text-[var(--text-secondary)] print:text-slate-700">
                {PORTFOLIO_PROFILE.heroSupporting}
              </p>
            </div>
            <div className="space-y-1 font-mono text-[11px] text-[var(--text-secondary)] print:text-slate-700 shrink-0">
              <p className="flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-[var(--accent)] print:text-sky-700" />
                <span>{PORTFOLIO_PROFILE.location}</span>
              </p>
              <p className="flex items-center gap-1.5">
                <Mail className="h-3.5 w-3.5 text-[var(--accent)] print:text-sky-700" />
                <span>{PORTFOLIO_PROFILE.email}</span>
              </p>
              <p className="flex items-center gap-1.5">
                <Phone className="h-3.5 w-3.5 text-[var(--accent)] print:text-sky-700" />
                <span>{PORTFOLIO_PROFILE.phone}</span>
              </p>
              <p className="flex items-center gap-1.5">
                <Linkedin className="h-3.5 w-3.5 text-[var(--accent)] print:text-sky-700" />
                <span>linkedin.com/in/mkglooks</span>
              </p>
            </div>
          </header>

          {/* Experience Highlights Strip */}
          <section className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-5">
            {BANNER_STATS.map((stat) => (
              <div
                key={stat.id}
                className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] p-3 print:border-slate-300 print:bg-slate-50"
              >
                <p className="font-display text-base font-bold text-[var(--accent)] tabular-nums print:text-sky-800">
                  {stat.value}
                </p>
                <p className="mt-0.5 text-[11px] font-semibold leading-tight">{stat.label}</p>
              </div>
            ))}
          </section>

          {/* Core Expertise */}
          <section className="mt-6">
            <h3 className="font-mono text-xs font-bold text-[var(--accent-secondary)] print:text-indigo-700">
              Core Expertise &amp; Technology Stack
            </h3>
            <div className="mt-2 grid grid-cols-1 gap-2.5 text-xs sm:grid-cols-2">
              <p>
                <strong>Front-End:</strong> Angular (v2–v21), TypeScript, JavaScript, RxJS, Signals,
                NgRx Signal Store, React, Vue.js, HTML5, CSS3, SCSS
              </p>
              <p>
                <strong>Architecture:</strong> Nx Monorepos, Micro-Frontends, Design Systems,
                Component Libraries, REST APIs, Microservices
              </p>
              <p>
                <strong>Quality &amp; Delivery:</strong> Playwright, Cypress, Jest, Vitest,
                Cucumber BDD, Azure DevOps, Jenkins, WCAG 2.1/2.2 AA
              </p>
              <p>
                <strong>AI &amp; 3D Web:</strong> GitHub Copilot, Prompt Engineering, AI-Assisted
                SDLC, Three.js / WebGL, D3.js, Ionic, WebSockets
              </p>
            </div>
          </section>

          {/* Anonymised Case Studies Summary */}
          <section className="mt-6">
            <h3 className="font-mono text-xs font-bold text-[var(--accent-secondary)] print:text-indigo-700">
              Selected Enterprise Impact (Client-Confidential)
            </h3>
            <div className="mt-2 space-y-2.5">
              {FEATURED_CASE_STUDIES.map((study) => (
                <div
                  key={study.id}
                  className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] p-3 text-xs print:border-slate-300 print:bg-white"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <p className="font-display font-bold">{study.title}</p>
                    <p className="font-mono text-[10px] font-semibold text-[var(--metric-accent)] print:text-emerald-700">
                      {study.metrics.join(' · ')}
                    </p>
                  </div>
                  <p className="mt-1 text-[var(--text-secondary)] print:text-slate-700">
                    {study.summary}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Career Timeline */}
          <section className="mt-6">
            <h3 className="font-mono text-xs font-bold text-[var(--accent-secondary)] print:text-indigo-700">
              Career History
            </h3>
            <div className="mt-2 space-y-2">
              {CAREER_TIMELINE.map((role) => (
                <div
                  key={role.id}
                  className="flex flex-col justify-between gap-1 border-b border-[var(--border-subtle)] pb-2 text-xs sm:flex-row sm:items-baseline print:border-slate-200"
                >
                  <div>
                    <span className="font-display font-bold">{role.company}</span>
                    <span className="mx-1.5 text-[var(--text-muted)]">·</span>
                    <span>{role.role}</span>
                  </div>
                  <span className="font-mono text-[10px] text-[var(--text-muted)] shrink-0 tabular-nums">
                    {role.period}
                  </span>
                </div>
              ))}
            </div>
          </section>

          <footer className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-subtle)] pt-3 font-mono text-[10px] text-[var(--text-muted)] print:border-slate-300">
            <span className="inline-flex items-center gap-1.5">
              <Award className="h-3.5 w-3.5 text-[var(--accent)] print:text-sky-700" />
              <span>B.Tech CSE · English (Fluent), Hindi (Native) · Dell Champion Award</span>
            </span>
            <span>{PORTFOLIO_PROFILE.tagline}</span>
          </footer>
        </article>
      </div>
    </div>
  );
};
