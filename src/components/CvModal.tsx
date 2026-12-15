import React, { useEffect, useState } from 'react';
import { Check, Download, ExternalLink, Eye, FileText, X } from 'lucide-react';
import { PORTFOLIO_PROFILE } from '../data/portfolioData';

interface CvModalProps {
  isOpen: boolean;
  onClose: () => void;
  onTriggerDownloadToast: () => void;
  defaultEdition?: 'standard' | 'manager';
}

export const CvModal: React.FC<CvModalProps> = ({
  isOpen,
  onClose,
  onTriggerDownloadToast,
  defaultEdition = 'standard',
}) => {
  const [downloaded, setDownloaded] = useState(false);
  const [viewMode, setViewMode] = useState<'summary' | 'pdf'>('summary');
  const [cvEdition, setCvEdition] = useState<'standard' | 'manager'>(defaultEdition);

  useEffect(() => {
    if (isOpen) {
      setCvEdition(defaultEdition);
    }
  }, [isOpen, defaultEdition]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const activePdfUrl =
    cvEdition === 'manager' ? PORTFOLIO_PROFILE.cvManagerPdfPath : PORTFOLIO_PROFILE.cvPdfPath;
  const activeFilename =
    cvEdition === 'manager'
      ? 'Mohit_Kumar_Gupta_Frontend_Manager_Engineering_Lead_CV.pdf'
      : 'Mohit_Kumar_Gupta_Standard_Senior_Lead_Frontend_CV.pdf';

  const handleDownloadClick = () => {
    setDownloaded(true);
    onTriggerDownloadToast();
    setTimeout(() => setDownloaded(false), 2400);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#05050A]/88 p-3 sm:p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cv-summary-title"
      onClick={onClose}
    >
      <div
        className="neon-border-flow flex max-h-[92vh] w-full max-w-3xl flex-col rounded-2xl bg-gradient-to-br from-[#00F0FF]/85 via-[#B026FF]/75 to-[#00FF9D]/80 p-[1.5px] shadow-[0_0_48px_rgba(0,240,255,0.28)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex max-h-[calc(92vh-3px)] flex-col overflow-hidden rounded-[15px] bg-[#070d20]/98 text-slate-100">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-cyan-500/25 px-4 py-3 sm:px-6 sm:py-4">
            <div>
              <p className="font-mono text-xs text-[#00FF9D]">EXECUTIVE DOSSIER // OFFICIAL CV</p>
              <h2 id="cv-summary-title" className="text-base font-bold text-white sm:text-lg">
                {PORTFOLIO_PROFILE.name} — Curriculum Vitae
              </h2>
            </div>

            <div className="flex items-center gap-2">
              <div className="inline-flex rounded-lg border border-cyan-500/35 bg-[#05050A] p-0.5 font-mono text-[11px]">
                <button
                  type="button"
                  onClick={() => setViewMode('summary')}
                  className={`rounded-md px-2.5 py-1 sm:px-3 transition-colors ${
                    viewMode === 'summary'
                      ? 'bg-[#00F0FF] font-bold text-[#05050A]'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  Summary
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('pdf')}
                  className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 sm:px-3 transition-colors ${
                    viewMode === 'pdf'
                      ? 'bg-[#00F0FF] font-bold text-[#05050A]'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  <Eye className="h-3 w-3" />
                  <span>PDF Preview</span>
                </button>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close CV summary modal"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-700 bg-[#05050A] text-slate-300 hover:border-[#00F0FF] hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="flex-1 space-y-4 overflow-y-auto p-4 sm:p-6 text-sm text-slate-300">
            {/* CV Edition Switcher */}
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-purple-500/30 bg-[#05050A]/75 px-3.5 py-2.5">
              <span className="font-mono text-[11px] text-slate-400">CV Edition:</span>
              <div className="inline-flex flex-wrap gap-1.5 font-mono text-[11px]">
                <button
                  type="button"
                  onClick={() => setCvEdition('standard')}
                  className={`rounded-lg border px-2.5 py-1 transition-colors ${
                    cvEdition === 'standard'
                      ? 'border-[#00F0FF] bg-[#00F0FF]/15 font-bold text-[#00F0FF]'
                      : 'border-slate-800 text-slate-300 hover:border-slate-600'
                  }`}
                >
                  Senior / Lead Front-End CV
                </button>
                <button
                  type="button"
                  onClick={() => setCvEdition('manager')}
                  className={`rounded-lg border px-2.5 py-1 transition-colors ${
                    cvEdition === 'manager'
                      ? 'border-[#B026FF] bg-[#B026FF]/20 font-bold text-purple-200'
                      : 'border-slate-800 text-slate-300 hover:border-slate-600'
                  }`}
                >
                  Engineering Lead / Manager CV
                </button>
              </div>
            </div>

            {viewMode === 'summary' ? (
              <>
                <div className="grid grid-cols-1 gap-3 rounded-xl border border-cyan-500/25 bg-[#05050A]/75 p-4 font-mono text-xs sm:grid-cols-2">
                  <div>
                    <span className="text-slate-500">ROLE: </span>
                    <span className="text-white">
                      {cvEdition === 'manager'
                        ? 'Front-End Engineering Lead / Manager'
                        : 'Senior / Lead Front-End Engineer'}
                    </span>
                  </div>
                  <div>
                    <span className="text-slate-500">LOCATION: </span>
                    <span className="text-white">{PORTFOLIO_PROFILE.location}</span>
                  </div>
                  <div>
                    <span className="text-slate-500">EMAIL: </span>
                    <span className="text-[#00F0FF]">{PORTFOLIO_PROFILE.email}</span>
                  </div>
                  <div>
                    <span className="text-slate-500">PHONE: </span>
                    <span className="text-white">{PORTFOLIO_PROFILE.phone}</span>
                  </div>
                </div>

                <ul className="space-y-2 text-xs leading-relaxed text-slate-300">
                  <li>
                    • 15+ years delivering enterprise web &amp; hybrid platforms across Digital
                    Banking, Aviation, EdTech, and Global Enterprise.
                  </li>
                  <li>
                    • Angular (2–21), TypeScript 5, RxJS, Signals, NgRx Signal Store, Nx Monorepos,
                    Micro-Frontends, Design Systems, Three.js / WebGL.
                  </li>
                  <li>
                    • Sogeti / ABN AMRO ICS (+35% productivity, +40% satisfaction), TCS / Rabobank
                    (+60% performance, -75% regression time), KLM iMech &amp; iVop 3D.
                  </li>
                  <li>
                    • GitHub Copilot &amp; Prompt Engineering, Playwright, Cypress, Cucumber BDD,
                    WCAG 2.1/2.2 Accessibility, Azure DevOps CI/CD.
                  </li>
                  <li>
                    • B.Tech in Computer Science &amp; Engineering (UPTU India, 2007–2011) · English
                    (Fluent), Hindi (Native).
                  </li>
                </ul>
              </>
            ) : (
              <div className="overflow-hidden rounded-xl border border-cyan-500/35 bg-[#05050A]">
                <iframe
                  key={activePdfUrl}
                  src={`${activePdfUrl}#view=FitH`}
                  title="Mohit Kumar Gupta Curriculum Vitae PDF Preview"
                  className="h-[280px] sm:h-[400px] w-full bg-white"
                />
              </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-cyan-500/20 pt-4">
              <a
                href={activePdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-mono text-xs text-cyan-300 hover:text-[#00F0FF]"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                <span>Open PDF in New Tab</span>
              </a>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={onClose}
                  className="rounded-lg border border-slate-700 px-4 py-2 text-xs font-medium text-slate-300 hover:text-white"
                >
                  Close
                </button>
                <a
                  href={activePdfUrl}
                  download={activeFilename}
                  onClick={handleDownloadClick}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#00F0FF] px-5 py-2.5 text-xs font-bold text-[#05050A] shadow-[0_0_20px_rgba(0,240,255,0.4)] transition-colors hover:bg-cyan-300"
                >
                  {downloaded ? <Check className="h-4 w-4" /> : <Download className="h-4 w-4" />}
                  <span>{downloaded ? 'CV Downloading...' : 'Download Full PDF CV'}</span>
                  <FileText className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
