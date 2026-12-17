import React, { useEffect, useState } from 'react';
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Download,
  ExternalLink,
  Eye,
  FileText,
  Layers,
  Loader2,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { PORTFOLIO_PROFILE } from '../data/portfolioData';

interface CvModalProps {
  isOpen: boolean;
  onClose: () => void;
  onTriggerDownloadToast: (edition: 'standard' | 'manager') => void;
  defaultEdition?: 'standard' | 'manager';
}

const CV_EDITIONS = {
  standard: {
    pdfPath: '/assets/cv/Mohit_Kumar_Gupta_Standard_Senior_Lead_Frontend_CV_fbf1518f.pdf',
    filename: 'Mohit_Kumar_Gupta_Standard_Senior_Lead_Frontend_CV_fbf1518f.pdf',
    label: 'Senior / Lead Front-End CV',
    shortRole: 'Senior / Lead Front-End Engineer',
    pages: [
      '/assets/cv/preview/standard_cv_page_1.png',
      '/assets/cv/preview/standard_cv_page_2.png',
    ],
  },
  manager: {
    pdfPath: '/assets/cv/Mohit_Kumar_Gupta_Frontend_Manager_Engineering_Lead_CV_f57e8991.pdf',
    filename: 'Mohit_Kumar_Gupta_Frontend_Manager_Engineering_Lead_CV_f57e8991.pdf',
    label: 'Engineering Lead / Manager CV',
    shortRole: 'Front-End Engineering Lead / Manager',
    pages: [
      '/assets/cv/preview/manager_cv_page_1.png',
      '/assets/cv/preview/manager_cv_page_2.png',
    ],
  },
} as const;

export const CvModal: React.FC<CvModalProps> = ({
  isOpen,
  onClose,
  onTriggerDownloadToast,
  defaultEdition = 'standard',
}) => {
  const [downloaded, setDownloaded] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);
  const [viewMode, setViewMode] = useState<'summary' | 'pdf'>('pdf');
  const [cvEdition, setCvEdition] = useState<'standard' | 'manager'>(defaultEdition);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [showAllPages, setShowAllPages] = useState<boolean>(true);
  const [zoomLevel, setZoomLevel] = useState<number>(100);

  useEffect(() => {
    if (isOpen) {
      setCvEdition(defaultEdition);
      setCurrentPage(1);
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

  const currentConfig = CV_EDITIONS[cvEdition];
  const activePdfUrl = currentConfig.pdfPath;
  const activeFilename = currentConfig.filename;

  const handleDownload = async (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    if (isDownloading) return;

    setIsDownloading(true);
    try {
      // Direct binary blob download for 100% reliable local file download
      const response = await fetch(activePdfUrl, { cache: 'no-cache' });
      if (response.ok) {
        const blob = await response.blob();
        const blobUrl = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = blobUrl;
        link.download = activeFilename;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        setTimeout(() => URL.revokeObjectURL(blobUrl), 2000);
      } else {
        // Fallback: direct window trigger
        const link = document.createElement('a');
        link.href = activePdfUrl;
        link.download = activeFilename;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      }

      setDownloaded(true);
      onTriggerDownloadToast(cvEdition);
      setTimeout(() => setDownloaded(false), 2400);
    } catch {
      // In case of restrictive sandbox fetch policy, fallback to standard link download
      const link = document.createElement('a');
      link.href = activePdfUrl;
      link.download = activeFilename;
      link.target = '_blank';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      setDownloaded(true);
      onTriggerDownloadToast(cvEdition);
      setTimeout(() => setDownloaded(false), 2400);
    } finally {
      setIsDownloading(false);
    }
  };

  const handleZoomIn = () => setZoomLevel((z) => Math.min(z + 20, 160));
  const handleZoomOut = () => setZoomLevel((z) => Math.max(z - 20, 70));
  const handleResetZoom = () => setZoomLevel(100);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-2 sm:p-4 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cv-dossier-title"
      onClick={onClose}
    >
      <div
        className="theme-card hud-reticle flex max-h-[94vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl text-[var(--text-primary)] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-subtle)] bg-[var(--bg-surface-muted)]/80 px-4 py-3 sm:px-6 sm:py-3.5 backdrop-blur-sm">
          <div>
            <p className="font-mono text-xs font-semibold text-[var(--metric-accent)]">
              Curriculum Vitae · Verified Dossier
            </p>
            <h2
              id="cv-dossier-title"
              className="text-base font-bold text-[var(--text-primary)] sm:text-lg"
            >
              {PORTFOLIO_PROFILE.name} — {currentConfig.label}
            </h2>
          </div>

          <div className="flex items-center gap-2">
            {/* View Mode Toggle: Summary vs. PDF Preview */}
            <div className="inline-flex rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-0.5 font-mono text-[11px]">
              <button
                type="button"
                onClick={() => setViewMode('pdf')}
                className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 transition-all ${
                  viewMode === 'pdf'
                    ? 'hud-pill-active font-semibold'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                <Eye className="h-3.5 w-3.5" />
                <span>PDF Preview</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode('summary')}
                className={`rounded-md px-2.5 py-1 transition-all ${
                  viewMode === 'summary'
                    ? 'hud-pill-active font-semibold'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                Summary
              </button>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close CV modal"
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--text-primary)]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Sub-Header: CV Edition Switcher + Preview Controls */}
        <div className="flex flex-wrap items-center justify-between gap-2.5 border-b border-[var(--border-subtle)] bg-[var(--bg-surface)]/90 px-4 py-2.5 sm:px-6">
          {/* Edition Selector */}
          <div className="flex items-center gap-2 font-mono text-xs">
            <span className="text-[var(--text-muted)]">Edition:</span>
            <div className="inline-flex rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] p-0.5">
              <button
                type="button"
                onClick={() => {
                  setCvEdition('standard');
                  setCurrentPage(1);
                }}
                className={`rounded-md px-2.5 py-1 text-[11px] font-medium transition-all ${
                  cvEdition === 'standard'
                    ? 'hud-pill-active font-semibold'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                Senior / Lead IC
              </button>
              <button
                type="button"
                onClick={() => {
                  setCvEdition('manager');
                  setCurrentPage(1);
                }}
                className={`rounded-md px-2.5 py-1 text-[11px] font-medium transition-all ${
                  cvEdition === 'manager'
                    ? 'bg-[var(--accent-secondary)] font-semibold text-white shadow-[0_0_12px_var(--glow-secondary)]'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                Engineering Lead / Manager
              </button>
            </div>
          </div>

          {/* Interactive Document Controls when in PDF Preview */}
          {viewMode === 'pdf' && (
            <div className="flex flex-wrap items-center gap-2 font-mono text-[11px]">
              {/* Page mode toggle */}
              <div className="inline-flex items-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] p-0.5">
                <button
                  type="button"
                  onClick={() => setShowAllPages(true)}
                  className={`inline-flex items-center gap-1 rounded-md px-2 py-0.5 transition-all ${
                    showAllPages
                      ? 'bg-[var(--accent)] font-semibold text-[var(--accent-contrast)]'
                      : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  <Layers className="h-3 w-3" />
                  <span>Both Pages</span>
                </button>
                <button
                  type="button"
                  onClick={() => setShowAllPages(false)}
                  className={`rounded-md px-2 py-0.5 transition-all ${
                    !showAllPages
                      ? 'bg-[var(--accent)] font-semibold text-[var(--accent-contrast)]'
                      : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  Single Page
                </button>
              </div>

              {/* Single page pagination */}
              {!showAllPages && (
                <div className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] px-1.5 py-0.5">
                  <button
                    type="button"
                    onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
                    disabled={currentPage === 1}
                    className="rounded p-0.5 text-[var(--text-muted)] hover:text-[var(--text-primary)] disabled:opacity-30"
                    aria-label="Previous page"
                  >
                    <ChevronLeft className="h-3.5 w-3.5" />
                  </button>
                  <span className="px-1 font-semibold text-[var(--text-primary)]">
                    Page {currentPage} of 2
                  </span>
                  <button
                    type="button"
                    onClick={() => setCurrentPage((p) => Math.min(p + 1, 2))}
                    disabled={currentPage === 2}
                    className="rounded p-0.5 text-[var(--text-muted)] hover:text-[var(--text-primary)] disabled:opacity-30"
                    aria-label="Next page"
                  >
                    <ChevronRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              )}

              {/* Zoom Controls */}
              <div className="hidden sm:inline-flex items-center gap-1 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] px-1.5 py-0.5">
                <button
                  type="button"
                  onClick={handleZoomOut}
                  title="Zoom Out"
                  aria-label="Zoom Out"
                  className="rounded p-0.5 text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                >
                  <ZoomOut className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={handleResetZoom}
                  title="Reset Zoom"
                  className="px-1 text-[10px] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                >
                  {zoomLevel}%
                </button>
                <button
                  type="button"
                  onClick={handleZoomIn}
                  title="Zoom In"
                  aria-label="Zoom In"
                  className="rounded p-0.5 text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                >
                  <ZoomIn className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Modal Main Viewport */}
        <div className="flex-1 overflow-y-auto bg-[var(--bg-canvas)]/60 p-4 sm:p-6 text-sm text-[var(--text-secondary)]">
          {viewMode === 'pdf' ? (
            /* High-Fidelity PDF Document Viewport (Never blocked by iframe sandbox) */
            <div className="mx-auto flex flex-col items-center justify-center space-y-6">
              {showAllPages ? (
                /* Continuous 2-Page Document Flow */
                <div className="w-full space-y-6" style={{ maxWidth: `${Math.round(780 * (zoomLevel / 100))}px` }}>
                  {currentConfig.pages.map((pageImg, idx) => (
                    <div
                      key={pageImg}
                      className="group relative overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-white shadow-2xl transition-transform"
                    >
                      <div className="flex items-center justify-between border-b border-slate-200 bg-slate-100/90 px-4 py-1.5 font-mono text-[11px] text-slate-600">
                        <span className="font-semibold text-slate-700">
                          {currentConfig.label} — Page {idx + 1} of 2
                        </span>
                        <span>A4 · Vector 200 DPI</span>
                      </div>
                      <img
                        src={pageImg}
                        alt={`${currentConfig.label} Page ${idx + 1}`}
                        className="block h-auto w-full object-contain"
                        loading={idx === 0 ? 'eager' : 'lazy'}
                      />
                    </div>
                  ))}
                </div>
              ) : (
                /* Single Page Paginated Mode */
                <div
                  className="relative w-full overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-white shadow-2xl"
                  style={{ maxWidth: `${Math.round(780 * (zoomLevel / 100))}px` }}
                >
                  <div className="flex items-center justify-between border-b border-slate-200 bg-slate-100/90 px-4 py-1.5 font-mono text-[11px] text-slate-600">
                    <span className="font-semibold text-slate-700">
                      {currentConfig.label} — Page {currentPage} of 2
                    </span>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setCurrentPage(1)}
                        className={`rounded px-1.5 py-0.5 ${currentPage === 1 ? 'bg-slate-300 font-bold' : 'hover:bg-slate-200'}`}
                      >
                        P1
                      </button>
                      <button
                        type="button"
                        onClick={() => setCurrentPage(2)}
                        className={`rounded px-1.5 py-0.5 ${currentPage === 2 ? 'bg-slate-300 font-bold' : 'hover:bg-slate-200'}`}
                      >
                        P2
                      </button>
                    </div>
                  </div>
                  <img
                    src={currentConfig.pages[currentPage - 1]}
                    alt={`${currentConfig.label} Page ${currentPage}`}
                    className="block h-auto w-full object-contain"
                  />
                </div>
              )}
            </div>
          ) : (
            /* Executive Structured Summary Mode */
            <div className="space-y-4">
              <div className="grid grid-cols-1 gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] p-4 font-mono text-xs sm:grid-cols-2">
                <div>
                  <span className="text-[var(--text-muted)]">Role Focus: </span>
                  <span className="font-semibold text-[var(--text-primary)]">
                    {currentConfig.shortRole}
                  </span>
                </div>
                <div>
                  <span className="text-[var(--text-muted)]">Location: </span>
                  <span className="text-[var(--text-primary)]">{PORTFOLIO_PROFILE.location}</span>
                </div>
                <div>
                  <span className="text-[var(--text-muted)]">Email: </span>
                  <span className="font-semibold text-[var(--accent)]">
                    {PORTFOLIO_PROFILE.email}
                  </span>
                </div>
                <div>
                  <span className="text-[var(--text-muted)]">Phone: </span>
                  <span className="text-[var(--text-primary)]">{PORTFOLIO_PROFILE.phone}</span>
                </div>
              </div>

              <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] p-4">
                <p className="font-mono text-xs font-semibold text-[var(--accent)]">
                  Core Architectural &amp; Domain Highlights
                </p>
                <ul className="mt-3 space-y-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                  <li>
                    • <strong>15+ Years Enterprise Engineering:</strong> Delivering scalable web and
                    hybrid platforms across Digital Banking, Aviation, EdTech, and Global Enterprise.
                  </li>
                  <li>
                    • <strong>Frontend Stack:</strong> Angular (2–21), TypeScript 5, RxJS, Signals,
                    NgRx Signal Store, Nx Monorepos, Micro-Frontends, Design Systems, Three.js / WebGL.
                  </li>
                  <li>
                    • <strong>Demonstrated Track Record:</strong> Sogeti Netherlands (+35% productivity,
                    +40% stakeholder satisfaction), TCS (+60% performance lift, -75% regression time,
                    3D WebGL aviation maintenance).
                  </li>
                  <li>
                    • <strong>Quality &amp; AI Enablement:</strong> GitHub Copilot &amp; Prompt Engineering,
                    Playwright, Cypress, Cucumber BDD, WCAG 2.1/2.2 Accessibility, Azure DevOps CI/CD.
                  </li>
                  <li>
                    • <strong>Education &amp; Communication:</strong> B.Tech in Computer Science &amp;
                    Engineering (UPTU India, 2007–2011) · English (Fluent), Hindi (Native).
                  </li>
                </ul>
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer: Action CTAs */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-subtle)] bg-[var(--bg-surface-muted)]/90 px-4 py-3 sm:px-6">
          <a
            href={activePdfUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[var(--accent)] hover:underline"
          >
            <ExternalLink className="h-3.5 w-3.5" />
            <span>Open PDF in New Tab</span>
          </a>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-[var(--border-subtle)] px-4 py-2 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
            >
              Close
            </button>

            <a
              href={activePdfUrl}
              download={activeFilename}
              onClick={handleDownload}
              className="hud-btn-primary inline-flex items-center gap-2 rounded-lg px-5 py-2.5 text-xs font-semibold shadow-lg"
            >
              {isDownloading ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : downloaded ? (
                <Check className="h-4 w-4" />
              ) : (
                <Download className="h-4 w-4" />
              )}
              <span>
                {isDownloading
                  ? 'Downloading PDF...'
                  : downloaded
                    ? 'CV Downloaded'
                    : 'Download Full PDF CV'}
              </span>
              <FileText className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
