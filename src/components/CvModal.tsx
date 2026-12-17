import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Check, Download, ExternalLink, Eye, FileText, Loader2, X } from 'lucide-react';
import { PORTFOLIO_PROFILE } from '../data/portfolioData';

interface CvModalProps {
  isOpen: boolean;
  onClose: () => void;
  onTriggerDownloadToast: (edition: 'standard' | 'manager') => void;
  defaultEdition?: 'standard' | 'manager';
}

const STANDARD_PDF_FILENAME = 'Mohit_Kumar_Gupta_Standard_Senior_Lead_Frontend_CV_fbf1518f.pdf';
const MANAGER_PDF_FILENAME = 'Mohit_Kumar_Gupta_Frontend_Manager_Engineering_Lead_CV_f57e8991.pdf';

function isPdfBuffer(buffer: ArrayBuffer): boolean {
  if (buffer.byteLength < 5) return false;
  const header = new Uint8Array(buffer, 0, 5);
  // "%PDF-"
  return (
    header[0] === 0x25 &&
    header[1] === 0x50 &&
    header[2] === 0x44 &&
    header[3] === 0x46 &&
    header[4] === 0x2d
  );
}

async function fetchVerifiedPdfBlobUrl(urls: string[]): Promise<string> {
  let lastError: Error | null = null;
  for (const url of urls) {
    try {
      const response = await fetch(url, {
        credentials: 'same-origin',
        cache: 'no-store',
      });
      if (!response.ok) {
        lastError = new Error(`HTTP ${response.status} for ${url}`);
        continue;
      }
      const buffer = await response.arrayBuffer();
      if (!isPdfBuffer(buffer)) {
        lastError = new Error(`Invalid PDF payload from ${url}`);
        continue;
      }
      const blob = new Blob([buffer], { type: 'application/pdf' });
      return URL.createObjectURL(blob);
    } catch (err) {
      lastError = err instanceof Error ? err : new Error('Failed to load PDF');
    }
  }
  throw lastError ?? new Error('Unable to load verified PDF');
}

export const CvModal: React.FC<CvModalProps> = ({
  isOpen,
  onClose,
  onTriggerDownloadToast,
  defaultEdition = 'standard',
}) => {
  const [downloaded, setDownloaded] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);
  const [viewMode, setViewMode] = useState<'summary' | 'pdf'>('summary');
  const [cvEdition, setCvEdition] = useState<'standard' | 'manager'>(defaultEdition);
  const [verifiedBlobUrl, setVerifiedBlobUrl] = useState<string | null>(null);
  const [pdfError, setPdfError] = useState<string | null>(null);
  const activeBlobUrlRef = useRef<string | null>(null);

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

  const activePdfUrl =
    cvEdition === 'manager' ? PORTFOLIO_PROFILE.cvManagerPdfPath : PORTFOLIO_PROFILE.cvPdfPath;
  const fallbackPdfUrl =
    cvEdition === 'manager'
      ? `/assets/aistudio/${MANAGER_PDF_FILENAME}`
      : `/assets/aistudio/${STANDARD_PDF_FILENAME}`;
  const activeFilename = cvEdition === 'manager' ? MANAGER_PDF_FILENAME : STANDARD_PDF_FILENAME;

  const ensurePdfBlobUrl = useCallback(async () => {
    const objectUrl = await fetchVerifiedPdfBlobUrl([activePdfUrl, fallbackPdfUrl]);
    if (activeBlobUrlRef.current && activeBlobUrlRef.current !== objectUrl) {
      URL.revokeObjectURL(activeBlobUrlRef.current);
    }
    activeBlobUrlRef.current = objectUrl;
    setVerifiedBlobUrl(objectUrl);
    setPdfError(null);
    return objectUrl;
  }, [activePdfUrl, fallbackPdfUrl]);

  useEffect(() => {
    if (!isOpen) {
      if (activeBlobUrlRef.current) {
        URL.revokeObjectURL(activeBlobUrlRef.current);
        activeBlobUrlRef.current = null;
      }
      setVerifiedBlobUrl(null);
      setPdfError(null);
      return;
    }

    let cancelled = false;
    setVerifiedBlobUrl(null);
    setPdfError(null);

    fetchVerifiedPdfBlobUrl([activePdfUrl, fallbackPdfUrl])
      .then((objectUrl) => {
        if (cancelled) {
          URL.revokeObjectURL(objectUrl);
          return;
        }
        if (activeBlobUrlRef.current) {
          URL.revokeObjectURL(activeBlobUrlRef.current);
        }
        activeBlobUrlRef.current = objectUrl;
        setVerifiedBlobUrl(objectUrl);
      })
      .catch(() => {
        if (!cancelled) {
          setPdfError('Direct preview unavailable; use Open PDF in New Tab or Download Full PDF CV.');
        }
      });

    return () => {
      cancelled = true;
    };
  }, [isOpen, activePdfUrl, fallbackPdfUrl]);

  if (!isOpen) return null;

  const previewUrl = verifiedBlobUrl ?? activePdfUrl;

  const triggerBlobDownload = (url: string, filename: string) => {
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleDownloadClick = async (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (verifiedBlobUrl) {
      setPdfError(null);
      setDownloaded(true);
      onTriggerDownloadToast(cvEdition);
      setTimeout(() => setDownloaded(false), 2400);
      return;
    }

    e.preventDefault();
    if (isDownloading) return;

    setPdfError(null);
    setIsDownloading(true);
    try {
      const blobUrl = await ensurePdfBlobUrl();
      triggerBlobDownload(blobUrl, activeFilename);
      setDownloaded(true);
      onTriggerDownloadToast(cvEdition);
      setTimeout(() => setDownloaded(false), 2400);
    } catch {
      setPdfError('Could not fetch the PDF binary directly. Try "Open PDF in New Tab".');
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-3 sm:p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cv-summary-title"
      onClick={onClose}
    >
      <div
        className="theme-card hud-reticle flex max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl text-[var(--text-primary)] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-subtle)] px-4 py-3 sm:px-6 sm:py-4">
          <div>
            <p className="font-mono text-xs font-semibold text-[var(--metric-accent)]">
              Official Curriculum Vitae
            </p>
            <h2
              id="cv-summary-title"
              className="text-base font-bold text-[var(--text-primary)] sm:text-lg"
            >
              {PORTFOLIO_PROFILE.name} — CV Dossier
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <div className="inline-flex rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] p-0.5 font-mono text-[11px]">
              <button
                type="button"
                onClick={() => setViewMode('summary')}
                className={`rounded-md px-2.5 py-1 sm:px-3 transition-all ${
                  viewMode === 'summary'
                    ? 'hud-pill-active font-semibold'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                Summary
              </button>
              <button
                type="button"
                onClick={() => setViewMode('pdf')}
                className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 sm:px-3 transition-all ${
                  viewMode === 'pdf'
                    ? 'hud-pill-active font-semibold'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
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
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] text-[var(--text-secondary)] hover:border-[var(--accent)] hover:text-[var(--text-primary)]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="flex-1 space-y-4 overflow-y-auto p-4 sm:p-6 text-sm text-[var(--text-secondary)]">
          {/* CV Edition Switcher */}
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] px-3.5 py-2.5">
            <span className="font-mono text-[11px] text-[var(--text-muted)]">CV Edition:</span>
            <div className="inline-flex flex-wrap gap-1.5 font-mono text-[11px]">
              <button
                type="button"
                onClick={() => setCvEdition('standard')}
                className={`rounded-lg border px-2.5 py-1 transition-colors ${
                  cvEdition === 'standard'
                    ? 'border-[var(--accent)] bg-[var(--accent-soft)] font-semibold text-[var(--accent)]'
                    : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)]'
                }`}
              >
                Senior / Lead Front-End CV
              </button>
              <button
                type="button"
                onClick={() => setCvEdition('manager')}
                className={`rounded-lg border px-2.5 py-1 transition-colors ${
                  cvEdition === 'manager'
                    ? 'border-[var(--accent-secondary)] bg-[var(--accent-secondary-soft)] font-semibold text-[var(--accent-secondary)]'
                    : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)]'
                }`}
              >
                Engineering Lead / Manager CV
              </button>
            </div>
          </div>

          {viewMode === 'summary' ? (
            <>
              <div className="grid grid-cols-1 gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] p-4 font-mono text-xs sm:grid-cols-2">
                <div>
                  <span className="text-[var(--text-muted)]">Role: </span>
                  <span className="font-semibold text-[var(--text-primary)]">
                    {cvEdition === 'manager'
                      ? 'Front-End Engineering Lead / Manager'
                      : 'Senior / Lead Front-End Engineer'}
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

              <ul className="space-y-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                <li>
                  • 15+ years delivering enterprise web &amp; hybrid platforms across Digital
                  Banking, Aviation, EdTech, and Global Enterprise.
                </li>
                <li>
                  • Angular (2–21), TypeScript 5, RxJS, Signals, NgRx Signal Store, Nx Monorepos,
                  Micro-Frontends, Design Systems, Three.js / WebGL.
                </li>
                <li>
                  • Sogeti Netherlands (+35% productivity, +40% stakeholder satisfaction), TCS (+60%
                  performance lift, -75% regression time, 3D WebGL aviation maintenance).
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
            <div className="overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-white">
              <iframe
                key={previewUrl}
                src={`${previewUrl}#view=FitH`}
                title="Mohit Kumar Gupta Curriculum Vitae PDF Preview"
                className="h-[280px] sm:h-[400px] w-full bg-white"
              />
            </div>
          )}

          {pdfError && (
            <p className="rounded-lg border border-amber-500/30 bg-amber-500/10 px-3 py-2 font-mono text-[11px] text-amber-300">
              {pdfError}
            </p>
          )}

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-subtle)] pt-4">
            <a
              href={previewUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-[var(--accent)] hover:underline"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              <span>Open PDF in New Tab</span>
            </a>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onClose}
                className="rounded-lg border border-[var(--border-subtle)] px-4 py-2 text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              >
                Close
              </button>
              <a
                href={previewUrl}
                download={activeFilename}
                onClick={handleDownloadClick}
                className="hud-btn-primary inline-flex items-center gap-2 rounded-lg px-5 py-2.5 text-xs font-semibold"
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
                    ? 'Preparing PDF...'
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
    </div>
  );
};
