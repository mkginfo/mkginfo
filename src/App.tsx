import React, { useEffect, useState } from 'react';
import {
  Accessibility,
  AlertCircle,
  ArrowRight,
  Bot,
  Box,
  BrainCircuit,
  Briefcase,
  Check,
  CheckCircle2,
  Compass,
  Copy,
  Cpu,
  Download,
  ExternalLink,
  Github,
  GraduationCap,
  Home,
  Landmark,
  Layers,
  Leaf,
  Linkedin,
  Loader2,
  Mail,
  MapPin,
  Maximize2,
  Menu,
  Moon,
  Network,
  Orbit,
  Phone,
  Plane,
  Printer,
  Radar,
  Search,
  Send,
  Share2,
  ShieldCheck,
  Sparkles,
  Sun,
  Users,
  X,
} from 'lucide-react';
import { AiTwinChat } from './components/AiTwinChat';
import { AiWorkflowStudio } from './components/AiWorkflowStudio';
import { Aircraft3DModal } from './components/Aircraft3DModal';
import architecturalWorkspaceHero from './assets/images/architectural_workspace_hero_1797346361375.jpg';
import extractedCyberBg from './assets/images/extracted_cyber_background_1797511099101.jpg';
import { EnergyWave } from './components/background/EnergyWave';
import { FuturisticBackground } from './components/background/FuturisticBackground';
import { GlassPanel } from './components/background/GlassPanel';
import { SectionDivider } from './components/background/SectionDivider';
import { CareerJourneyBadges } from './components/CareerJourneyBadges';
import { CaseStudyBlueprintModal } from './components/CaseStudyBlueprintModal';
import { CommandPalette } from './components/CommandPalette';
import { CurrentlyExploringSection } from './components/CurrentlyExploringSection';
import { CvModal } from './components/CvModal';
import { DesignSystemPlayground } from './components/DesignSystemPlayground';
import { ExecutiveDossierModal } from './components/ExecutiveDossierModal';
import { ExperienceCounterValue } from './components/ExperienceCounterValue';
import { HeroAiConsole } from './components/HeroAiConsole';
import { ImpactSimulator } from './components/ImpactSimulator';
import { InteractiveMindMap } from './components/InteractiveMindMap';
import { InterviewQaDeck } from './components/InterviewQaDeck';
import { LeadershipValuesSection } from './components/LeadershipValuesSection';
import { MicroFrontendDiagram } from './components/MicroFrontendDiagram';
import { NeuroCore3D } from './components/NeuroCore3D';
import { ScalableAboutBanner } from './components/ScalableAboutBanner';
import { SignalsPlayground } from './components/SignalsPlayground';
import { TechNeuralMatrix } from './components/TechNeuralMatrix';
import { TimelineMissionConsole } from './components/TimelineMissionConsole';
import {
  APP_PAGES,
  useThemeRoute,
  type PageId,
  type ThemeMode,
} from './context/ThemeContext';
import {
  BANNER_STATS,
  CAREER_TIMELINE,
  FEATURED_CASE_STUDIES,
  PORTFOLIO_PROFILE,
  VISION_CARDS,
  VISITOR_LENSES,
  type CaseStudy,
  type TechCategory,
} from './data/portfolioData';

const CONTACT_TOPICS = [
  'Frontend Architecture',
  'Lead Engineer Role',
  'AI & Nx Consulting',
  'General Inquiry',
] as const;

const THEME_OPTIONS: { id: ThemeMode; label: string; icon: React.ComponentType<{ className?: string }> }[] =
  [
    { id: 'light', label: 'Holo Light', icon: Sun },
    { id: 'dark', label: 'Cyber Dark', icon: Moon },
    { id: 'cyber', label: 'Neon Cyber', icon: Cpu },
  ];

export function App() {
  const {
    theme,
    setTheme,
    page,
    lens,
    setLens,
    reducedMotion,
    setReducedMotion,
    highContrast,
    setHighContrast,
    navigate,
    getShareableUrl,
  } = useThemeRoute();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [a11yMenuOpen, setA11yMenuOpen] = useState(false);
  const [selectedTimelineRoleId, setSelectedTimelineRoleId] = useState<string>(
    CAREER_TIMELINE[0].id
  );
  const [techFilter, setTechFilter] = useState<TechCategory>('All');
  const [isCvModalOpen, setIsCvModalOpen] = useState(false);
  const [isDossierOpen, setIsDossierOpen] = useState(false);
  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState(false);
  const [cvEdition, setCvEdition] = useState<'standard' | 'manager' | 'infographic'>('standard');
  const [cvModalTab, setCvModalTab] = useState<'pdf' | 'infographic' | 'interactive'>('pdf');
  const [visionShowcaseTab, setVisionShowcaseTab] = useState<'beyondCode' | 'leadershipCyber'>(
    'beyondCode'
  );
  const [projectsBannerTab, setProjectsBannerTab] = useState<
    'buildingNext' | 'leadershipCyber' | 'beyondCode' | 'legacy' | 'leadershipDeck'
  >('buildingNext');
  const [lightboxImage, setLightboxImage] = useState<{
    src: string;
    alt: string;
    title: string;
  } | null>(null);
  const [isAiTwinOpen, setIsAiTwinOpen] = useState(false);
  const [queuedAiPrompt, setQueuedAiPrompt] = useState<string | null>(null);
  const [is3DAircraftOpen, setIs3DAircraftOpen] = useState(false);
  const [activeBlueprintStudy, setActiveBlueprintStudy] = useState<CaseStudy | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsCommandPaletteOpen((prev) => !prev);
      } else if (e.key === 'Escape' && lightboxImage) {
        setLightboxImage(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxImage]);

  const [contactTopic, setContactTopic] = useState<string>(CONTACT_TOPICS[0]);
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactMessage, setContactMessage] = useState('');
  const [contactSending, setContactSending] = useState(false);
  const [contactSent, setContactSent] = useState(false);
  const [contactDeliveredSmtp, setContactDeliveredSmtp] = useState(false);
  const [contactStatusNote, setContactStatusNote] = useState<string | null>(null);
  const [contactError, setContactError] = useState<string | null>(null);
  const [contactSummaryText, setContactSummaryText] = useState<string>('');
  const [lastMailtoHref, setLastMailtoHref] = useState<string>(
    `mailto:${PORTFOLIO_PROFILE.email}`
  );

  const activeLens =
    VISITOR_LENSES.find((item) => item.id === lens) ?? VISITOR_LENSES[0];

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3200);
  };

  const handleCopyShareLink = async () => {
    const shareUrl = getShareableUrl();
    try {
      await navigator.clipboard.writeText(shareUrl);
      showToast('Shareable deep link copied (page + theme + lens)');
    } catch {
      showToast('Link ready in address bar');
    }
  };

  const askAiTwinWithPrompt = (prompt: string) => {
    setQueuedAiPrompt(prompt);
    setIsAiTwinOpen(true);
  };

  const openCvModal = (
    edition: 'standard' | 'manager' | 'infographic' = 'standard',
    tab?: 'pdf' | 'infographic' | 'interactive'
  ) => {
    setCvEdition(edition);
    setCvModalTab(tab ?? (edition === 'infographic' ? 'infographic' : 'pdf'));
    setIsCvModalOpen(true);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PORTFOLIO_PROFILE.email);
      setCopiedEmail(true);
      showToast(`Copied email: ${PORTFOLIO_PROFILE.email}`);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      showToast(`Email: ${PORTFOLIO_PROFILE.email}`);
    }
  };

  const handleCopyInquiryDetails = async () => {
    if (!contactSummaryText) return;
    try {
      await navigator.clipboard.writeText(contactSummaryText);
      showToast(`Inquiry details copied — ready to send to ${PORTFOLIO_PROFILE.email}`);
    } catch {
      showToast(`Recipient: ${PORTFOLIO_PROFILE.email}`);
    }
  };

  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = contactName.trim();
    const trimmedEmail = contactEmail.trim();
    const trimmedMsg = contactMessage.trim();
    if (!trimmedName || !trimmedEmail || !trimmedMsg || contactSending) return;

    setContactSending(true);
    setContactError(null);
    setContactSent(false);
    setContactDeliveredSmtp(false);

    const fallbackSubject = encodeURIComponent(
      `[Portfolio · ${contactTopic}] Inquiry from ${trimmedName}`
    );
    const fallbackBody = [
      `Name: ${trimmedName}`,
      `Email: ${trimmedEmail}`,
      `Topic: ${contactTopic}`,
      ``,
      trimmedMsg,
    ].join('\n');
    const fallbackMailto = `mailto:${PORTFOLIO_PROFILE.email}?subject=${fallbackSubject}&body=${encodeURIComponent(
      fallbackBody
    )}`;

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: trimmedName,
          email: trimmedEmail,
          topic: contactTopic,
          message: trimmedMsg,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setLastMailtoHref(data?.mailtoHref || fallbackMailto);
        setContactSummaryText(data?.formattedSummary || fallbackBody);
        setContactError(data?.error || 'Could not validate inquiry details.');
        return;
      }

      setLastMailtoHref(data.mailtoHref || fallbackMailto);
      setContactSummaryText(data.formattedSummary || fallbackBody);
      setContactDeliveredSmtp(Boolean(data.delivered));
      setContactStatusNote(
        data.message || `Inquiry ready for ${PORTFOLIO_PROFILE.email}.`
      );
      setContactSent(true);
      setContactName('');
      setContactEmail('');
      setContactMessage('');
      if (data.delivered) {
        showToast(`Email delivered to ${PORTFOLIO_PROFILE.email}`);
      } else {
        showToast(`Inquiry prepared for ${PORTFOLIO_PROFILE.email}`);
      }
    } catch {
      setLastMailtoHref(fallbackMailto);
      setContactSummaryText(fallbackBody);
      setContactDeliveredSmtp(false);
      setContactStatusNote(
        `Inquiry formatted for ${PORTFOLIO_PROFILE.email}. Click "Send via Email App" below to dispatch.`
      );
      setContactSent(true);
    } finally {
      setContactSending(false);
    }
  };

  const handleSelectTechCategory = (category: TechCategory) => {
    setTechFilter(category);
    navigate('mind-map', 'tech-matrix');
  };

  const getVisionIcon = (id: string) => {
    switch (id) {
      case 'ai-workflows':
        return Sparkles;
      case 'green-web':
        return Leaf;
      default:
        return ShieldCheck;
    }
  };

  const getStatIcon = (id: string) => {
    switch (id) {
      case 'enterprise':
        return Layers;
      case 'banking':
        return Landmark;
      case 'aviation':
        return Plane;
      case 'education':
        return GraduationCap;
      case 'coe':
        return Users;
      default:
        return BrainCircuit;
    }
  };

  const getStudyDomainIcon = (domain: string) => {
    const lower = domain.toLowerCase();
    if (lower.includes('aviation') || lower.includes('3d')) return Plane;
    if (lower.includes('bank') || lower.includes('fin')) return Landmark;
    return BrainCircuit;
  };

  const activeProjectsBanner =
    projectsBannerTab === 'leadershipCyber'
      ? {
          src: PORTFOLIO_PROFILE.bannerLeadershipCyber,
          alt: 'Mohit Kumar Gupta — Cyber Engineering Leadership Infographic',
          title: 'Engineering Leadership · Architecture & Collaboration',
        }
      : projectsBannerTab === 'beyondCode'
        ? {
            src: PORTFOLIO_PROFILE.bannerBeyondCode,
            alt: 'Mohit Kumar Gupta — Engineering Beyond Code Infographic',
            title: 'Engineering Beyond Code · Domain & People Strategy',
          }
        : projectsBannerTab === 'legacy'
          ? {
              src: PORTFOLIO_PROFILE.bannerLegacy,
              alt: 'Mohit Kumar Gupta — 15+ Year Engineering Legacy Infographic',
              title: 'Engineering Legacy · 15+ Years Enterprise Delivery',
            }
          : projectsBannerTab === 'leadershipDeck'
            ? {
                src: PORTFOLIO_PROFILE.bannerLeadershipDeck,
                alt: 'Mohit Kumar Gupta — Tech Leadership & Innovation Deck',
                title: 'Tech Leadership Deck · Core Stack & Impact',
              }
            : {
                src: PORTFOLIO_PROFILE.bannerBuildingNext,
                alt: 'Mohit Kumar Gupta — Building What Is Next Infographic',
                title: "Building What's Next · Scalable Engineering & AI",
              };

  const currentPageMeta = APP_PAGES.find((p) => p.id === page) ?? APP_PAGES[0];

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[var(--bg-canvas)] text-[var(--text-primary)]">
      {/* Reusable Page- & Theme-Aware Background System */}
      <FuturisticBackground theme={theme} page={page} />

      {/* 1. Strict 3-Zone Sticky Top Navigation Bar */}
      <header
        style={{ backgroundColor: 'var(--bg-header)' }}
        className="print-hide sticky top-0 z-40 border-b border-[var(--border-subtle)] backdrop-blur-xl"
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:gap-8 sm:px-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <button
            type="button"
            onClick={() => navigate('overview')}
            className="hud-gradient-text font-display text-base font-extrabold tracking-tight hover:opacity-90 whitespace-nowrap shrink-0 sm:text-lg"
          >
            {PORTFOLIO_PROFILE.brandCode}
          </button>

          {/* Zone 2: 5 Concise Single-Line Page Links */}
          <nav
            aria-label="Primary Page Navigation"
            className="hidden lg:flex items-center gap-6 text-sm font-medium"
          >
            {APP_PAGES.map((item) => {
              const active = page === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => navigate(item.id)}
                  className={`relative py-1 transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'font-semibold text-[var(--accent)]'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {item.label}
                  {active && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 -bottom-0.5 h-0.5 rounded-full bg-gradient-to-r from-[var(--accent)] to-[var(--accent-secondary)] shadow-[0_0_8px_var(--glow-primary)]"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: 1 Primary Action CTA + Mobile Drawer Trigger */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => openCvModal('standard', 'pdf')}
              className="hud-btn-primary inline-flex items-center gap-2 rounded-lg px-3.5 py-2 font-sans text-xs font-semibold whitespace-nowrap shrink-0 sm:px-4"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Download CV</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Toggle page navigation menu"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] lg:hidden"
            >
              {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
        <div
          aria-hidden="true"
          className="h-px w-full bg-gradient-to-r from-transparent via-[var(--accent)] to-[var(--accent-secondary)] opacity-60"
        />

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <nav
            aria-label="Mobile page navigation"
            className="border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-3 lg:hidden"
          >
            <div className="flex flex-col gap-1.5">
              {APP_PAGES.map((item) => {
                const active = page === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      navigate(item.id);
                      setMobileMenuOpen(false);
                    }}
                    className={`flex min-h-[44px] items-center justify-between rounded-lg px-3 py-2.5 text-left text-sm transition-colors ${
                      active
                        ? 'bg-[var(--accent-soft)] font-semibold text-[var(--accent)]'
                        : 'text-[var(--text-secondary)] hover:bg-[var(--bg-surface-muted)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    <span>{item.label}</span>
                    <span className="font-mono text-[11px] text-[var(--text-muted)]">
                      {item.shortDesc}
                    </span>
                  </button>
                );
              })}
            </div>
          </nav>
        )}
      </header>

      {/* 2. Workspace Toolbar: Page Indicator + Quick Actions + 3-Way Theme Switcher + AI Twin Trigger */}
      <div className="print-hide relative z-10 border-b border-[var(--border-subtle)] bg-[var(--bg-surface)]/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2.5 px-4 py-2 sm:px-8">
          <div className="flex items-center gap-2 font-mono text-xs text-[var(--text-muted)]">
            <span className="font-semibold text-[var(--accent)]">{currentPageMeta.label}</span>
            <span aria-hidden="true">·</span>
            <span className="hidden sm:inline">{currentPageMeta.shortDesc}</span>
            <span className="sm:hidden">15+ Yrs · Almere, NL</span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Global Search / Command Palette Trigger */}
            <button
              type="button"
              onClick={() => setIsCommandPaletteOpen(true)}
              aria-label="Open command palette (Ctrl+K)"
              className="inline-flex min-h-[34px] items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 py-1 font-mono text-[11px] font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)] whitespace-nowrap"
            >
              <Search className="h-3.5 w-3.5" />
              <span className="hidden md:inline">Search</span>
              <kbd className="hidden rounded border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] px-1 py-0.5 text-[10px] text-[var(--text-muted)] sm:inline">
                Ctrl+K
              </kbd>
            </button>

            {/* Print-Ready Executive Dossier */}
            <button
              type="button"
              onClick={() => setIsDossierOpen(true)}
              aria-label="Open print-ready Executive Dossier"
              className="inline-flex min-h-[34px] items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 py-1 font-mono text-[11px] font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)] whitespace-nowrap"
            >
              <Printer className="h-3.5 w-3.5" />
              <span className="hidden md:inline">Dossier</span>
            </button>

            {/* Shareable Deep Link */}
            <button
              type="button"
              onClick={handleCopyShareLink}
              aria-label="Copy shareable link with current page, theme, and lens"
              title="Copy shareable link (page + theme + lens)"
              className="inline-flex min-h-[34px] items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 py-1 font-mono text-[11px] font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)] whitespace-nowrap"
            >
              <Share2 className="h-3.5 w-3.5" />
              <span className="hidden xl:inline">Share</span>
            </button>

            {/* Quick Accessibility Preferences Toggle */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setA11yMenuOpen((prev) => !prev)}
                aria-expanded={a11yMenuOpen}
                aria-label="Accessibility preferences: Reduced motion and high contrast"
                className={`inline-flex min-h-[34px] items-center gap-1.5 rounded-lg border px-2.5 py-1 font-mono text-[11px] font-medium transition-colors whitespace-nowrap ${
                  reducedMotion || highContrast
                    ? 'border-[var(--metric-accent)] bg-[var(--metric-soft)] text-[var(--metric-accent)] font-semibold'
                    : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--accent)] hover:text-[var(--accent)]'
                }`}
              >
                <Accessibility className="h-3.5 w-3.5" />
                <span className="hidden xl:inline">A11y</span>
              </button>
              {a11yMenuOpen && (
                <div
                  role="menu"
                  aria-label="Accessibility display options"
                  className="theme-card absolute right-0 top-10 z-50 w-56 rounded-xl p-2 shadow-xl space-y-1.5"
                >
                  <button
                    type="button"
                    role="menuitemcheckbox"
                    aria-checked={reducedMotion}
                    onClick={() => setReducedMotion(!reducedMotion)}
                    className={`flex w-full min-h-[36px] items-center justify-between rounded-lg px-2.5 py-1.5 font-mono text-[11px] transition-colors ${
                      reducedMotion
                        ? 'bg-[var(--accent-soft)] text-[var(--accent)] font-semibold'
                        : 'text-[var(--text-secondary)] hover:bg-[var(--bg-surface-muted)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    <span>Reduced Motion</span>
                    <span>{reducedMotion ? 'ON' : 'OFF'}</span>
                  </button>
                  <button
                    type="button"
                    role="menuitemcheckbox"
                    aria-checked={highContrast}
                    onClick={() => setHighContrast(!highContrast)}
                    className={`flex w-full min-h-[36px] items-center justify-between rounded-lg px-2.5 py-1.5 font-mono text-[11px] transition-colors ${
                      highContrast
                        ? 'bg-[var(--accent-soft)] text-[var(--accent)] font-semibold'
                        : 'text-[var(--text-secondary)] hover:bg-[var(--bg-surface-muted)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    <span>High Contrast</span>
                    <span>{highContrast ? 'ON' : 'OFF'}</span>
                  </button>
                </div>
              )}
            </div>

            {/* Multi-Theme Switcher: Holo Light | Cyber Dark | Neon Cyber */}
            <div
              role="group"
              aria-label="Color theme switcher"
              className="inline-flex items-center gap-0.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] p-0.5"
            >
              {THEME_OPTIONS.map((opt) => {
                const Icon = opt.icon;
                const active = theme === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setTheme(opt.id)}
                    aria-pressed={active}
                    className={`inline-flex min-h-[30px] items-center gap-1.5 rounded-md px-2 py-1 font-mono text-[11px] font-medium transition-all whitespace-nowrap sm:px-2.5 ${
                      active
                        ? 'hud-pill-active font-semibold'
                        : 'text-[var(--text-muted)] hover:bg-[var(--bg-surface)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5" />
                    <span className="hidden sm:inline">{opt.label}</span>
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => setIsAiTwinOpen(true)}
              className="hidden sm:inline-flex min-h-[34px] items-center gap-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 py-1 font-mono text-[11px] font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)] whitespace-nowrap"
            >
              <Bot className="h-3.5 w-3.5 text-[var(--accent)]" />
              <span>Ask AI Twin</span>
            </button>
          </div>
        </div>
      </div>

      {/* 3. Multi-Page Viewport */}
      <main className="relative z-10 mx-auto max-w-7xl px-4 py-8 sm:px-8 sm:py-12">
        {/* ==============================================================
            PAGE 1: OVERVIEW
            ============================================================== */}
        {page === 'overview' && (
          <div className="space-y-12">
            {/* Editorial Sci-Fi Hero Frame showcasing Extracted Developer + Cyber City + AI Mind Landscape */}
            <GlassPanel reticle className="relative overflow-hidden rounded-3xl p-6 sm:p-8 lg:p-10">
              <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
                <img
                  src={
                    theme === 'light'
                      ? architecturalWorkspaceHero
                      : theme === 'cyber'
                        ? '/assets/aistudio/image_72b6f294.png'
                        : extractedCyberBg
                  }
                  alt=""
                  referrerPolicy="no-referrer"
                  className={`h-full w-full object-cover transition-opacity duration-500 ${
                    theme === 'light'
                      ? 'object-right opacity-[0.28] saturate-[1.08]'
                      : theme === 'dark'
                        ? 'object-center opacity-[0.72] saturate-[1.15]'
                        : 'object-right opacity-[0.68] saturate-[1.28]'
                  }`}
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      theme === 'light'
                        ? 'linear-gradient(100deg, rgba(236,245,255,0.92) 34%, rgba(226,240,255,0.7) 66%, rgba(205,229,255,0.42) 100%)'
                        : theme === 'dark'
                          ? 'linear-gradient(100deg, rgba(4,11,26,0.76) 28%, rgba(4,11,26,0.42) 58%, rgba(8,21,48,0.28) 100%)'
                          : 'linear-gradient(100deg, rgba(2,4,13,0.8) 28%, rgba(2,4,13,0.46) 62%, rgba(8,12,34,0.24) 100%)',
                  }}
                />
              </div>

              <div className="relative z-10 grid grid-cols-1 gap-7 lg:grid-cols-12 lg:items-stretch">
                <div className="flex flex-col justify-between lg:col-span-7">
                  <div>
                    <p className="inline-flex items-center gap-2 font-mono text-xs font-semibold text-[var(--accent)]">
                      <Orbit className="h-3.5 w-3.5 shrink-0" />
                      <span>{PORTFOLIO_PROFILE.statusPill}</span>
                    </p>

                    <p className="hud-gradient-text mt-3.5 font-display text-2xl font-extrabold tracking-tight sm:text-3xl">
                      {PORTFOLIO_PROFILE.name}
                    </p>
                    <p className="mt-0.5 font-mono text-xs font-semibold text-[var(--accent-secondary)] sm:text-sm">
                      {PORTFOLIO_PROFILE.subtitle}
                    </p>

                    <h1 className="mt-4 text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl lg:text-[2.8rem] lg:leading-[1.12]">
                      Building Scalable Digital Experiences{' '}
                      <span className="hud-accent-gradient">
                        with Modern Engineering &amp; AI
                      </span>
                    </h1>

                    <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                      {PORTFOLIO_PROFILE.heroSupporting}
                    </p>

                    <p className="mt-3 font-mono text-xs font-semibold text-[var(--metric-accent)]">
                      {PORTFOLIO_PROFILE.tagline}
                    </p>

                    {/* Glassmorphism Clickable Contact Grid */}
                    <div className="mt-5 grid grid-cols-1 gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)]/85 p-3 font-mono text-xs text-[var(--text-secondary)] backdrop-blur-md sm:grid-cols-2">
                      <span className="inline-flex items-center gap-2 truncate">
                        <MapPin className="h-3.5 w-3.5 shrink-0 text-[var(--accent)]" />
                        <span className="truncate">{PORTFOLIO_PROFILE.location}</span>
                      </span>
                      <a
                        href={`tel:${PORTFOLIO_PROFILE.phone.replace(/\s+/g, '')}`}
                        className="inline-flex items-center gap-2 truncate transition-colors hover:text-[var(--accent)]"
                      >
                        <Phone className="h-3.5 w-3.5 shrink-0 text-[var(--metric-accent)]" />
                        <span className="truncate tabular-nums">{PORTFOLIO_PROFILE.phone}</span>
                      </a>
                      <a
                        href={`mailto:${PORTFOLIO_PROFILE.email}`}
                        className="inline-flex items-center gap-2 truncate transition-colors hover:text-[var(--accent)]"
                      >
                        <Mail className="h-3.5 w-3.5 shrink-0 text-[var(--accent-secondary)]" />
                        <span className="truncate">{PORTFOLIO_PROFILE.email}</span>
                      </a>
                      <a
                        href={PORTFOLIO_PROFILE.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 truncate transition-colors hover:text-[var(--accent)]"
                      >
                        <Linkedin className="h-3.5 w-3.5 shrink-0 text-[var(--accent)]" />
                        <span className="truncate">linkedin.com/in/mkglooks</span>
                      </a>
                    </div>
                  </div>

                  {/* Primary Hero CTAs */}
                  <div className="mt-6 space-y-3">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <button
                        type="button"
                        onClick={() => navigate('projects')}
                        className="hud-btn-primary inline-flex min-h-[42px] items-center gap-2 rounded-lg px-4 py-2.5 font-display text-xs font-semibold sm:text-sm whitespace-nowrap shrink-0"
                      >
                        <Layers className="h-4 w-4" />
                        <span>Explore My Work</span>
                        <ArrowRight className="h-4 w-4" />
                      </button>

                      <button
                        type="button"
                        onClick={() => openCvModal('infographic', 'infographic')}
                        className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-[var(--accent)]/40 bg-[var(--accent-soft)] px-3.5 py-2.5 font-display text-xs font-semibold text-[var(--accent)] transition-all hover:-translate-y-0.5 hover:border-[var(--accent)] hover:shadow-[0_0_16px_var(--glow-primary)] sm:text-sm whitespace-nowrap shrink-0"
                      >
                        <Sparkles className="h-4 w-4" />
                        <span>Infographic Resume</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => openCvModal('standard', 'pdf')}
                        className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3.5 py-2.5 font-display text-xs font-semibold text-[var(--text-primary)] transition-all hover:-translate-y-0.5 hover:border-[var(--accent)] sm:text-sm whitespace-nowrap shrink-0"
                      >
                        <Download className="h-4 w-4 text-[var(--accent)]" />
                        <span>Download CV</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => navigate('journey', 'contact')}
                        className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] px-3.5 py-2.5 font-display text-xs font-semibold text-[var(--text-primary)] transition-all hover:-translate-y-0.5 hover:border-[var(--accent-secondary)] sm:text-sm whitespace-nowrap shrink-0"
                      >
                        <Send className="h-4 w-4 text-[var(--accent-secondary)]" />
                        <span>Let&apos;s Connect</span>
                      </button>
                    </div>

                    {/* Subtle Futuristic Quick-Jump Row */}
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 font-mono text-[11px] text-[var(--text-muted)]">
                      <button
                        type="button"
                        onClick={() => navigate('projects', 'mfe-topology')}
                        className="inline-flex items-center gap-1.5 transition-colors hover:text-[var(--accent)]"
                      >
                        <Network className="h-3.5 w-3.5 text-[var(--accent)]" />
                        <span>Micro-Frontend Blueprint</span>
                      </button>
                      <span aria-hidden="true">·</span>
                      <button
                        type="button"
                        onClick={() => setIsDossierOpen(true)}
                        className="inline-flex items-center gap-1.5 transition-colors hover:text-[var(--accent)]"
                      >
                        <Printer className="h-3.5 w-3.5 text-[var(--accent-secondary)]" />
                        <span>Print Executive Dossier</span>
                      </button>
                      <span aria-hidden="true">·</span>
                      <button
                        type="button"
                        onClick={() => setIsCommandPaletteOpen(true)}
                        className="inline-flex items-center gap-1.5 transition-colors hover:text-[var(--accent)]"
                      >
                        <Search className="h-3.5 w-3.5 text-[var(--metric-accent)]" />
                        <span>Quick Jump (Ctrl+K)</span>
                      </button>
                    </div>
                  </div>
                </div>

                {/* Right Column: Futuristic AI Engineering Command Console */}
                <div className="flex flex-col lg:col-span-5">
                  <HeroAiConsole
                    onOpenLightbox={setLightboxImage}
                    onOpenInfographicCv={() => openCvModal('infographic', 'infographic')}
                    onNavigate={navigate}
                    onAskAiTwin={askAiTwinWithPrompt}
                  />
                </div>
              </div>
              <EnergyWave theme={theme} position="inline" className="mt-7" />
            </GlassPanel>

            {/* Full-Width 5-Stat Domain Strip with Animated Experience Counters */}
            <section aria-label="Experience domain highlights" className="space-y-2.5">
              <GlassPanel reticle className="grid grid-cols-1 divide-y divide-[var(--border-subtle)] overflow-hidden rounded-2xl sm:grid-cols-2 lg:grid-cols-5 lg:divide-x lg:divide-y-0">
                {BANNER_STATS.map((stat) => {
                  const StatIcon = getStatIcon(stat.id);
                  const toneStyles =
                    stat.tone === 'purple'
                      ? 'bg-[var(--accent-secondary-soft)] text-[var(--accent-secondary)] border-[var(--accent-secondary)]/35 shadow-[0_0_16px_var(--glow-secondary)]'
                      : stat.tone === 'emerald'
                        ? 'bg-[var(--metric-soft)] text-[var(--metric-accent)] border-[var(--metric-accent)]/35 shadow-[0_0_16px_var(--glow-primary)]'
                        : 'bg-[var(--accent-soft)] text-[var(--accent)] border-[var(--accent)]/35 shadow-[0_0_16px_var(--glow-primary)]';

                  const valueColor =
                    stat.tone === 'purple'
                      ? 'text-[var(--accent-secondary)]'
                      : stat.tone === 'emerald'
                        ? 'text-[var(--metric-accent)]'
                        : 'text-[var(--accent)]';

                  return (
                    <div key={stat.id} className="holo-sheen flex items-start gap-3.5 px-4 py-4 sm:px-5">
                      <div
                        className={`mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${toneStyles}`}
                      >
                        <StatIcon className="h-5 w-5" />
                      </div>
                      <div className="min-w-0">
                        <p className={`font-display text-lg font-bold sm:text-xl ${valueColor}`}>
                          <ExperienceCounterValue target={stat.targetNumber} suffix={stat.suffix} />
                        </p>
                        <p className="mt-0.5 text-xs font-semibold text-[var(--text-primary)]">
                          {stat.label}
                        </p>
                        <p className="mt-0.5 text-[11px] leading-snug text-[var(--text-muted)]">
                          {stat.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </GlassPanel>
              <p className="text-center font-mono text-[11px] text-[var(--text-muted)]">
                {PORTFOLIO_PROFILE.otherIndustries}
              </p>
            </section>

            {/* Adaptive Visitor Lens + Interactive 3D Architecture Core */}
            <section id="adaptive-brief" className="scroll-mt-24 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
              <div className="theme-card cyber-glow-card hud-reticle flex flex-col justify-between rounded-2xl p-6 sm:p-7 lg:col-span-7">
                <div>
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <p className="font-mono text-xs font-semibold text-[var(--accent)]">
                        01. Adaptive Perspective
                      </p>
                      <h2 className="mt-1 text-2xl font-bold text-[var(--text-primary)]">
                        Executive Engineering Brief
                      </h2>
                    </div>

                    <div className="inline-flex flex-wrap gap-1 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] p-1 self-start">
                      {VISITOR_LENSES.map((item) => {
                        const active = item.id === activeLens.id;
                        return (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => setLens(item.id)}
                            className={`rounded-lg px-2.5 py-1.5 font-mono text-[11px] font-medium transition-all whitespace-nowrap ${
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
                  </div>

                  <h3 className="mt-5 font-display text-lg font-bold text-[var(--text-primary)]">
                    {activeLens.headline}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                    {activeLens.brief}
                  </p>

                  <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1.5 font-mono text-xs font-medium text-[var(--metric-accent)]">
                    {activeLens.keyFocus.map((point, index) => (
                      <React.Fragment key={point}>
                        <span>{point}</span>
                        {index < activeLens.keyFocus.length - 1 && (
                          <span aria-hidden="true" className="text-[var(--text-muted)]">
                            ·
                          </span>
                        )}
                      </React.Fragment>
                    ))}
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-subtle)] pt-4">
                  <p className="font-mono text-[11px] text-[var(--text-muted)]">
                    Tailored executive summary by audience role
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => openCvModal('manager')}
                      className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] px-3 py-1.5 font-mono text-xs font-medium text-[var(--text-primary)] hover:border-[var(--accent)]"
                    >
                      Compare CV Editions
                    </button>
                    <button
                      type="button"
                      onClick={() => askAiTwinWithPrompt(activeLens.recommendedPrompt)}
                      className="hud-btn-primary inline-flex items-center gap-2 rounded-lg px-3.5 py-1.5 font-mono text-xs font-semibold"
                    >
                      <Bot className="h-3.5 w-3.5" />
                      <span>Ask AI Twin</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Right: Executive Identity + Interactive 3D Architecture Core */}
              <div className="theme-card cyber-glow-card hud-reticle flex flex-col justify-between rounded-2xl p-6 lg:col-span-5">
                <div className="flex items-center gap-4">
                  <img
                    src={PORTFOLIO_PROFILE.portrait}
                    alt="Mohit Kumar Gupta"
                    referrerPolicy="no-referrer"
                    className="h-16 w-16 shrink-0 rounded-xl border border-[var(--accent)]/40 object-cover shadow-[0_0_18px_var(--glow-primary)]"
                  />
                  <div className="min-w-0">
                    <p className="font-mono text-[11px] font-semibold text-[var(--metric-accent)]">
                      Almere, Netherlands
                    </p>
                    <p className="mt-0.5 truncate font-display text-lg font-bold text-[var(--text-primary)]">
                      {PORTFOLIO_PROFILE.name}
                    </p>
                    <p className="mt-0.5 text-xs text-[var(--text-muted)]">
                      B.Tech CSE · English (Fluent) · Hindi (Native)
                    </p>
                  </div>
                </div>

                <div className="my-4">
                  <NeuroCore3D />
                </div>

                <div className="grid grid-cols-2 gap-3 border-t border-[var(--border-subtle)] pt-4 font-mono text-xs">
                  <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] p-3">
                    <p className="text-[var(--text-muted)]">Current Employer</p>
                    <p className="mt-1 font-semibold text-[var(--text-primary)]">
                      Sogeti Netherlands
                    </p>
                  </div>
                  <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] p-3">
                    <p className="text-[var(--text-muted)]">Focus</p>
                    <p className="mt-1 font-semibold text-[var(--accent)]">Nx · Signals · AI</p>
                  </div>
                </div>
              </div>
            </section>

            <SectionDivider label="Core Engineering Capabilities" />

            {/* Core Stack Ribbon & 5 Engineering Capability Panels */}
            <section>
              <ScalableAboutBanner
                onSelectTechCategory={handleSelectTechCategory}
                onContactClick={() => navigate('journey', 'contact')}
              />
            </section>
          </div>
        )}

        {/* ==============================================================
            PAGE 2: MIND MAP & INFOGRAPHICS + TECH STACK MATRIX
            ============================================================== */}
        {page === 'mind-map' && (
          <div className="space-y-12">
            <div>
              <p className="font-mono text-xs font-semibold text-[var(--accent)]">
                02. Visual Knowledge Architecture
              </p>
              <h1 className="mt-2.5 text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
                Interactive Mind Map &amp;{' '}
                <span className="hud-accent-gradient">Impact Infographics</span>
              </h1>
              <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                Filter by domain or click any node in the graph below to trace how Mohit connects
                enterprise architecture, banking and aviation delivery, AI automation, and
                engineering leadership.
              </p>
            </div>

            <InteractiveMindMap onAskAiTwin={askAiTwinWithPrompt} />

            <div className="border-t border-[var(--border-subtle)] pt-10" id="tech-matrix">
              <div>
                <p className="font-mono text-xs font-semibold text-[var(--metric-accent)]">
                  Technical Stack Matrix
                </p>
                <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl">
                  Filterable Engineering Arsenal
                </h2>
                <p className="mt-1.5 max-w-2xl text-sm text-[var(--text-secondary)]">
                  Click any technology tile to inspect where it was deployed in production and its
                  verified outcome.
                </p>
              </div>

              <TechNeuralMatrix
                activeCategory={techFilter}
                onCategoryChange={setTechFilter}
                onAskAiTwin={askAiTwinWithPrompt}
              />
            </div>
          </div>
        )}

        {/* ==============================================================
            PAGE 3: PROJECTS & 3D SHOWCASE
            ============================================================== */}
        {page === 'projects' && (
          <div className="space-y-12">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="font-mono text-xs font-semibold text-[var(--accent)]">
                  03. Enterprise Systems &amp; 3D Delivery
                </p>
                <h1 className="mt-2.5 text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
                  Featured Portfolio{' '}
                  <span className="hud-accent-gradient">Case Studies</span>
                </h1>
              </div>
              <p className="font-mono text-xs text-[var(--text-muted)]">
                Inspect interactive architecture blueprints or open the 3D WebGL aircraft model
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
              {FEATURED_CASE_STUDIES.map((study) => {
                const DomainIcon = getStudyDomainIcon(study.domain);
                return (
                  <article
                    key={study.id}
                    className="theme-card cyber-glow-card hud-reticle holo-sheen flex flex-col justify-between overflow-hidden rounded-2xl transition-transform duration-200 hover:-translate-y-1"
                  >
                    {/* Schematic Topology Header */}
                    <div className="border-b border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] px-6 py-4">
                      <div className="flex items-center justify-between font-mono text-[11px]">
                        <span className="inline-flex items-center gap-1.5 text-[var(--text-muted)]">
                          <DomainIcon className="h-3.5 w-3.5 text-[var(--accent)]" />
                          <span>{study.domain}</span>
                        </span>
                        <span className="font-semibold text-[var(--accent)]">System Blueprint</span>
                      </div>

                      <svg viewBox="0 0 320 64" aria-hidden="true" className="mt-3 h-12 w-full">
                        <line
                          x1="28"
                          y1="32"
                          x2="292"
                          y2="32"
                          stroke="currentColor"
                          className="synapse-flow-line text-[var(--accent)] opacity-60"
                          strokeWidth="1.5"
                        />
                        {[28, 116, 204, 292].map((cx, nodeIdx) => (
                          <g key={cx}>
                            <circle
                              cx={cx}
                              cy="32"
                              r="10"
                              fill="var(--bg-surface-solid)"
                              stroke={
                                nodeIdx % 2 === 0 ? 'var(--accent)' : 'var(--accent-secondary)'
                              }
                              strokeWidth="1.5"
                            />
                            <circle
                              cx={cx}
                              cy="32"
                              r="3.5"
                              fill={nodeIdx === 3 ? 'var(--metric-accent)' : 'var(--accent)'}
                            />
                          </g>
                        ))}
                      </svg>
                    </div>

                    {/* Card Content with Anonymised 5-Pillar Structure */}
                    <div className="flex flex-1 flex-col justify-between p-6">
                      <div>
                        <h2 className="text-xl font-bold text-[var(--text-primary)]">
                          {study.title}
                        </h2>
                        <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                          {study.summary}
                        </p>

                        <dl className="mt-4 space-y-2.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] p-3.5 text-xs">
                          <div>
                            <dt className="font-mono text-[10px] font-semibold text-[var(--accent)]">
                              Challenge
                            </dt>
                            <dd className="mt-0.5 leading-relaxed text-[var(--text-secondary)]">
                              {study.challenge}
                            </dd>
                          </div>
                          <div>
                            <dt className="font-mono text-[10px] font-semibold text-[var(--accent-secondary)]">
                              Engineering Approach
                            </dt>
                            <dd className="mt-0.5 leading-relaxed text-[var(--text-secondary)]">
                              {study.engineeringApproach}
                            </dd>
                          </div>
                          <div>
                            <dt className="font-mono text-[10px] font-semibold text-[var(--metric-accent)]">
                              My Contribution
                            </dt>
                            <dd className="mt-0.5 leading-relaxed text-[var(--text-secondary)]">
                              {study.myContribution}
                            </dd>
                          </div>
                        </dl>

                        <div className="mt-4 border-t border-[var(--border-subtle)] pt-3 font-mono text-xs font-semibold text-[var(--metric-accent)]">
                          {study.metrics.join(' · ')}
                        </div>

                        <p className="mt-1.5 font-mono text-[11px] text-[var(--text-muted)]">
                          {study.stack.join(' · ')}
                        </p>
                      </div>

                      <div className="mt-6 flex flex-col gap-2.5">
                        <button
                          type="button"
                          onClick={() => setActiveBlueprintStudy(study)}
                          className="hud-btn-primary inline-flex w-full items-center justify-center gap-2 rounded-lg px-4 py-2.5 font-mono text-xs font-semibold"
                        >
                          <Network className="h-4 w-4" />
                          <span>Inspect Architecture Blueprint</span>
                        </button>

                        {study.has3DPreview && (
                          <button
                            type="button"
                            onClick={() => setIs3DAircraftOpen(true)}
                            className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-[var(--metric-accent)] bg-[var(--metric-soft)] px-4 py-2.5 font-mono text-xs font-semibold text-[var(--metric-accent)] transition-opacity hover:opacity-90"
                          >
                            <Box className="h-4 w-4" />
                            <span>Launch 3D Aircraft WebGL Model</span>
                          </button>
                        )}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>

            <SectionDivider label="Interactive Micro-Frontend Topology" />

            <div id="mfe-topology" className="scroll-mt-24">
              <MicroFrontendDiagram onAskAiTwin={askAiTwinWithPrompt} />
            </div>

            <SectionDivider label="Executive Infographic Deck" />

            {/* Executive Infographic Deck — Full Uncropped Sci-Fi Showcase */}
            <div className="theme-card cyber-glow-card hud-reticle relative overflow-hidden rounded-3xl p-5 sm:p-7">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full blur-[90px]"
                style={{
                  background:
                    'radial-gradient(circle, var(--accent-soft) 0%, var(--accent-secondary-soft) 50%, transparent 75%)',
                }}
              />

              <div className="relative z-10 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                <div className="flex items-start gap-3.5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[var(--accent)]/40 bg-[var(--accent-soft)] text-[var(--accent)] shadow-[0_0_16px_var(--glow-primary)]">
                    <Radar className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-mono text-xs font-semibold text-[var(--accent)]">
                      Executive Infographic Deck
                    </p>
                    <h2 className="mt-0.5 text-xl font-bold text-[var(--text-primary)] sm:text-2xl">
                      Architecture &amp; Career Visual Summaries
                    </h2>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <div className="inline-flex flex-wrap gap-1 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] p-1 font-mono text-xs">
                    {(
                      [
                        { id: 'buildingNext', label: "Building What's Next" },
                        { id: 'leadershipCyber', label: 'Leadership Vision' },
                        { id: 'beyondCode', label: 'Beyond Code' },
                        { id: 'legacy', label: 'Engineering Legacy' },
                        { id: 'leadershipDeck', label: 'Leadership Deck' },
                      ] as const
                    ).map((tab) => {
                      const active = projectsBannerTab === tab.id;
                      return (
                        <button
                          key={tab.id}
                          type="button"
                          onClick={() => setProjectsBannerTab(tab.id)}
                          className={`rounded-lg px-3 py-1.5 transition-all whitespace-nowrap ${
                            active
                              ? 'hud-pill-active font-semibold'
                              : 'text-[var(--text-secondary)] hover:bg-[var(--bg-surface)] hover:text-[var(--text-primary)]'
                          }`}
                        >
                          {tab.label}
                        </button>
                      );
                    })}
                  </div>

                  <button
                    type="button"
                    onClick={() => setLightboxImage(activeProjectsBanner)}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3.5 py-2 font-mono text-xs font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)] whitespace-nowrap"
                  >
                    <Maximize2 className="h-3.5 w-3.5 text-[var(--accent)]" />
                    <span>Fullscreen</span>
                  </button>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setLightboxImage(activeProjectsBanner)}
                aria-label={`Open ${activeProjectsBanner.title} in fullscreen viewer`}
                className="group relative mt-5 block w-full cursor-zoom-in overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[#050a18] p-2 sm:p-3 text-left"
              >
                <img
                  src={activeProjectsBanner.src}
                  alt={activeProjectsBanner.alt}
                  referrerPolicy="no-referrer"
                  className="mx-auto block h-auto max-h-[700px] w-full rounded-xl object-contain transition-transform duration-300 group-hover:scale-[1.008]"
                />
              </button>
            </div>
          </div>
        )}

        {/* ==============================================================
            PAGE 4: CAREER JOURNEY & CONTACT
            ============================================================== */}
        {page === 'journey' && (
          <div className="space-y-12">
            <div>
              <p className="font-mono text-xs font-semibold text-[var(--accent)]">
                04. 15+ Year Career Trajectory
              </p>
              <h1 className="mt-2.5 text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
                Interactive Career Timeline &amp;{' '}
                <span className="hud-accent-gradient">Milestones</span>
              </h1>
              <p className="mt-2 max-w-2xl text-sm text-[var(--text-secondary)] sm:text-base">
                Select any company lanyard badge or timeline milestone to inspect verified outcomes,
                delivery metrics, and technology stacks.
              </p>
            </div>

            <CareerJourneyBadges
              selectedRoleId={selectedTimelineRoleId}
              onSelectRole={(id) => setSelectedTimelineRoleId(id)}
              onSelectTechCategory={handleSelectTechCategory}
              onOpenPoster={() =>
                setLightboxImage({
                  src: '/assets/aistudio/image_c4108f2c.png',
                  alt: 'Mohit Kumar Gupta — Career Journey & Proven Track Record',
                  title: 'Career Journey · Interactive Lanyard Progression',
                })
              }
            />

            <TimelineMissionConsole
              selectedRoleId={selectedTimelineRoleId}
              onSelectRoleId={setSelectedTimelineRoleId}
              onAskAiTwin={askAiTwinWithPrompt}
              onSelectTechTag={handleSelectTechCategory}
            />

            <SectionDivider label="Leadership & Values" />

            <LeadershipValuesSection />

            <InterviewQaDeck onAskAiTwin={askAiTwinWithPrompt} />

            {/* Direct Contact Uplink */}
            <section id="contact" className="border-t border-[var(--border-subtle)] pt-12">
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
                <div className="lg:col-span-5">
                  <p className="font-mono text-xs font-semibold text-[var(--accent)]">
                    Direct Collaboration &amp; Hiring
                  </p>
                  <h2 className="mt-1.5 text-3xl font-bold tracking-tight text-[var(--text-primary)]">
                    Let&apos;s Build What&apos;s Next Together
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                    Available for Senior / Lead Front-End Engineer, Frontend Architect, or
                    Engineering Lead collaborations across the Netherlands and hybrid European
                    teams.
                  </p>

                  <div className="theme-card cyber-glow-card hud-reticle mt-6 space-y-4 rounded-2xl p-6 text-sm">
                    <div className="flex items-start gap-3">
                      <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" />
                      <div>
                        <p className="font-semibold text-[var(--text-primary)]">
                          {PORTFOLIO_PROFILE.location}
                        </p>
                        <p className="text-xs text-[var(--text-muted)]">
                          Languages: {PORTFOLIO_PROFILE.languages}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-3">
                        <Mail className="h-4 w-4 shrink-0 text-[var(--accent-secondary)]" />
                        <a
                          href={`mailto:${PORTFOLIO_PROFILE.email}`}
                          className="font-mono text-xs font-semibold text-[var(--text-primary)] hover:text-[var(--accent)]"
                        >
                          {PORTFOLIO_PROFILE.email}
                        </a>
                      </div>
                      <button
                        type="button"
                        onClick={handleCopyEmail}
                        className="inline-flex items-center gap-1 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] px-2.5 py-1 font-mono text-[11px] text-[var(--text-secondary)] hover:border-[var(--accent)]"
                      >
                        {copiedEmail ? (
                          <Check className="h-3 w-3 text-[var(--metric-accent)]" />
                        ) : (
                          <Copy className="h-3 w-3" />
                        )}
                        <span>{copiedEmail ? 'Copied' : 'Copy'}</span>
                      </button>
                    </div>

                    <div className="flex items-center gap-3">
                      <Phone className="h-4 w-4 shrink-0 text-[var(--metric-accent)]" />
                      <a
                        href={`tel:${PORTFOLIO_PROFILE.phone.replace(/\s+/g, '')}`}
                        className="font-mono text-xs text-[var(--text-primary)] hover:text-[var(--accent)]"
                      >
                        {PORTFOLIO_PROFILE.phone}
                      </a>
                    </div>

                    <div className="flex flex-wrap gap-3 border-t border-[var(--border-subtle)] pt-4">
                      <a
                        href={PORTFOLIO_PROFILE.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] px-3.5 py-2 font-mono text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--accent)]"
                      >
                        <Linkedin className="h-3.5 w-3.5 text-[var(--accent)]" />
                        <span>LinkedIn</span>
                        <ExternalLink className="h-3 w-3 opacity-70" />
                      </a>

                      <a
                        href={PORTFOLIO_PROFILE.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] px-3.5 py-2 font-mono text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--accent)]"
                      >
                        <Github className="h-3.5 w-3.5" />
                        <span>GitHub</span>
                        <ExternalLink className="h-3 w-3 opacity-70" />
                      </a>
                    </div>
                  </div>
                </div>

                {/* Direct Message Form */}
                <div className="lg:col-span-7">
                  <form
                    onSubmit={handleContactSubmit}
                    className="theme-card cyber-glow-card hud-reticle space-y-5 rounded-2xl p-6 sm:p-8"
                  >
                    <div>
                      <p className="font-mono text-xs font-semibold text-[var(--text-muted)]">
                        Inquiry Topic
                      </p>
                      <div className="mt-2.5 flex flex-wrap gap-2">
                        {CONTACT_TOPICS.map((topic) => (
                          <button
                            key={topic}
                            type="button"
                            onClick={() => setContactTopic(topic)}
                            className={`rounded-lg border px-3 py-1.5 font-mono text-xs transition-all whitespace-nowrap ${
                              contactTopic === topic
                                ? 'hud-pill-active border-transparent font-semibold'
                                : 'border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]'
                            }`}
                          >
                            {topic}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="block font-mono text-xs font-medium text-[var(--text-secondary)]"
                        >
                          Your Name
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          required
                          value={contactName}
                          onChange={(e) => setContactName(e.target.value)}
                          placeholder="Jane Doe"
                          className="mt-1.5 w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="contact-email"
                          className="block font-mono text-xs font-medium text-[var(--text-secondary)]"
                        >
                          Email Address
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          required
                          value={contactEmail}
                          onChange={(e) => setContactEmail(e.target.value)}
                          placeholder="jane@company.com"
                          className="mt-1.5 w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="block font-mono text-xs font-medium text-[var(--text-secondary)]"
                      >
                        Message
                      </label>
                      <textarea
                        id="contact-message"
                        rows={4}
                        required
                        value={contactMessage}
                        onChange={(e) => setContactMessage(e.target.value)}
                        placeholder="Share details about your team, frontend architecture goals, or role..."
                        className="mt-1.5 w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none"
                      />
                    </div>

                    {contactError && (
                      <div className="flex items-start gap-2 rounded-xl border border-rose-500/40 bg-rose-500/10 p-3 text-xs text-[var(--text-primary)]">
                        <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
                        <span>{contactError}</span>
                      </div>
                    )}

                    {contactSent && (
                      <div className="space-y-3 rounded-xl border border-[var(--metric-accent)]/45 bg-[var(--metric-soft)] p-4 text-xs">
                        <div className="flex items-start gap-2 text-[var(--metric-accent)] font-semibold">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                          <span>
                            {contactDeliveredSmtp
                              ? `Direct email sent to ${PORTFOLIO_PROFILE.email}`
                              : contactStatusNote ||
                                `Inquiry prepared for ${PORTFOLIO_PROFILE.email}.`}
                          </span>
                        </div>
                        <div className="flex flex-wrap items-center gap-2.5">
                          <a
                            href={lastMailtoHref}
                            className="hud-btn-primary inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 font-mono text-[11px] font-semibold"
                          >
                            <Mail className="h-3.5 w-3.5" />
                            <span>Send via Email App</span>
                            <ExternalLink className="h-3 w-3" />
                          </a>
                          <button
                            type="button"
                            onClick={handleCopyInquiryDetails}
                            className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3.5 py-2 font-mono text-[11px] font-semibold text-[var(--text-primary)] hover:border-[var(--accent)]"
                          >
                            <Copy className="h-3.5 w-3.5 text-[var(--accent)]" />
                            <span>Copy Full Inquiry Details</span>
                          </button>
                        </div>
                      </div>
                    )}

                    <div className="flex flex-wrap items-center justify-between gap-4">
                      <span className="font-mono text-xs text-[var(--text-muted)]">
                        Routes inquiry directly to {PORTFOLIO_PROFILE.email}
                      </span>

                      <button
                        type="submit"
                        disabled={contactSending}
                        className="hud-btn-primary inline-flex items-center gap-2 rounded-lg px-6 py-2.5 font-display text-sm font-semibold disabled:opacity-60"
                      >
                        {contactSending ? (
                          <>
                            <Loader2 className="h-4 w-4 animate-spin" />
                            <span>Sending...</span>
                          </>
                        ) : (
                          <>
                            <Send className="h-4 w-4" />
                            <span>Send Message to Mohit</span>
                          </>
                        )}
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            </section>
          </div>
        )}

        {/* ==============================================================
            PAGE 5: AI LAB & SUSTAINABILITY
            ============================================================== */}
        {page === 'ai-lab' && (
          <div className="space-y-12">
            {/* Top Editorial + Visual Blueprint Toggle */}
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7">
                <p className="font-mono text-xs font-semibold text-[var(--metric-accent)]">
                  05. AI-First &amp; Sustainable Web Engineering
                </p>
                <h1 className="mt-2.5 text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
                  Think Beyond Code: How People Will Experience the{' '}
                  <span className="hud-accent-gradient">Future Web</span>
                </h1>
                <p className="mt-3 text-base leading-relaxed text-[var(--text-secondary)]">
                  The future web adapts dynamically to human intent—combining structured GitHub
                  Copilot engineering, low-carbon edge performance, 3D spatial interfaces, and
                  universal WCAG 2.2 accessibility.
                </p>
              </div>

              <div className="lg:col-span-5">
                <div className="mb-2.5 flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--text-muted)]">
                    <Radar className="h-3.5 w-3.5 text-[var(--accent)]" />
                    <span>Visual Blueprint</span>
                  </span>
                  <div className="inline-flex rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] p-0.5 font-mono text-[11px]">
                    <button
                      type="button"
                      onClick={() => setVisionShowcaseTab('beyondCode')}
                      className={`rounded-md px-2.5 py-1 transition-all whitespace-nowrap ${
                        visionShowcaseTab === 'beyondCode'
                          ? 'hud-pill-active font-semibold'
                          : 'text-[var(--text-secondary)] hover:bg-[var(--bg-surface)] hover:text-[var(--text-primary)]'
                      }`}
                    >
                      Beyond Code
                    </button>
                    <button
                      type="button"
                      onClick={() => setVisionShowcaseTab('leadershipCyber')}
                      className={`rounded-md px-2.5 py-1 transition-all whitespace-nowrap ${
                        visionShowcaseTab === 'leadershipCyber'
                          ? 'bg-[var(--accent-secondary)] font-semibold text-white shadow-[0_0_12px_var(--glow-secondary)]'
                          : 'text-[var(--text-secondary)] hover:bg-[var(--bg-surface)] hover:text-[var(--text-primary)]'
                      }`}
                    >
                      Leadership
                    </button>
                  </div>
                </div>

                <div className="theme-card cyber-glow-card hud-reticle holo-sheen overflow-hidden rounded-2xl p-2.5">
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxImage({
                        src:
                          visionShowcaseTab === 'leadershipCyber'
                            ? PORTFOLIO_PROFILE.bannerLeadershipCyber
                            : PORTFOLIO_PROFILE.bannerBeyondCode,
                        alt:
                          visionShowcaseTab === 'leadershipCyber'
                            ? 'Mohit Kumar Gupta — Cyber Engineering Leadership Infographic'
                            : 'Mohit Kumar Gupta — Engineering Beyond Code Infographic',
                        title:
                          visionShowcaseTab === 'leadershipCyber'
                            ? 'Engineering Leadership · Architecture & Collaboration'
                            : 'Engineering Beyond Code · Future Blueprint',
                      })
                    }
                    aria-label="Expand Visual Blueprint infographic fullscreen"
                    className="group relative block w-full cursor-zoom-in overflow-hidden rounded-xl border border-[var(--border-strong)] bg-[#050a18] text-left"
                  >
                    <img
                      src={
                        visionShowcaseTab === 'leadershipCyber'
                          ? PORTFOLIO_PROFILE.bannerLeadershipCyber
                          : PORTFOLIO_PROFILE.bannerBeyondCode
                      }
                      alt={
                        visionShowcaseTab === 'leadershipCyber'
                          ? 'Mohit Kumar Gupta — Cyber Engineering Leadership Infographic'
                          : 'Mohit Kumar Gupta — Engineering Beyond Code Infographic'
                      }
                      referrerPolicy="no-referrer"
                      className="block h-auto w-full rounded-xl object-contain transition-transform duration-300 group-hover:scale-[1.015]"
                    />
                    <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 rounded-md border border-cyan-400/40 bg-slate-950/80 px-2 py-1 font-mono text-[10px] font-semibold text-cyan-200 backdrop-blur-sm">
                      <Maximize2 className="h-3 w-3" />
                      <span>Expand</span>
                    </span>
                  </button>
                </div>
              </div>
            </div>

            {/* 3 Vision Pillars */}
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {VISION_CARDS.map((card, idx) => {
                const Icon = getVisionIcon(card.id);
                const iconTone =
                  idx === 1
                    ? 'border-[var(--metric-accent)]/30 bg-[var(--metric-soft)] text-[var(--metric-accent)]'
                    : idx === 2
                      ? 'border-[var(--accent-secondary)]/30 bg-[var(--accent-secondary-soft)] text-[var(--accent-secondary)]'
                      : 'border-[var(--accent)]/30 bg-[var(--accent-soft)] text-[var(--accent)]';

                return (
                  <div
                    key={card.id}
                    className="theme-card cyber-glow-card hud-reticle holo-sheen rounded-2xl p-6"
                  >
                    <div
                      className={`inline-flex h-11 w-11 items-center justify-center rounded-xl border ${iconTone}`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <p className="mt-4 font-mono text-xs font-semibold text-[var(--text-muted)]">
                      {card.subtitle}
                    </p>
                    <h2 className="mt-1 text-lg font-bold text-[var(--text-primary)]">
                      {card.title}
                    </h2>
                    <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {card.description}
                    </p>
                  </div>
                );
              })}
            </div>

            <SectionDivider label="Currently Exploring vs. Production" />

            <CurrentlyExploringSection onAskAiTwin={askAiTwinWithPrompt} />

            <AiWorkflowStudio onAskAiTwin={askAiTwinWithPrompt} />

            <SignalsPlayground />

            <DesignSystemPlayground />

            <ImpactSimulator />
          </div>
        )}
      </main>

      {/* 4. Holographic Horizon & Clean Footer */}
      <footer className="print-hide relative z-10 mt-12 bg-[var(--bg-surface)] pb-24 lg:pb-8 backdrop-blur-md">
        <EnergyWave theme={theme} position="inline" className="mb-8" />
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 text-center sm:flex-row sm:px-8 sm:text-left">
          <div>
            <p className="font-display text-sm font-bold text-[var(--text-primary)]">
              {PORTFOLIO_PROFILE.name}
            </p>
            <p className="mt-0.5 font-mono text-xs text-[var(--text-muted)]">
              {PORTFOLIO_PROFILE.footerTagline}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-5 text-xs font-medium text-[var(--text-secondary)]">
            {APP_PAGES.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => navigate(item.id)}
                className={`transition-colors hover:text-[var(--accent)] ${
                  page === item.id ? 'font-semibold text-[var(--accent)]' : ''
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <p className="font-mono text-xs text-[var(--text-muted)]">
            © {new Date().getFullYear()} Mohit Kumar Gupta
          </p>
        </div>
      </footer>

      {/* Compact Mobile Bottom Navigation Bar (under 15% viewport height, 44px+ touch targets) */}
      <nav
        aria-label="Mobile quick navigation"
        style={{ backgroundColor: 'var(--bg-header)' }}
        className="print-hide fixed inset-x-0 bottom-0 z-40 border-t border-[var(--border-subtle)] backdrop-blur-xl lg:hidden"
      >
        <div className="grid grid-cols-5">
          {(
            [
              { id: 'overview', label: 'Home', icon: Home },
              { id: 'mind-map', label: 'Map', icon: Compass },
              { id: 'projects', label: 'Work', icon: Layers },
              { id: 'journey', label: 'Career', icon: Briefcase },
              { id: 'ai-lab', label: 'AI Lab', icon: Sparkles },
            ] as { id: PageId; label: string; icon: React.ComponentType<{ className?: string }> }[]
          ).map((item) => {
            const Icon = item.icon;
            const active = page === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => navigate(item.id)}
                aria-current={active ? 'page' : undefined}
                className={`flex min-h-[54px] flex-col items-center justify-center gap-0.5 px-1 text-[10px] font-medium transition-colors ${
                  active
                    ? 'text-[var(--accent)] font-semibold'
                    : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                }`}
              >
                <span
                  className={`flex h-7 w-10 items-center justify-center rounded-full transition-colors ${
                    active ? 'bg-[var(--accent-soft)]' : ''
                  }`}
                >
                  <Icon className="h-4 w-4" />
                </span>
                <span className="leading-none">{item.label}</span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* 5. Toast Notification */}
      {toastMessage && (
        <div
          role="status"
          className="theme-card fixed bottom-20 left-1/2 z-50 flex -translate-x-1/2 items-center gap-2 rounded-full px-4 py-2 font-mono text-xs font-semibold text-[var(--text-primary)] shadow-xl lg:bottom-8"
        >
          <CheckCircle2 className="h-4 w-4 text-[var(--metric-accent)]" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* 6. Global Interactive Overlays */}
      <CommandPalette
        isOpen={isCommandPaletteOpen}
        onClose={() => setIsCommandPaletteOpen(false)}
        onOpenCv={openCvModal}
        onOpenDossier={() => setIsDossierOpen(true)}
        onOpen3D={() => setIs3DAircraftOpen(true)}
        onAskAiTwin={askAiTwinWithPrompt}
        onJumpToSkillCategory={handleSelectTechCategory}
      />

      <ExecutiveDossierModal
        isOpen={isDossierOpen}
        onClose={() => setIsDossierOpen(false)}
        onOpenFullCv={() => {
          setIsDossierOpen(false);
          openCvModal('standard', 'pdf');
        }}
      />

      <AiTwinChat
        isOpen={isAiTwinOpen}
        onToggle={() => setIsAiTwinOpen((prev) => !prev)}
        queuedPrompt={queuedAiPrompt}
        onPromptConsumed={() => setQueuedAiPrompt(null)}
        onOpenCv={openCvModal}
        onLaunch3D={() => setIs3DAircraftOpen(true)}
      />

      <CvModal
        isOpen={isCvModalOpen}
        onClose={() => setIsCvModalOpen(false)}
        defaultEdition={cvEdition}
        defaultTab={cvModalTab}
        onTriggerDownloadToast={(downloadedEdition) =>
          showToast(
            downloadedEdition === 'infographic'
              ? 'Downloading Mohit_Kumar_Gupta_Infographic_Resume.png...'
              : downloadedEdition === 'manager'
                ? 'Downloading Mohit_Kumar_Gupta_Frontend_Manager_Engineering_Lead_CV_f57e8991.pdf...'
                : downloadedEdition === 'detailed'
                  ? 'Downloading Mohit_Kumar_Gupta_Detailed_Master_CV.pdf...'
                  : 'Downloading Mohit_Kumar_Gupta_Standard_Senior_Lead_Frontend_CV_fbf1518f.pdf...'
          )
        }
      />

      <Aircraft3DModal
        isOpen={is3DAircraftOpen}
        onClose={() => setIs3DAircraftOpen(false)}
      />

      <CaseStudyBlueprintModal
        study={activeBlueprintStudy}
        onClose={() => setActiveBlueprintStudy(null)}
        onLaunch3D={() => setIs3DAircraftOpen(true)}
        onAskAiTwin={askAiTwinWithPrompt}
      />

      {/* Fullscreen Infographic Lightbox Viewer */}
      {lightboxImage && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightboxImage.title}
          onClick={() => setLightboxImage(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/90 p-4 backdrop-blur-md sm:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="hud-reticle relative flex max-h-[94vh] w-full max-w-6xl flex-col overflow-hidden rounded-2xl border border-cyan-400/40 bg-[#050a18] shadow-2xl"
          >
            <div className="flex items-center justify-between gap-4 border-b border-cyan-500/20 bg-slate-950/90 px-4 py-3 sm:px-6">
              <div className="flex items-center gap-2.5 min-w-0">
                <Radar className="h-4 w-4 shrink-0 text-cyan-400" />
                <p className="truncate font-mono text-xs font-semibold text-slate-100 sm:text-sm">
                  {lightboxImage.title}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setLightboxImage(null)}
                aria-label="Close fullscreen infographic viewer"
                className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-slate-700 bg-slate-900 text-slate-200 transition-colors hover:border-cyan-400 hover:text-cyan-300"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="flex items-center justify-center overflow-auto bg-[#050a18] p-3 sm:p-5">
              <img
                src={lightboxImage.src}
                alt={lightboxImage.alt}
                referrerPolicy="no-referrer"
                className="mx-auto block h-auto max-h-[82vh] w-auto max-w-full rounded-xl object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
