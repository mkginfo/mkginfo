import React, { useEffect, useState } from 'react';
import {
  Award,
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  Download,
  ExternalLink,
  Eye,
  FileText,
  GraduationCap,
  Layers,
  Linkedin,
  Loader2,
  Mail,
  MapPin,
  Maximize2,
  Phone,
  Printer,
  Sparkles,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { PORTFOLIO_PROFILE } from '../data/portfolioData';

interface CvModalProps {
  isOpen: boolean;
  onClose: () => void;
  onTriggerDownloadToast: (edition: 'standard' | 'manager' | 'detailed' | 'infographic') => void;
  defaultEdition?: 'standard' | 'manager' | 'detailed' | 'infographic';
  defaultTab?: 'pdf' | 'infographic' | 'interactive';
}

const CV_PDF_EDITIONS = {
  standard: {
    pdfPath: '/assets/cv/Mohit_Kumar_Gupta_Standard_Senior_Lead_Frontend_CV_fbf1518f.pdf',
    filename: 'Mohit_Kumar_Gupta_Standard_Senior_Lead_Frontend_CV_fbf1518f.pdf',
    label: 'Senior / Lead Front-End CV',
    shortRole: 'Senior / Lead Front-End Engineer | Frontend Architect',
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
  detailed: {
    pdfPath: '/assets/cv/Mohit_Kumar_Gupta_Detailed_Master_CV.pdf',
    filename: 'Mohit_Kumar_Gupta_Detailed_Master_CV.pdf',
    label: 'Detailed Master CV (6 Pages)',
    shortRole: 'Expert Frontend Developer & Architect (Complete Dossier)',
    pages: [
      '/assets/cv/detailed_preview/cv_page_1.png',
      '/assets/cv/detailed_preview/cv_page_2.png',
      '/assets/cv/detailed_preview/cv_page_3.png',
      '/assets/cv/detailed_preview/cv_page_4.png',
      '/assets/cv/detailed_preview/cv_page_5.png',
      '/assets/cv/detailed_preview/cv_page_6.png',
    ],
  },
} as const;

const INFOGRAPHIC_RESUME_EDITIONS = [
  {
    id: 'architecture',
    label: 'Architecture & Scalable Systems',
    shortTitle: 'Core Architecture Infographic',
    filename: 'Mohit_Kumar_Gupta_Infographic_Resume.png',
    src: '/assets/cv/Mohit_Kumar_Gupta_Infographic_Resume.png',
    headline: '15+ Years Enterprise Technology · Architecture, AI & Continuous Innovation',
    description:
      'Executive visual summary detailing front-end architecture, AI-driven engineering, WCAG accessibility, continuous delivery, and full technology universe.',
  },
  {
    id: 'leadership',
    label: 'Tech Leadership & Innovation',
    shortTitle: 'Leadership Infographic',
    filename: 'Mohit_Kumar_Gupta_Leadership_Infographic_Resume.png',
    src: '/assets/cv/Mohit_Kumar_Gupta_Leadership_Infographic_Resume.png',
    headline: 'Engineering Leadership · Cross-Functional Governance & Center of Excellence',
    description:
      'Visual breakdown of technical strategy, team mentoring, pull-request governance, agile excellence, and enterprise CoE delivery.',
  },
  {
    id: 'journey',
    label: 'Career Journey Roadmap',
    shortTitle: 'Career Lanyard Poster',
    filename: 'Mohit_Kumar_Gupta_Career_Journey_Infographic.png',
    src: '/assets/cv/Mohit_Kumar_Gupta_Career_Journey_Infographic.png',
    headline: 'Career Journey & Proven Track Record · From Junior to Frontend Architect',
    description:
      'Verified progression through MagicSoftware, DELL, TCS, and Sogeti Netherlands, highlighting continuous innovation and impact.',
  },
] as const;

export const CvModal: React.FC<CvModalProps> = ({
  isOpen,
  onClose,
  onTriggerDownloadToast,
  defaultEdition = 'standard',
  defaultTab,
}) => {
  const [downloaded, setDownloaded] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);
  const [viewMode, setViewMode] = useState<'infographic' | 'pdf' | 'interactive'>(
    defaultTab ?? (defaultEdition === 'infographic' ? 'infographic' : 'pdf')
  );
  const [cvEdition, setCvEdition] = useState<'standard' | 'manager' | 'detailed'>(
    defaultEdition === 'manager'
      ? 'manager'
      : defaultEdition === 'infographic'
        ? 'standard'
        : (defaultEdition as any) === 'detailed'
          ? 'detailed'
          : 'standard'
  );
  const [activeInfographicId, setActiveInfographicId] = useState<string>('architecture');
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [showAllPages, setShowAllPages] = useState<boolean>(true);
  const [zoomLevel, setZoomLevel] = useState<number>(100);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [fullscreenInfographic, setFullscreenInfographic] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen) {
      if (defaultEdition === 'infographic') {
        setViewMode('infographic');
      } else if (defaultEdition === 'manager') {
        setCvEdition('manager');
        if (defaultTab) setViewMode(defaultTab);
      } else {
        setCvEdition('standard');
        if (defaultTab) setViewMode(defaultTab);
      }
      setCurrentPage(1);
    }
  }, [isOpen, defaultEdition, defaultTab]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (fullscreenInfographic) {
          setFullscreenInfographic(null);
        } else {
          onClose();
        }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose, fullscreenInfographic]);

  if (!isOpen) return null;

  const currentPdfConfig = CV_PDF_EDITIONS[cvEdition];
  const activeInfographic =
    INFOGRAPHIC_RESUME_EDITIONS.find((item) => item.id === activeInfographicId) ??
    INFOGRAPHIC_RESUME_EDITIONS[0];

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PORTFOLIO_PROFILE.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // fallback
    }
  };

  const handleDownloadPdf = async (e?: React.MouseEvent) => {
    if (e) e.preventDefault();
    if (isDownloading) return;

    setIsDownloading(true);
    try {
      const response = await fetch(currentPdfConfig.pdfPath, { cache: 'no-cache' });
      if (response.ok) {
        const blob = await response.blob();
        const blobUrl = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = blobUrl;
        link.download = currentPdfConfig.filename;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        setTimeout(() => URL.revokeObjectURL(blobUrl), 2000);
      } else {
        const link = document.createElement('a');
        link.href = currentPdfConfig.pdfPath;
        link.download = currentPdfConfig.filename;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      }

      setDownloaded(true);
      onTriggerDownloadToast(cvEdition);
      setTimeout(() => setDownloaded(false), 2400);
    } catch {
      const link = document.createElement('a');
      link.href = currentPdfConfig.pdfPath;
      link.download = currentPdfConfig.filename;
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

  const handleDownloadInfographic = async (e?: React.MouseEvent) => {
    if (e) e.preventDefault();
    if (isDownloading) return;

    setIsDownloading(true);
    try {
      const response = await fetch(activeInfographic.src, { cache: 'no-cache' });
      if (response.ok) {
        const blob = await response.blob();
        const blobUrl = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = blobUrl;
        link.download = activeInfographic.filename;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        setTimeout(() => URL.revokeObjectURL(blobUrl), 2000);
      } else {
        const link = document.createElement('a');
        link.href = activeInfographic.src;
        link.download = activeInfographic.filename;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      }

      setDownloaded(true);
      onTriggerDownloadToast('infographic');
      setTimeout(() => setDownloaded(false), 2400);
    } catch {
      const link = document.createElement('a');
      link.href = activeInfographic.src;
      link.download = activeInfographic.filename;
      link.target = '_blank';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      setDownloaded(true);
      onTriggerDownloadToast('infographic');
      setTimeout(() => setDownloaded(false), 2400);
    } finally {
      setIsDownloading(false);
    }
  };

  const handlePrint = async (e?: React.MouseEvent) => {
    if (e) e.preventDefault();
    // 1. Download official print-ready PDF so the file is guaranteed saved
    await handleDownloadPdf();

    // 2. Also attempt window.print() if supported by browser/frame
    try {
      window.print();
    } catch {
      // Gracefully handled if browser sandbox restricts print dialog in iframe
    }
  };

  const handleZoomIn = () => setZoomLevel((z) => Math.min(z + 20, 160));
  const handleZoomOut = () => setZoomLevel((z) => Math.max(z - 20, 70));
  const handleResetZoom = () => setZoomLevel(100);

  return (
    <>
      <div
        className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-2 sm:p-4 backdrop-blur-md print:hidden"
        role="dialog"
        aria-modal="true"
        aria-labelledby="cv-dossier-title"
        onClick={onClose}
      >
        <div
          className="theme-card hud-reticle flex max-h-[94vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl text-[var(--text-primary)] shadow-2xl"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Modal Header */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-subtle)] bg-[var(--bg-surface-muted)]/80 px-4 py-3 sm:px-6 sm:py-3.5 backdrop-blur-sm">
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-[var(--accent)] shadow-[0_0_8px_var(--glow-primary)]" />
                <p className="font-mono text-xs font-semibold text-[var(--metric-accent)]">
                  Professional Curriculum Vitae &amp; Visual Resume
                </p>
              </div>
              <h2
                id="cv-dossier-title"
                className="mt-0.5 truncate text-base font-bold text-[var(--text-primary)] sm:text-lg"
              >
                {PORTFOLIO_PROFILE.name} —{' '}
                {viewMode === 'infographic'
                  ? 'Infographic Resume'
                  : viewMode === 'interactive'
                    ? 'Interactive Digital CV'
                    : currentPdfConfig.label}
              </h2>
            </div>

            <div className="flex items-center gap-2">
              {/* 3 Primary View Mode Tabs */}
              <div className="inline-flex rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-0.5 font-mono text-[11px]">
                <button
                  type="button"
                  onClick={() => setViewMode('infographic')}
                  className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 transition-all ${
                    viewMode === 'infographic'
                      ? 'hud-pill-active font-semibold'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  <Sparkles className="h-3.5 w-3.5 text-[var(--accent)]" />
                  <span>Infographic Resume</span>
                </button>

                <button
                  type="button"
                  onClick={() => setViewMode('pdf')}
                  className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 transition-all ${
                    viewMode === 'pdf'
                      ? 'hud-pill-active font-semibold'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  <FileText className="h-3.5 w-3.5" />
                  <span>ATS PDF Preview</span>
                </button>

                <button
                  type="button"
                  onClick={() => setViewMode('interactive')}
                  className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 transition-all ${
                    viewMode === 'interactive'
                      ? 'hud-pill-active font-semibold'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  <Award className="h-3.5 w-3.5" />
                  <span>Interactive CV</span>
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

          {/* Sub-Header Toolbar based on active View Mode */}
          <div className="flex flex-wrap items-center justify-between gap-2.5 border-b border-[var(--border-subtle)] bg-[var(--bg-surface)]/90 px-4 py-2.5 sm:px-6">
            {viewMode === 'infographic' ? (
              /* Infographic Perspective Tabs */
              <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
                <span className="text-[var(--text-muted)]">Perspective:</span>
                <div className="inline-flex flex-wrap gap-1 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] p-0.5">
                  {INFOGRAPHIC_RESUME_EDITIONS.map((item) => {
                    const active = activeInfographicId === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setActiveInfographicId(item.id)}
                        className={`rounded-md px-2.5 py-1 text-[11px] font-medium transition-all ${
                          active
                            ? 'hud-pill-active font-semibold'
                            : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                        }`}
                      >
                        {item.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            ) : viewMode === 'pdf' ? (
              /* PDF Edition Switcher */
              <div className="flex items-center gap-2 font-mono text-xs">
                <span className="text-[var(--text-muted)]">PDF Edition:</span>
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
                  <button
                    type="button"
                    onClick={() => {
                      setCvEdition('detailed');
                      setCurrentPage(1);
                    }}
                    className={`rounded-md px-2.5 py-1 text-[11px] font-medium transition-all ${
                      cvEdition === 'detailed'
                        ? 'bg-[var(--metric-accent)] font-semibold text-white shadow-[0_0_12px_var(--glow-primary)]'
                        : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    Detailed Master (6 Pages)
                  </button>
                </div>
              </div>
            ) : (
              /* Interactive Resume Quick Info */
              <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-[var(--text-muted)]">
                <span className="font-semibold text-[var(--accent)]">
                  Complete 15+ Year Career Record
                </span>
                <span>·</span>
                <span>Print &amp; PDF Export Ready</span>
              </div>
            )}

            {/* Document Controls (Zoom & Page Toggles) */}
            <div className="flex flex-wrap items-center gap-2 font-mono text-[11px]">
              {viewMode === 'pdf' && (
                <>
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
                </>
              )}

              {/* Shared Zoom Controls */}
              {viewMode !== 'interactive' && (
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
              )}

              {viewMode === 'interactive' && (
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handlePrint}
                    className="hud-btn-primary inline-flex items-center gap-1.5 rounded-lg px-3 py-1 font-mono text-[11px] font-semibold text-[var(--accent-contrast)] shadow-md"
                  >
                    {isDownloading ? (
                      <Loader2 className="h-3.5 w-3.5 animate-spin" />
                    ) : downloaded ? (
                      <Check className="h-3.5 w-3.5" />
                    ) : (
                      <Printer className="h-3.5 w-3.5" />
                    )}
                    <span>
                      {isDownloading
                        ? 'Preparing PDF...'
                        : downloaded
                          ? 'PDF Saved!'
                          : 'Print / Save PDF'}
                    </span>
                  </button>

                  <a
                    href={currentPdfConfig.pdfPath}
                    download={currentPdfConfig.filename}
                    onClick={handleDownloadPdf}
                    className="hidden sm:inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] px-2.5 py-1 font-mono text-[11px] font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--accent)]"
                  >
                    <Download className="h-3 w-3 text-[var(--accent)]" />
                    <span>Download Vector PDF</span>
                  </a>
                </div>
              )}
            </div>
          </div>

          {/* Modal Main Viewport */}
          <div className="flex-1 overflow-y-auto bg-[var(--bg-canvas)]/60 p-4 sm:p-6 text-sm text-[var(--text-secondary)]">
            {/* ==============================================================
                TAB 1: INFOGRAPHIC RESUME
                ============================================================== */}
            {viewMode === 'infographic' && (
              <div className="mx-auto flex flex-col items-center justify-center space-y-4">
                {/* Headline Bar */}
                <div className="w-full max-w-4xl rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)]/80 p-3 sm:p-4">
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <p className="font-mono text-xs font-semibold text-[var(--accent)]">
                        {activeInfographic.headline}
                      </p>
                      <p className="mt-0.5 text-xs text-[var(--text-secondary)]">
                        {activeInfographic.description}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setFullscreenInfographic(activeInfographic.src)}
                      className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 py-1.5 font-mono text-xs font-semibold text-[var(--accent)] hover:border-[var(--accent)] self-start sm:self-auto"
                    >
                      <Maximize2 className="h-3.5 w-3.5" />
                      <span>Fullscreen Lightbox</span>
                    </button>
                  </div>
                </div>

                {/* Main Infographic Canvas with Reticle Framing */}
                <div
                  className="hud-reticle cyber-glow-card relative w-full overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[#040817] p-2 sm:p-3 shadow-2xl transition-all"
                  style={{ maxWidth: `${Math.round(920 * (zoomLevel / 100))}px` }}
                >
                  <button
                    type="button"
                    onClick={() => setFullscreenInfographic(activeInfographic.src)}
                    className="group relative block w-full cursor-zoom-in text-left"
                    aria-label={`Open ${activeInfographic.label} in full screen lightbox`}
                  >
                    <img
                      src={activeInfographic.src}
                      alt={activeInfographic.label}
                      className="block h-auto w-full rounded-xl object-contain transition-transform duration-300 group-hover:scale-[1.01]"
                    />
                    <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-md border border-cyan-400/40 bg-slate-950/80 px-2.5 py-1 font-mono text-[11px] font-semibold text-cyan-200 backdrop-blur-sm">
                      <Maximize2 className="h-3 w-3" />
                      <span>Click to Enlarge</span>
                    </span>
                  </button>
                </div>
              </div>
            )}

            {/* ==============================================================
                TAB 2: ATS PDF PREVIEW
                ============================================================== */}
            {viewMode === 'pdf' && (
              <div className="mx-auto flex flex-col items-center justify-center space-y-6">
                {showAllPages ? (
                  <div
                    className="w-full space-y-6"
                    style={{ maxWidth: `${Math.round(800 * (zoomLevel / 100))}px` }}
                  >
                    {currentPdfConfig.pages.map((pageImg, idx) => (
                      <div
                        key={pageImg}
                        className="group relative overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-white shadow-2xl transition-transform"
                      >
                        <div className="flex items-center justify-between border-b border-slate-200 bg-slate-100/90 px-4 py-1.5 font-mono text-[11px] text-slate-600">
                          <span className="font-semibold text-slate-700">
                            {currentPdfConfig.label} — Page {idx + 1} of 2
                          </span>
                          <span>A4 · Vector 200 DPI</span>
                        </div>
                        <img
                          src={pageImg}
                          alt={`${currentPdfConfig.label} Page ${idx + 1}`}
                          className="block h-auto w-full object-contain"
                          loading={idx === 0 ? 'eager' : 'lazy'}
                        />
                      </div>
                    ))}
                  </div>
                ) : (
                  <div
                    className="relative w-full overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-white shadow-2xl"
                    style={{ maxWidth: `${Math.round(800 * (zoomLevel / 100))}px` }}
                  >
                    <div className="flex items-center justify-between border-b border-slate-200 bg-slate-100/90 px-4 py-1.5 font-mono text-[11px] text-slate-600">
                      <span className="font-semibold text-slate-700">
                        {currentPdfConfig.label} — Page {currentPage} of 2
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
                      src={currentPdfConfig.pages[currentPage - 1]}
                      alt={`${currentPdfConfig.label} Page ${currentPage}`}
                      className="block h-auto w-full object-contain"
                    />
                  </div>
                )}
              </div>
            )}

            {/* ==============================================================
                TAB 3: INTERACTIVE DIGITAL CV
                ============================================================== */}
            {viewMode === 'interactive' && (
              <div className="mx-auto max-w-4xl space-y-6">
                {/* Executive Profile Card */}
                <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] p-5 sm:p-6">
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <h3 className="font-display text-2xl font-bold text-[var(--text-primary)]">
                        {PORTFOLIO_PROFILE.name}
                      </h3>
                      <p className="mt-1 font-mono text-sm font-semibold text-[var(--accent)]">
                        Senior / Lead Front-End Engineer | Frontend Architect
                      </p>
                      <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                        {PORTFOLIO_PROFILE.heroSupporting}
                      </p>
                    </div>

                    <div className="flex flex-col gap-1.5 shrink-0 font-mono text-xs text-[var(--text-secondary)]">
                      <div className="flex items-center gap-2">
                        <MapPin className="h-3.5 w-3.5 text-[var(--accent)]" />
                        <span>{PORTFOLIO_PROFILE.location}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Phone className="h-3.5 w-3.5 text-[var(--metric-accent)]" />
                        <a href={`tel:${PORTFOLIO_PROFILE.phone}`} className="hover:underline">
                          {PORTFOLIO_PROFILE.phone}
                        </a>
                      </div>
                      <div className="flex items-center gap-2">
                        <Mail className="h-3.5 w-3.5 text-[var(--accent-secondary)]" />
                        <a href={`mailto:${PORTFOLIO_PROFILE.email}`} className="hover:underline">
                          {PORTFOLIO_PROFILE.email}
                        </a>
                        <button
                          type="button"
                          onClick={handleCopyEmail}
                          className="ml-1 text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                          title="Copy email"
                        >
                          {copiedEmail ? (
                            <Check className="h-3 w-3 text-emerald-400" />
                          ) : (
                            <Copy className="h-3 w-3" />
                          )}
                        </button>
                      </div>
                      <div className="flex items-center gap-2">
                        <Linkedin className="h-3.5 w-3.5 text-blue-400" />
                        <a
                          href={PORTFOLIO_PROFILE.linkedin}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="hover:underline"
                        >
                          linkedin.com/in/mkglooks
                        </a>
                      </div>
                    </div>
                  </div>

                  {/* Verified Impact Metrics Strip */}
                  <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-5 border-t border-[var(--border-subtle)] pt-4 font-mono">
                    <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3">
                      <p className="text-lg font-bold text-[var(--accent)]">15+ Years</p>
                      <p className="text-[11px] text-[var(--text-muted)]">Enterprise Tech</p>
                    </div>
                    <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3">
                      <p className="text-lg font-bold text-[var(--accent-secondary)]">8+ Years</p>
                      <p className="text-[11px] text-[var(--text-muted)]">Digital Banking</p>
                    </div>
                    <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3">
                      <p className="text-lg font-bold text-[var(--metric-accent)]">4+ Years</p>
                      <p className="text-[11px] text-[var(--text-muted)]">Aviation 3D</p>
                    </div>
                    <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3">
                      <p className="text-lg font-bold text-[var(--accent)]">+60%</p>
                      <p className="text-[11px] text-[var(--text-muted)]">Performance Lift</p>
                    </div>
                    <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3">
                      <p className="text-lg font-bold text-[var(--metric-accent)]">-75%</p>
                      <p className="text-[11px] text-[var(--text-muted)]">Regression Time</p>
                    </div>
                  </div>
                </div>

                {/* Core Competencies Matrix */}
                <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] p-5 sm:p-6">
                  <h4 className="font-mono text-xs font-semibold text-[var(--accent)]">
                    Core Technical Arsenal &amp; Architecture
                  </h4>
                  <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div className="space-y-1 text-xs">
                      <p className="font-semibold text-[var(--text-primary)]">
                        Frontend &amp; State Architecture
                      </p>
                      <p className="text-[var(--text-secondary)]">
                        Angular (2–21), TypeScript 5, Signals, NgRx Signal Store, RxJS, React,
                        Vue.js, Nx Monorepos, Micro-Frontends, Reusable Design Systems.
                      </p>
                    </div>
                    <div className="space-y-1 text-xs">
                      <p className="font-semibold text-[var(--text-primary)]">
                        AI-Assisted Engineering
                      </p>
                      <p className="text-[var(--text-secondary)]">
                        GitHub Copilot &amp; Copilot Agents, Structured Prompt Engineering,
                        AI-driven code refactoring, automated test generation, PR governance.
                      </p>
                    </div>
                    <div className="space-y-1 text-xs">
                      <p className="font-semibold text-[var(--text-primary)]">
                        Testing &amp; Quality Automation
                      </p>
                      <p className="text-[var(--text-secondary)]">
                        Playwright, Cypress, Cucumber BDD, Jest, Vitest, Jasmine, Karma, WebdriverIO,
                        end-to-end regression pipelines.
                      </p>
                    </div>
                    <div className="space-y-1 text-xs">
                      <p className="font-semibold text-[var(--text-primary)]">
                        UX, 3D &amp; Accessibility Compliance
                      </p>
                      <p className="text-[var(--text-secondary)]">
                        WCAG 2.1 / 2.2 AA Compliance, Semantic HTML, ARIA, Three.js / WebGL, Google
                        Analytics, Event Measurement, Feature Flags.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Chronological Employer History */}
                <div className="space-y-4">
                  <h4 className="font-mono text-xs font-semibold text-[var(--accent)]">
                    Verified Professional Experience
                  </h4>

                  {/* Sogeti */}
                  <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] p-5">
                    <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                      <div>
                        <h5 className="font-display text-base font-bold text-[var(--text-primary)]">
                          Expert Front-End Developer &amp; Technical Lead
                        </h5>
                        <p className="font-mono text-xs font-semibold text-[var(--accent)]">
                          Sogeti Netherlands B.V. · Netherlands
                        </p>
                      </div>
                      <span className="font-mono text-xs text-[var(--text-muted)]">
                        Sep 2023 – Present
                      </span>
                    </div>
                    <p className="mt-1 font-mono text-[11px] text-[var(--metric-accent)]">
                      Digital Banking Consumer &amp; Commercial Portals
                    </p>
                    <ul className="mt-3 space-y-1.5 text-xs text-[var(--text-secondary)]">
                      <li>
                        • Architect and deliver customer-facing commercial journeys within an
                        Angular / Nx monorepo utilizing TypeScript, RxJS, and Signals.
                      </li>
                      <li>
                        • Engineered reusable KVK (Dutch Chamber of Commerce) company search and API
                        integrations, including automated test coverage.
                      </li>
                      <li>
                        • Delivered public commercial onboarding, authorized-signatory,
                        extra-cardholder, SSO, and chargeback flows with strict WCAG 2.1/2.2 AA
                        standards.
                      </li>
                      <li>
                        • Lead pull-request governance, Azure DevOps pipelines, and embedded GitHub
                        Copilot into daily team engineering practices.
                      </li>
                    </ul>
                  </div>

                  {/* TCS */}
                  <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] p-5">
                    <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                      <div>
                        <h5 className="font-display text-base font-bold text-[var(--text-primary)]">
                          Assistant Consultant – Lead Front-End Developer
                        </h5>
                        <p className="font-mono text-xs font-semibold text-[var(--accent)]">
                          Tata Consultancy Services (TCS) · Netherlands
                        </p>
                      </div>
                      <span className="font-mono text-xs text-[var(--text-muted)]">
                        May 2016 – Aug 2023
                      </span>
                    </div>
                    <p className="mt-1 font-mono text-[11px] text-[var(--metric-accent)]">
                      Digital Banking &amp; Aviation Maintenance Platforms
                    </p>
                    <ul className="mt-3 space-y-1.5 text-xs text-[var(--text-secondary)]">
                      <li>
                        • <strong>Digital Banking Investment:</strong> Engineered digital self-investment
                        journeys supporting browser and native mobile apps using Angular, reusable UI
                        components, micro-frontends, and REST APIs.
                      </li>
                      <li>
                        • <strong>3D Aviation Engineering:</strong> Contributed to real-time iPad
                        maintenance apps using Angular, React, Ionic, sockets, and Three.js / WebGL.
                      </li>
                      <li>
                        • <strong>Performance &amp; Testing:</strong> Modernized legacy architecture
                        achieving a reported 60% performance boost and built Cucumber BDD test suites
                        cutting regression testing time by up to 75%.
                      </li>
                    </ul>
                  </div>

                  {/* Magic Software */}
                  <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] p-5">
                    <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                      <div>
                        <h5 className="font-display text-base font-bold text-[var(--text-primary)]">
                          IT Analyst – Front-End Developer
                        </h5>
                        <p className="font-mono text-xs font-semibold text-[var(--accent)]">
                          Magic Software Private Limited · India
                        </p>
                      </div>
                      <span className="font-mono text-xs text-[var(--text-muted)]">
                        Aug 2014 – May 2016
                      </span>
                    </div>
                    <p className="mt-1 font-mono text-[11px] text-[var(--metric-accent)]">
                      Education Technology &amp; Digital Publishing
                    </p>
                    <ul className="mt-3 space-y-1.5 text-xs text-[var(--text-secondary)]">
                      <li>
                        • Developed responsive web applications, administration portals, and an ePub
                        Reader Chrome extension applying mobile-first design principles.
                      </li>
                      <li>
                        • Refactored legacy architecture, improving code maintainability and decreasing
                        deployment cycle time by 41%.
                      </li>
                    </ul>
                  </div>

                  {/* Dell */}
                  <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] p-5">
                    <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                      <div>
                        <h5 className="font-display text-base font-bold text-[var(--text-primary)]">
                          Senior Associate Developer
                        </h5>
                        <p className="font-mono text-xs font-semibold text-[var(--accent)]">
                          Dell International Services · India
                        </p>
                      </div>
                      <span className="font-mono text-xs text-[var(--text-muted)]">
                        Jan 2013 – Aug 2014
                      </span>
                    </div>
                    <p className="mt-1 font-mono text-[11px] text-[var(--metric-accent)]">
                      Center of Excellence (COE) &amp; Client Solutions · Dell Champion &amp; Bronze
                      Awards
                    </p>
                    <ul className="mt-3 space-y-1.5 text-xs text-[var(--text-secondary)]">
                      <li>
                        • Built reusable UI component libraries (40+ UI components and 25+ customizable
                        controls) and developed 15+ single-page application proofs-of-concept.
                      </li>
                      <li>
                        • Honored with both the Dell Champion Award and Dell Bronze Award in 2014 for
                        exceptional technical delivery.
                      </li>
                    </ul>
                  </div>

                  {/* Elite Coders */}
                  <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] p-5">
                    <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                      <div>
                        <h5 className="font-display text-base font-bold text-[var(--text-primary)]">
                          Software Developer
                        </h5>
                        <p className="font-mono text-xs font-semibold text-[var(--accent)]">
                          Elite Coders Software Technologies · India
                        </p>
                      </div>
                      <span className="font-mono text-xs text-[var(--text-muted)]">
                        Aug 2011 – Dec 2012
                      </span>
                    </div>
                    <p className="mt-1 font-mono text-[11px] text-[var(--metric-accent)]">
                      Global Enterprise Performance Engineering
                    </p>
                    <ul className="mt-3 space-y-1.5 text-xs text-[var(--text-secondary)]">
                      <li>
                        • Diagnosed and resolved JavaScript performance bottlenecks for global
                        enterprise platforms.
                      </li>
                    </ul>
                  </div>
                </div>

                {/* Education & Credentials */}
                <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] p-5">
                  <div className="flex items-start gap-3">
                    <div className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[var(--metric-accent)]/35 bg-[var(--metric-soft)] text-[var(--metric-accent)]">
                      <GraduationCap className="h-4 w-4" />
                    </div>
                    <div>
                      <h5 className="font-display text-sm font-bold text-[var(--text-primary)]">
                        Bachelor of Technology (B.Tech) in Computer Science &amp; Engineering
                      </h5>
                      <p className="mt-0.5 text-xs text-[var(--text-muted)]">
                        Sunder Deep Engineering College (UPTU India) · 2007–2011
                      </p>
                      <p className="mt-2 text-xs text-[var(--text-secondary)]">
                        <strong>Languages:</strong> English (Fluent) · Hindi (Native)
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Modal Footer: Action CTAs */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-subtle)] bg-[var(--bg-surface-muted)]/90 px-4 py-3 sm:px-6">
            <div className="flex flex-wrap items-center gap-3">
              {viewMode === 'infographic' ? (
                <button
                  type="button"
                  onClick={() => setFullscreenInfographic(activeInfographic.src)}
                  className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[var(--accent)] hover:underline"
                >
                  <Eye className="h-3.5 w-3.5" />
                  <span>Enlarge Fullscreen</span>
                </button>
              ) : (
                <a
                  href={currentPdfConfig.pdfPath}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[var(--accent)] hover:underline"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  <span>Open PDF in New Tab</span>
                </a>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onClose}
                className="rounded-lg border border-[var(--border-subtle)] px-4 py-2 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
              >
                Close
              </button>

              {viewMode === 'infographic' ? (
                <a
                  href={activeInfographic.src}
                  download={activeInfographic.filename}
                  onClick={handleDownloadInfographic}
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
                      ? 'Downloading Infographic...'
                      : downloaded
                        ? 'Infographic Saved'
                        : 'Download Infographic Resume'}
                  </span>
                  <Sparkles className="h-3.5 w-3.5" />
                </a>
              ) : (
                <a
                  href={currentPdfConfig.pdfPath}
                  download={currentPdfConfig.filename}
                  onClick={handleDownloadPdf}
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
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Fullscreen Lightbox for Infographic Resume */}
      {fullscreenInfographic && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Fullscreen Infographic Resume Viewer"
          onClick={() => setFullscreenInfographic(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/95 p-3 sm:p-6 backdrop-blur-md"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="hud-reticle relative flex max-h-[96vh] w-full max-w-6xl flex-col overflow-hidden rounded-2xl border border-cyan-400/40 bg-[#040817] shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-cyan-500/20 bg-slate-950/90 px-4 py-3 sm:px-6">
              <div className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-cyan-400" />
                <p className="font-mono text-xs font-semibold text-slate-100 sm:text-sm">
                  {activeInfographic.label} · High-Resolution Infographic Resume
                </p>
              </div>
              <button
                type="button"
                onClick={() => setFullscreenInfographic(null)}
                aria-label="Close fullscreen infographic viewer"
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-700 bg-slate-900 text-slate-200 transition-colors hover:border-cyan-400 hover:text-cyan-300"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="flex items-center justify-center overflow-auto p-2 sm:p-4">
              <img
                src={fullscreenInfographic}
                alt="Fullscreen Infographic Resume"
                className="mx-auto block h-auto max-h-[84vh] w-auto max-w-full rounded-xl object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
};
