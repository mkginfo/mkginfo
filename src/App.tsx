import React, { useEffect, useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  Bot,
  Box,
  Calendar,
  Check,
  CheckCircle2,
  Copy,
  Download,
  ExternalLink,
  Github,
  GraduationCap,
  Landmark,
  Leaf,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  Network,
  Phone,
  Plane,
  Send,
  ShieldCheck,
  Sparkles,
  Users,
  X,
} from 'lucide-react';
import { AiTwinChat } from './components/AiTwinChat';
import { AiWorkflowStudio } from './components/AiWorkflowStudio';
import { Aircraft3DModal } from './components/Aircraft3DModal';
import { CareerJourneyBadges } from './components/CareerJourneyBadges';
import { CaseStudyBlueprintModal } from './components/CaseStudyBlueprintModal';
import { CvModal } from './components/CvModal';
import { ImpactSimulator } from './components/ImpactSimulator';
import { NeuroCore3D } from './components/NeuroCore3D';
import { NeuroGalaxyCanvas } from './components/NeuroGalaxyCanvas';
import { ScalableAboutBanner } from './components/ScalableAboutBanner';
import { TechNeuralMatrix } from './components/TechNeuralMatrix';
import { TimelineMissionConsole } from './components/TimelineMissionConsole';
import {
  BANNER_STATS,
  CAREER_TIMELINE,
  FEATURED_CASE_STUDIES,
  PORTFOLIO_PROFILE,
  VISION_CARDS,
  VISITOR_LENSES,
  type CaseStudy,
  type TechCategory,
  type VisitorLensId,
} from './data/portfolioData';

const NAV_LINKS = [
  { href: '#about', label: 'About' },
  { href: '#timeline', label: 'Timeline' },
  { href: '#tech-stack', label: 'Tech Stack' },
  { href: '#portfolio', label: 'Portfolio' },
  { href: '#ai-sustainability', label: 'AI & Sustainability' },
  { href: '#contact', label: 'Contact' },
];

const CONTACT_TOPICS = [
  'Frontend Architecture',
  'Lead Engineer Role',
  'AI & Nx Consulting',
  'General Inquiry',
] as const;

export function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('');
  const [scrollProgress, setScrollProgress] = useState<number>(0);
  const [showScrollTop, setShowScrollTop] = useState<boolean>(false);

  const [activeLensId, setActiveLensId] = useState<VisitorLensId>('executive');
  const [selectedTimelineRoleId, setSelectedTimelineRoleId] = useState<string>(
    CAREER_TIMELINE[0].id
  );
  const [techFilter, setTechFilter] = useState<TechCategory>('All');
  const [isCvModalOpen, setIsCvModalOpen] = useState(false);
  const [cvEdition, setCvEdition] = useState<'standard' | 'manager'>('standard');
  const [visionShowcaseTab, setVisionShowcaseTab] = useState<'ai' | 'leadership'>('ai');
  const [isAiTwinOpen, setIsAiTwinOpen] = useState(false);
  const [queuedAiPrompt, setQueuedAiPrompt] = useState<string | null>(null);
  const [is3DAircraftOpen, setIs3DAircraftOpen] = useState(false);
  const [activeBlueprintStudy, setActiveBlueprintStudy] = useState<CaseStudy | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const [contactTopic, setContactTopic] = useState<string>(CONTACT_TOPICS[0]);
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactMessage, setContactMessage] = useState('');
  const [contactSent, setContactSent] = useState(false);
  const [lastMailtoHref, setLastMailtoHref] = useState<string>(`mailto:${PORTFOLIO_PROFILE.email}`);

  useEffect(() => {
    const sectionIds = NAV_LINKS.map((link) => link.href.slice(1));

    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;

      setScrollProgress(progress);
      setShowScrollTop(scrollTop > 460);

      let current = '';
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= 140) {
          current = `#${id}`;
        }
      }
      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const activeLens =
    VISITOR_LENSES.find((lens) => lens.id === activeLensId) ?? VISITOR_LENSES[0];

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3200);
  };

  const askAiTwinWithPrompt = (prompt: string) => {
    setQueuedAiPrompt(prompt);
    setIsAiTwinOpen(true);
  };

  const openCvModal = (edition: 'standard' | 'manager' = 'standard') => {
    setCvEdition(edition);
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

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactName.trim() || !contactEmail.trim() || !contactMessage.trim()) return;
    const subject = encodeURIComponent(`[Portfolio · ${contactTopic}] Message from ${contactName.trim()}`);
    const body = encodeURIComponent(
      `Name: ${contactName.trim()}\nEmail: ${contactEmail.trim()}\nTopic: ${contactTopic}\n\n${contactMessage.trim()}`
    );
    setLastMailtoHref(`mailto:${PORTFOLIO_PROFILE.email}?subject=${subject}&body=${body}`);
    setContactSent(true);
    setContactName('');
    setContactEmail('');
    setContactMessage('');
    setTimeout(() => setContactSent(false), 8000);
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

  const getAccentClasses = (accent: 'cyan' | 'purple' | 'emerald') => {
    if (accent === 'purple') {
      return {
        border: 'border-purple-500/45 hover:border-[#B026FF] shadow-[0_0_22px_rgba(176,38,255,0.16)]',
        iconBg: 'bg-purple-500/15 text-[#B026FF] border-purple-500/35',
        badge: 'border-purple-500/40 bg-purple-500/15 text-purple-200',
      };
    }
    if (accent === 'emerald') {
      return {
        border: 'border-emerald-500/45 hover:border-[#00FF9D] shadow-[0_0_22px_rgba(0,255,157,0.15)]',
        iconBg: 'bg-emerald-500/15 text-[#00FF9D] border-emerald-500/35',
        badge: 'border-emerald-500/40 bg-emerald-500/15 text-emerald-200',
      };
    }
    return {
      border: 'border-cyan-500/45 hover:border-[#00F0FF] shadow-[0_0_22px_rgba(0,240,255,0.16)]',
      iconBg: 'bg-cyan-500/15 text-[#00F0FF] border-cyan-500/35',
      badge: 'border-cyan-500/40 bg-cyan-500/15 text-cyan-200',
    };
  };

  const getBannerStatIcon = (id: string) => {
    switch (id) {
      case 'enterprise':
        return Calendar;
      case 'banking':
        return Landmark;
      case 'aviation':
        return Plane;
      case 'education':
        return GraduationCap;
      default:
        return Users;
    }
  };

  const handleBannerTechClick = (category: TechCategory) => {
    setTechFilter(category);
    const section = document.getElementById('tech-stack');
    section?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[#05050A] text-slate-100">
      {/* Live 3D-Perspective Neural Synapse Galaxy Canvas */}
      <NeuroGalaxyCanvas />

      {/* Subtle Cosmic Cyber-Grid & Ambient Radial Neon Glows */}
      <div
        aria-hidden="true"
        className="cyber-grid-bg pointer-events-none fixed inset-0 z-0 opacity-40"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed -top-40 left-1/4 z-0 h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(0,240,255,0.14)_0%,transparent_70%)] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed top-1/3 -right-24 z-0 h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(176,38,255,0.14)_0%,transparent_70%)] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed bottom-0 left-10 z-0 h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(0,255,157,0.10)_0%,transparent_70%)] blur-3xl"
      />

      {/* 2. Fixed HUD Navigation Bar with Active Scroll-Spy & Progress Bar */}
      <header className="fixed top-0 left-0 right-0 z-40 border-b border-cyan-500/25 bg-[#05050A]/88 shadow-[0_6px_28px_rgba(0,0,0,0.65)] backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-3 py-2.5 sm:gap-4 sm:px-8 sm:py-3">
          <a
            href="#hero"
            className="flex items-center gap-2 font-mono text-xs sm:text-sm font-bold tracking-wider text-white whitespace-nowrap shrink-0"
          >
            <span className="h-2 w-2 sm:h-2.5 sm:w-2.5 rounded-full bg-[#00FF9D] shadow-[0_0_10px_#00FF9D] animate-pulse" />
            <span className="hidden sm:inline">{PORTFOLIO_PROFILE.brandCode}</span>
            <span className="sm:hidden">MKG // ARCH</span>
          </a>

          <nav
            aria-label="Primary HUD Navigation"
            className="hidden lg:flex items-center gap-5 text-sm font-medium text-slate-300"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.href;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  className={`relative py-1 transition-colors whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'font-semibold text-[#00F0FF]'
                      : 'text-slate-300 hover:text-[#00F0FF]'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 -bottom-0.5 h-0.5 rounded-full bg-gradient-to-r from-[#00F0FF] to-[#B026FF] shadow-[0_0_8px_#00F0FF]"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setIsAiTwinOpen(true)}
              className="hidden sm:inline-flex items-center gap-1.5 rounded-lg border border-purple-400/60 bg-purple-500/15 px-3 py-2 font-mono text-xs font-semibold text-purple-200 shadow-[0_0_16px_rgba(176,38,255,0.28)] transition-all hover:border-[#B026FF] hover:bg-purple-500/25 hover:text-white whitespace-nowrap"
            >
              <Bot className="h-3.5 w-3.5 text-[#B026FF]" />
              <span>Neural AI</span>
            </button>

            <button
              type="button"
              onClick={() => setIsCvModalOpen(true)}
              className="inline-flex items-center gap-1.5 sm:gap-2 rounded-lg border border-cyan-400/50 bg-[#00F0FF] px-2.5 py-1.5 sm:px-4 sm:py-2 font-mono text-[11px] sm:text-xs font-bold text-[#05050A] shadow-[0_0_20px_rgba(0,240,255,0.4)] transition-all hover:bg-cyan-300 hover:shadow-[0_0_26px_rgba(0,240,255,0.65)] whitespace-nowrap"
            >
              <Download className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Download CV</span>
              <span className="sm:hidden">CV</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              className="inline-flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-lg border border-cyan-500/30 bg-[#0f1423]/70 text-slate-200 lg:hidden"
            >
              {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Sleek Neon Reading Progress Bar */}
        <div aria-hidden="true" className="h-[2px] w-full bg-slate-900/80">
          <div
            className="h-full bg-gradient-to-r from-[#00F0FF] via-[#B026FF] to-[#00FF9D] shadow-[0_0_10px_rgba(0,240,255,0.65)] transition-[width] duration-150"
            style={{ width: `${scrollProgress}%` }}
          />
        </div>

        {mobileMenuOpen && (
          <nav
            aria-label="Mobile navigation"
            className="border-t border-cyan-500/20 bg-[#05050A]/95 px-6 py-4 lg:hidden"
          >
            <div className="flex flex-col gap-3 text-sm font-medium text-slate-300">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`py-1 transition-colors ${
                    activeSection === link.href
                      ? 'font-semibold text-[#00F0FF]'
                      : 'hover:text-[#00F0FF]'
                  }`}
                >
                  {link.label}
                </a>
              ))}
            </div>
          </nav>
        )}
      </header>

      <main className="relative z-10 pt-[63px]">
        {/* 3. Main Hero Showcase: Exact Scalable Digital Innovation Layout */}
        <section
          id="hero"
          className="relative scroll-mt-20 overflow-hidden border-b border-cyan-500/25 pb-12"
        >
          {/* Top Panoramic Cyber Skyline + Sitting Thinker + Glowing AI Brain Backdrop */}
          <div className="relative mx-auto max-w-[1440px]">
            <div
              aria-hidden="true"
              className="hero-panoramic-scene pointer-events-none absolute inset-x-0 top-0 h-full min-h-[460px] sm:min-h-[420px]"
            >
              {/* Soft Left & Right Neon Atmosphere Pulses */}
              <div className="pointer-events-none absolute top-12 right-[6%] h-48 w-48 rounded-full bg-[radial-gradient(circle,rgba(0,240,255,0.24),transparent_70%)] blur-2xl animate-pulse" />
              <div className="pointer-events-none absolute top-16 left-[8%] h-44 w-44 rounded-full bg-[radial-gradient(circle,rgba(56,189,248,0.2),transparent_70%)] blur-2xl animate-pulse" />

              {/* Animated SVG Neuro-Synaptic Filaments over Skyline & AI Brain Wings */}
              <svg
                viewBox="0 0 1440 420"
                preserveAspectRatio="none"
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 h-full w-full opacity-75"
              >
                <defs>
                  <linearGradient id="hero-synapse-left" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#00F0FF" stopOpacity="0.85" />
                    <stop offset="100%" stopColor="#B026FF" stopOpacity="0.2" />
                  </linearGradient>
                  <linearGradient id="hero-synapse-right" x1="100%" y1="0%" x2="0%" y2="0%">
                    <stop offset="0%" stopColor="#00F0FF" stopOpacity="0.9" />
                    <stop offset="50%" stopColor="#B026FF" stopOpacity="0.7" />
                    <stop offset="100%" stopColor="#00FF9D" stopOpacity="0.2" />
                  </linearGradient>
                </defs>
                {/* Left Skyline / Thinker Synapses */}
                <path
                  d="M40 90 L180 55 L320 115 L440 85"
                  fill="none"
                  stroke="url(#hero-synapse-left)"
                  strokeWidth="1.4"
                  className="synapse-flow-line"
                />
                <path
                  d="M75 180 L210 145 L335 200"
                  fill="none"
                  stroke="url(#hero-synapse-left)"
                  strokeWidth="1.1"
                  className="synapse-flow-line"
                />
                {/* Right AI Neural Brain Synapses */}
                <path
                  d="M1400 80 L1260 110 L1145 70 L1020 120"
                  fill="none"
                  stroke="url(#hero-synapse-right)"
                  strokeWidth="1.5"
                  className="synapse-flow-line"
                />
                <path
                  d="M1380 210 L1235 170 L1110 220 L995 185"
                  fill="none"
                  stroke="url(#hero-synapse-right)"
                  strokeWidth="1.2"
                  className="synapse-flow-line"
                />
                <circle cx="180" cy="55" r="3" fill="#00F0FF" className="animate-pulse" />
                <circle cx="320" cy="115" r="2.5" fill="#B026FF" className="animate-pulse" />
                <circle cx="1260" cy="110" r="3.2" fill="#00F0FF" className="animate-pulse" />
                <circle cx="1145" cy="70" r="2.8" fill="#00FF9D" className="animate-pulse" />
                <circle cx="1235" cy="170" r="3" fill="#B026FF" className="animate-pulse" />
              </svg>

              {/* Center Radial Cosmic Mask so interactive HTML typography pops crisply with zero text collision */}
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_56%_92%_at_50%_46%,#040817_48%,rgba(4,8,23,0.92)_74%,rgba(4,8,23,0.35)_100%)] sm:bg-[radial-gradient(ellipse_48%_90%_at_50%_45%,#040817_42%,rgba(4,8,23,0.88)_68%,transparent_100%)]" />
              {/* Seamless bottom fade into Scalable Digital Innovation HUD */}
              <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#05050A] via-[#05050A]/85 to-transparent" />
            </div>

            {/* Centered Hero Lockup Between Left Thinker/Bridge & Right AI Neural Brain */}
            <div className="relative z-10 mx-auto max-w-3xl px-4 pt-6 pb-6 text-center sm:px-8 sm:pt-10 sm:pb-8 lg:pt-12 lg:pb-10">
              <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/50 bg-[#070f24]/90 px-3.5 py-1 font-mono text-[11px] font-medium text-[#00F0FF] shadow-[0_0_20px_rgba(0,240,255,0.22)] backdrop-blur-md">
                <span className="h-2 w-2 rounded-full bg-[#00FF9D] shadow-[0_0_8px_#00FF9D] animate-pulse" />
                <span>{PORTFOLIO_PROFILE.statusPill}</span>
              </div>

              <h1 className="mt-3 text-3xl font-bold tracking-tight text-white drop-shadow-[0_2px_18px_rgba(0,240,255,0.25)] sm:text-5xl lg:text-6xl">
                Mohit Kumar{' '}
                <span className="bg-gradient-to-r from-[#00F0FF] via-sky-300 to-[#B026FF] bg-clip-text text-transparent">
                  Gupta
                </span>
              </h1>

              <p className="mt-2 font-display text-xs font-semibold text-slate-100 sm:text-base lg:text-lg">
                Senior / Lead Front-End Engineer{' '}
                <span className="mx-1 text-[#00F0FF]">|</span>{' '}
                <span className="text-cyan-200">
                  Angular • Nx Monorepos • Scalable UI Architecture • Digital Banking
                </span>
              </p>

              {/* Direct Contact Strip matching Image */}
              <div className="mt-3 flex flex-wrap items-center justify-center gap-x-3 gap-y-1.5 font-mono text-[11px] text-slate-200 sm:text-xs">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-[#00F0FF]" />
                  <span>{PORTFOLIO_PROFILE.location}</span>
                </span>
                <span aria-hidden="true" className="hidden text-slate-600 sm:inline">
                  |
                </span>
                <a
                  href={`tel:${PORTFOLIO_PROFILE.phone.replace(/\s+/g, '')}`}
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-[#00FF9D]"
                >
                  <Phone className="h-3.5 w-3.5 text-[#00F0FF]" />
                  <span>{PORTFOLIO_PROFILE.phone}</span>
                </a>
                <span aria-hidden="true" className="hidden text-slate-600 sm:inline">
                  |
                </span>
                <a
                  href={`mailto:${PORTFOLIO_PROFILE.email}`}
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-[#00F0FF]"
                >
                  <Mail className="h-3.5 w-3.5 text-[#00F0FF]" />
                  <span>{PORTFOLIO_PROFILE.email}</span>
                </a>
                <span aria-hidden="true" className="hidden text-slate-600 sm:inline">
                  |
                </span>
                <a
                  href={PORTFOLIO_PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-[#00F0FF]"
                >
                  <Linkedin className="h-3.5 w-3.5 text-[#00F0FF]" />
                  <span>linkedin.com/in/mkglooks</span>
                </a>
              </div>

              {/* Angled Glowing HUD Quote Frame */}
              <div className="neon-border-flow mx-auto mt-4 max-w-lg rounded-xl bg-gradient-to-r from-[#00F0FF]/80 via-[#B026FF]/75 to-[#00F0FF]/80 p-[1.5px] shadow-[0_0_28px_rgba(0,240,255,0.24)]">
                <div className="hud-trapezoid bg-[#060c1f]/95 px-4 py-2.5 text-center backdrop-blur-md sm:px-6 sm:py-3">
                  <p className="font-display text-xs font-semibold italic text-white sm:text-base">
                    Building <span className="text-[#00F0FF]">Scalable Digital Experiences</span>{' '}
                    with <span className="text-purple-300">Modern Engineering &amp; AI</span>
                  </p>
                </div>
              </div>

              {/* Primary Hero Actions */}
              <div className="mt-4 flex flex-wrap items-center justify-center gap-2.5 sm:gap-3">
                <a
                  href="#portfolio"
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#00F0FF] to-cyan-400 px-4 py-2 font-display text-xs font-bold text-[#05050A] shadow-[0_0_24px_rgba(0,240,255,0.45)] transition-transform hover:scale-[1.03] sm:px-5 sm:text-sm"
                >
                  <span>Explore Projects</span>
                  <ArrowDown className="h-4 w-4" />
                </a>

                <button
                  type="button"
                  onClick={() => setIsAiTwinOpen(true)}
                  className="inline-flex items-center gap-2 rounded-xl border border-purple-400/65 bg-[#080f24]/90 px-4 py-2 font-display text-xs font-semibold text-white shadow-[0_0_20px_rgba(176,38,255,0.25)] backdrop-blur-md transition-all hover:border-[#B026FF] hover:shadow-[0_0_28px_rgba(176,38,255,0.48)] sm:px-5 sm:text-sm"
                >
                  <Bot className="h-4 w-4 text-[#B026FF]" />
                  <span>Ask My AI Twin</span>
                </button>
              </div>
            </div>
          </div>

          {/* Lower Main Showcase: Exact Tech Stack Ribbon + 4 Animated Pillar Cards + Summary Strip + Motto */}
          <div className="relative z-10 mx-auto -mt-2 max-w-7xl px-3 sm:px-8">
            <ScalableAboutBanner onSelectTechCategory={handleBannerTechClick} />
          </div>
        </section>

        {/* 4. About Section: 5-Stat Domain Telemetry + Adaptive AI Perspective + Holographic Neural Core */}
        <section id="about" className="mx-auto max-w-7xl scroll-mt-20 px-4 pt-12 pb-14 sm:px-8 sm:pt-16 sm:pb-20">
          <div className="flex flex-col gap-2">
            <p className="font-mono text-xs font-semibold tracking-wider text-[#00F0FF]">
              SYS.NEURO // 01 · Executive Profile &amp; Neural Core
            </p>
            <h2 className="text-2xl font-bold tracking-tight text-white sm:text-4xl">
              Domain Experience &amp; Adaptive Perspective
            </h2>
          </div>

          {/* 5-Stat Glowing Domain Telemetry Bar */}
          <div className="mt-7 neon-border-flow rounded-2xl bg-gradient-to-r from-[#00F0FF]/80 via-[#B026FF]/75 to-[#00FF9D]/80 p-[1.5px] shadow-[0_0_34px_rgba(0,240,255,0.2)]">
            <div className="hud-chamfer-bar grid grid-cols-2 divide-y divide-cyan-500/20 bg-[#070d20]/95 backdrop-blur-md sm:grid-cols-3 lg:grid-cols-5 lg:divide-x lg:divide-y-0">
              {BANNER_STATS.map((stat, idx) => {
                const Icon = getBannerStatIcon(stat.id);
                const valueColor =
                  stat.tone === 'purple'
                    ? 'text-purple-300'
                    : stat.tone === 'emerald'
                      ? 'text-[#00FF9D]'
                      : 'text-[#00F0FF]';
                return (
                  <div
                    key={stat.id}
                    className={`flex items-center gap-3 px-3 py-3 sm:px-4 sm:py-3.5 transition-colors hover:bg-cyan-500/8 sm:justify-center ${
                      idx === BANNER_STATS.length - 1 ? 'col-span-2 sm:col-span-1 justify-center' : ''
                    }`}
                  >
                    <div className="inline-flex h-9 w-9 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-xl border border-cyan-400/45 bg-[#0f172a]/90 text-slate-100 shadow-[0_0_12px_rgba(0,240,255,0.2)]">
                      <Icon className="h-4 w-4 sm:h-5 sm:w-5 text-[#00F0FF]" />
                    </div>
                    <div className="min-w-0">
                      <p className={`font-display text-sm font-bold sm:text-lg ${valueColor}`}>
                        {stat.value}
                      </p>
                      <p className="truncate font-sans text-[11px] sm:text-xs text-slate-300">{stat.label}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Future-Web AI Visitor Lens + 3D WebGL Neural Core & Executive Portrait */}
          <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
            <div className="neon-border-flow hud-reticle rounded-2xl bg-gradient-to-br from-[#00F0FF]/70 via-[#B026FF]/60 to-[#00FF9D]/65 p-[1.5px] shadow-[0_0_30px_rgba(0,240,255,0.18)] lg:col-span-7">
              <div className="holo-sheen flex h-full flex-col justify-between rounded-[15px] bg-[#070d20]/95 p-6 backdrop-blur-md sm:p-7">
                <div>
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <p className="font-mono text-xs font-semibold text-[#00F0FF]">
                        Adaptive AI Perspective
                      </p>
                      <h3 className="mt-1 text-2xl font-bold tracking-tight text-white">
                        Future-Ready Engineering Brief
                      </h3>
                    </div>

                    {/* Interactive Visitor Lens Switcher */}
                    <div className="inline-flex flex-wrap gap-1 rounded-xl border border-cyan-500/35 bg-[#05050A] p-1 self-start">
                      {VISITOR_LENSES.map((lens) => {
                        const active = lens.id === activeLens.id;
                        return (
                          <button
                            key={lens.id}
                            type="button"
                            onClick={() => setActiveLensId(lens.id)}
                            className={`rounded-lg px-2.5 py-1.5 font-mono text-[11px] font-medium transition-colors whitespace-nowrap ${
                              active
                                ? 'bg-[#00F0FF] font-bold text-[#05050A] shadow-[0_0_14px_rgba(0,240,255,0.45)]'
                                : 'text-slate-300 hover:text-white'
                            }`}
                          >
                            {lens.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <h4 className="mt-5 font-display text-lg font-bold text-cyan-200">
                    {activeLens.headline}
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300 sm:text-base">
                    {activeLens.brief}
                  </p>

                  <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1.5 font-mono text-xs text-[#00FF9D]">
                    {activeLens.keyFocus.map((point, index) => (
                      <React.Fragment key={point}>
                        <span>{point}</span>
                        {index < activeLens.keyFocus.length - 1 && (
                          <span aria-hidden="true" className="text-slate-600">
                            ·
                          </span>
                        )}
                      </React.Fragment>
                    ))}
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-cyan-500/20 pt-4">
                  <p className="font-mono text-[11px] text-slate-400">
                    Adaptive Summary Mode · Tailored to your role
                  </p>
                  <button
                    type="button"
                    onClick={() => askAiTwinWithPrompt(activeLens.recommendedPrompt)}
                    className="inline-flex items-center gap-2 rounded-lg border border-purple-400/50 bg-purple-500/15 px-3.5 py-1.5 font-mono text-xs font-semibold text-purple-200 transition-colors hover:border-[#B026FF] hover:text-white"
                  >
                    <Bot className="h-3.5 w-3.5 text-[#B026FF]" />
                    <span>Deep-Dive with AI Twin</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Interactive 3D WebGL Neural Core + Executive Portrait */}
            <div className="neon-border-flow hud-reticle rounded-2xl bg-gradient-to-br from-[#B026FF]/70 via-[#00F0FF]/60 to-[#00FF9D]/65 p-[1.5px] shadow-[0_0_30px_rgba(176,38,255,0.18)] lg:col-span-5">
              <div className="flex h-full flex-col justify-between rounded-[15px] bg-[#070d20]/95 p-6 backdrop-blur-md">
                <div className="flex items-center gap-4">
                  <img
                    src={PORTFOLIO_PROFILE.portrait}
                    alt="Mohit Kumar Gupta"
                    referrerPolicy="no-referrer"
                    className="h-20 w-20 shrink-0 rounded-2xl border border-cyan-400/55 object-cover shadow-[0_0_22px_rgba(0,240,255,0.28)]"
                  />
                  <div className="min-w-0">
                    <p className="font-mono text-[11px] text-[#00FF9D]">ALMERE, NETHERLANDS</p>
                    <p className="mt-0.5 truncate font-display text-lg font-bold text-white">
                      {PORTFOLIO_PROFILE.name}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-slate-300">
                      B.Tech CSE · English (Fluent) · Hindi (Native)
                    </p>
                  </div>
                </div>

                <div className="my-4 flex justify-center">
                  <NeuroCore3D />
                </div>

                <div className="grid grid-cols-2 gap-3 border-t border-cyan-500/20 pt-4 font-mono text-xs">
                  <div className="rounded-xl border border-cyan-500/25 bg-[#05050A]/80 p-3">
                    <p className="text-slate-400">Current Base</p>
                    <p className="mt-1 font-semibold text-white">Sogeti / ABN AMRO</p>
                  </div>
                  <div className="rounded-xl border border-purple-500/25 bg-[#05050A]/80 p-3">
                    <p className="text-slate-400">Focus</p>
                    <p className="mt-1 font-semibold text-[#00F0FF]">Nx · Signals · AI</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <div aria-hidden="true" className="cyber-divider mx-auto max-w-7xl" />

        {/* 5. Cybertronic Career Timeline & Mission Console */}
        <section id="timeline" className="mx-auto max-w-7xl scroll-mt-20 px-5 py-16 sm:px-8 lg:py-24">
          <div className="flex flex-col gap-2">
            <p className="font-mono text-xs font-semibold tracking-wider text-[#B026FF]">
              SYS.NEURO // 02 · Career Trajectory &amp; Mission Control
            </p>
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Interactive Career Timeline
            </h2>
            <p className="max-w-2xl text-sm text-slate-300">
              Select any career chapter along the neural rail to inspect verified architecture
              outcomes, telemetry metrics, and domain tech stacks.
            </p>
          </div>

          {/* Interactive Hanging Company Lanyard Badges */}
          <CareerJourneyBadges
            selectedRoleId={selectedTimelineRoleId}
            onSelectRole={(id) => {
              setSelectedTimelineRoleId(id);
            }}
            onSelectTechCategory={handleBannerTechClick}
          />

          <TimelineMissionConsole
            selectedRoleId={selectedTimelineRoleId}
            onSelectRoleId={setSelectedTimelineRoleId}
            onAskAiTwin={askAiTwinWithPrompt}
            onSelectTechTag={(category) => {
              setTechFilter(category);
              document.getElementById('tech-stack')?.scrollIntoView({ behavior: 'smooth' });
            }}
          />
        </section>

        <div aria-hidden="true" className="cyber-divider mx-auto max-w-7xl" />

        {/* 6. Neural Capability & Tech Stack Matrix */}
        <section id="tech-stack" className="mx-auto max-w-7xl scroll-mt-20 px-5 py-16 sm:px-8 lg:py-24">
          <div>
            <p className="font-mono text-xs font-semibold tracking-wider text-[#00FF9D]">
              SYS.NEURO // 03 · Technical Arsenal &amp; Proof Matrix
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Interactive Tech Stack Matrix
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-slate-300">
              Filter by engineering domain or click any capability to inspect where Mohit deployed it
              in production and its measurable outcome.
            </p>
          </div>

          <TechNeuralMatrix
            activeCategory={techFilter}
            onCategoryChange={setTechFilter}
            onAskAiTwin={askAiTwinWithPrompt}
          />
        </section>

        <div aria-hidden="true" className="cyber-divider mx-auto max-w-7xl" />

        {/* 7. Featured Portfolio Case Studies (Holo-Deck Grid) */}
        <section id="portfolio" className="mx-auto max-w-7xl scroll-mt-20 px-5 py-16 sm:px-8 lg:py-24">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono text-xs font-semibold tracking-wider text-[#00F0FF]">
                SYS.NEURO // 04 · Mission-Critical Systems
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Featured Portfolio Case Studies
              </h2>
            </div>
            <p className="font-mono text-xs text-slate-400">
              Inspect any system blueprint or launch the 3D WebGL Aviation model
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {FEATURED_CASE_STUDIES.map((study) => {
              const borderGrad =
                study.accent === 'purple'
                  ? 'from-[#B026FF] via-fuchsia-500 to-indigo-500 shadow-[0_0_28px_rgba(176,38,255,0.22)] hover:shadow-[0_0_38px_rgba(176,38,255,0.42)]'
                  : study.accent === 'emerald'
                    ? 'from-[#00FF9D] via-teal-400 to-[#00F0FF] shadow-[0_0_28px_rgba(0,255,157,0.2)] hover:shadow-[0_0_38px_rgba(0,255,157,0.4)]'
                    : 'from-[#00F0FF] via-sky-400 to-[#B026FF] shadow-[0_0_28px_rgba(0,240,255,0.22)] hover:shadow-[0_0_38px_rgba(0,240,255,0.42)]';
              return (
                <div
                  key={study.id}
                  className={`neon-border-flow hud-reticle rounded-2xl bg-gradient-to-br p-[1.5px] transition-all duration-300 hover:-translate-y-1.5 ${borderGrad}`}
                >
                  <article className="holo-sheen flex h-full flex-col justify-between overflow-hidden rounded-[15px] bg-[#070d20]/95 backdrop-blur-md">
                    {/* Cybertronic Schematic Header Graphic */}
                    <div className="relative border-b border-slate-800/80 bg-[#05050A]/85 px-6 py-4">
                      <div className="flex items-center justify-between font-mono text-[11px]">
                        <span className="text-slate-400">{study.domain}</span>
                        <span className="text-[#00F0FF]">System Blueprint</span>
                      </div>

                      <svg
                        viewBox="0 0 320 64"
                        aria-hidden="true"
                        className="mt-3 h-14 w-full"
                      >
                        <defs>
                          <linearGradient id={`grad-${study.id}`} x1="0%" y1="0%" x2="100%" y2="0%">
                            <stop
                              offset="0%"
                              stopColor={
                                study.accent === 'purple'
                                  ? '#B026FF'
                                  : study.accent === 'emerald'
                                    ? '#00FF9D'
                                    : '#00F0FF'
                              }
                              stopOpacity="0.85"
                            />
                            <stop offset="100%" stopColor="#00F0FF" stopOpacity="0.4" />
                          </linearGradient>
                        </defs>
                        <line
                          x1="28"
                          y1="32"
                          x2="292"
                          y2="32"
                          stroke={`url(#grad-${study.id})`}
                          strokeWidth="1.5"
                          strokeDasharray="4 4"
                        />
                        {[28, 116, 204, 292].map((cx, i) => (
                          <g key={cx}>
                            <circle
                              cx={cx}
                              cy="32"
                              r="11"
                              fill="#080d1d"
                              stroke={`url(#grad-${study.id})`}
                              strokeWidth="1.5"
                            />
                            <circle
                              cx={cx}
                              cy="32"
                              r="3.5"
                              fill={
                                i % 2 === 0
                                  ? study.accent === 'emerald'
                                    ? '#00FF9D'
                                    : '#00F0FF'
                                  : '#B026FF'
                              }
                            />
                          </g>
                        ))}
                      </svg>
                    </div>

                    {/* Body */}
                    <div className="flex flex-1 flex-col justify-between p-6">
                      <div>
                        <h3 className="text-xl font-bold text-white">{study.title}</h3>
                        <p className="mt-3 text-sm leading-relaxed text-slate-300">{study.summary}</p>

                        {/* Clean Unboxed Impact Metrics */}
                        <div className="mt-5 border-t border-slate-800/80 pt-3.5 font-mono text-xs font-semibold text-[#00FF9D]">
                          {study.metrics.join('  ·  ')}
                        </div>

                        <p className="mt-2 font-mono text-[11px] text-slate-400">
                          {study.stack.join(' · ')}
                        </p>
                      </div>

                      <div className="mt-6 flex flex-col gap-2.5">
                        <button
                          type="button"
                          onClick={() => setActiveBlueprintStudy(study)}
                          className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-cyan-500/45 bg-cyan-500/10 px-4 py-2.5 font-mono text-xs font-semibold text-cyan-200 transition-colors hover:border-[#00F0FF] hover:bg-cyan-500/20 hover:text-white"
                        >
                          <Network className="h-4 w-4 text-[#00F0FF]" />
                          <span>Inspect Architecture Blueprint</span>
                        </button>

                        {study.has3DPreview && (
                          <button
                            type="button"
                            onClick={() => setIs3DAircraftOpen(true)}
                            className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-emerald-400/50 bg-emerald-500/15 px-4 py-2.5 font-mono text-xs font-semibold text-[#00FF9D] transition-colors hover:bg-emerald-500/25"
                          >
                            <Box className="h-4 w-4" />
                            <span>Launch 3D Aircraft WebGL Model</span>
                          </button>
                        )}
                      </div>
                    </div>
                  </article>
                </div>
              );
            })}
          </div>
        </section>

        <div aria-hidden="true" className="cyber-divider mx-auto max-w-7xl" />

        {/* 8. AI, Sustainability & Future Vision */}
        <section
          id="ai-sustainability"
          className="mx-auto max-w-7xl scroll-mt-20 px-5 py-16 sm:px-8 lg:py-24"
        >
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <p className="font-mono text-xs font-semibold tracking-wider text-[#00FF9D]">
                SYS.NEURO // 05 · AI-First &amp; Sustainable Web Vision
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Think Beyond Code: How People Will Experience the Future Web
              </h2>
              <p className="mt-3 text-base leading-relaxed text-slate-300">
                The future web adapts dynamically to each human&apos;s intent—blending natural-language
                AI twins, 3D spatial interfaces, low-carbon edge performance, and universal WCAG 2.2
                accessibility so technology elevates how we think and solve problems.
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="mb-2.5 flex items-center justify-between gap-2">
                <span className="font-mono text-[11px] text-slate-400">Visual Blueprint</span>
                <div className="inline-flex rounded-lg border border-cyan-500/30 bg-[#05050A] p-0.5 font-mono text-[11px]">
                  <button
                    type="button"
                    onClick={() => setVisionShowcaseTab('ai')}
                    className={`rounded-md px-2.5 py-1 transition-colors whitespace-nowrap ${
                      visionShowcaseTab === 'ai'
                        ? 'bg-[#00F0FF] font-bold text-[#05050A]'
                        : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    AI Innovation
                  </button>
                  <button
                    type="button"
                    onClick={() => setVisionShowcaseTab('leadership')}
                    className={`rounded-md px-2.5 py-1 transition-colors whitespace-nowrap ${
                      visionShowcaseTab === 'leadership'
                        ? 'bg-[#B026FF] font-bold text-white'
                        : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    Leadership
                  </button>
                </div>
              </div>

              <div className="neon-border-flow rounded-2xl bg-gradient-to-r from-[#00F0FF]/80 via-[#B026FF]/75 to-[#00FF9D]/80 p-[1.5px] shadow-[0_0_32px_rgba(0,240,255,0.2)]">
                <div className="overflow-hidden rounded-[15px] bg-[#070d20]/95 p-2 backdrop-blur-md">
                  <img
                    src={
                      visionShowcaseTab === 'leadership'
                        ? PORTFOLIO_PROFILE.leadershipBanner
                        : '/assets/aistudio/Think_Beyond_Code__AI_Innovation_Portfolio_c53489d1.png'
                    }
                    alt={
                      visionShowcaseTab === 'leadership'
                        ? 'Mohit Kumar Gupta — Future-Ready Engineering Leadership & Architecture'
                        : 'Mohit Kumar Gupta — Robotic Hand, AI Neural Mind, Aviation & Cyber Skyline'
                    }
                    referrerPolicy="no-referrer"
                    className="aspect-[16/9] w-full rounded-xl object-cover"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* 3 Futuristic Vision Cards */}
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {VISION_CARDS.map((card) => {
              const Icon = getVisionIcon(card.id);
              const classes = getAccentClasses(card.accent);
              const borderGrad =
                card.accent === 'purple'
                  ? 'from-[#B026FF]/85 via-fuchsia-500/75 to-indigo-400/80 shadow-[0_0_24px_rgba(176,38,255,0.2)]'
                  : card.accent === 'emerald'
                    ? 'from-[#00FF9D]/85 via-teal-400/75 to-[#00F0FF]/80 shadow-[0_0_24px_rgba(0,255,157,0.18)]'
                    : 'from-[#00F0FF]/85 via-sky-400/75 to-[#B026FF]/80 shadow-[0_0_24px_rgba(0,240,255,0.2)]';
              return (
                <div
                  key={card.id}
                  className={`neon-border-flow hud-reticle rounded-2xl bg-gradient-to-br p-[1.5px] transition-all duration-300 hover:-translate-y-1.5 ${borderGrad}`}
                >
                  <div className="holo-sheen h-full rounded-[15px] bg-[#070d20]/95 p-6 backdrop-blur-md">
                    <div
                      className={`inline-flex h-11 w-11 items-center justify-center rounded-xl border ${classes.iconBg}`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <p className="mt-4 font-mono text-xs text-slate-400">{card.subtitle}</p>
                    <h3 className="mt-1 text-xl font-bold text-white">{card.title}</h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                      {card.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Interactive AI-Driven Engineering Workflow Studio */}
          <div className="mt-10">
            <AiWorkflowStudio onAskAiTwin={askAiTwinWithPrompt} />
          </div>

          {/* Interactive AI Architecture Impact Simulator */}
          <div className="mt-8">
            <ImpactSimulator />
          </div>
        </section>

        <div aria-hidden="true" className="cyber-divider mx-auto max-w-7xl" />

        {/* 10. Contact Section: Neural Uplink */}
        <section id="contact" className="mx-auto max-w-7xl scroll-mt-20 px-5 py-16 sm:px-8 lg:py-24">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono text-xs font-semibold tracking-wider text-[#00F0FF]">
                SYS.NEURO // 06 · Direct Uplink &amp; Collaboration
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Connect &amp; Collaborate
              </h2>
            </div>

            <button
              type="button"
              onClick={() => setIsCvModalOpen(true)}
              className="inline-flex items-center gap-2 self-start rounded-xl border border-cyan-500/40 bg-[#080d1d]/85 px-4 py-2 font-mono text-xs font-semibold text-[#00F0FF] transition-colors hover:border-[#00F0FF] hover:bg-cyan-500/10 sm:self-auto"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Open Executive CV Dossier</span>
            </button>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Clickable Glass Contact Channels */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
              <div className="flex items-center gap-4 rounded-2xl border border-cyan-400/50 bg-[#070d20]/90 p-5 shadow-[0_0_20px_rgba(0,240,255,0.14)] backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-[#00F0FF] hover:shadow-[0_0_26px_rgba(0,240,255,0.28)]">
                <div className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-cyan-400/40 bg-cyan-500/15 text-[#00F0FF]">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-mono text-xs text-slate-400">Location</p>
                  <p className="mt-0.5 font-display text-base font-bold text-white">
                    {PORTFOLIO_PROFILE.location}
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between gap-3 rounded-2xl border border-purple-400/50 bg-[#070d20]/90 p-5 shadow-[0_0_20px_rgba(176,38,255,0.14)] backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-[#B026FF] hover:shadow-[0_0_26px_rgba(176,38,255,0.28)]">
                <a
                  href={`mailto:${PORTFOLIO_PROFILE.email}`}
                  className="flex min-w-0 items-center gap-4"
                >
                  <div className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-purple-400/40 bg-purple-500/15 text-[#B026FF]">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-mono text-xs text-slate-400">Direct Email</p>
                    <p className="mt-0.5 truncate font-mono text-sm font-semibold text-white">
                      {PORTFOLIO_PROFILE.email}
                    </p>
                  </div>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-700 bg-[#05050A] text-slate-300 transition-colors hover:border-[#00F0FF] hover:text-[#00F0FF]"
                >
                  {copiedEmail ? (
                    <Check className="h-4 w-4 text-[#00FF9D]" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                </button>
              </div>

              <a
                href={`tel:${PORTFOLIO_PROFILE.phone.replace(/\s+/g, '')}`}
                className="flex items-center gap-4 rounded-2xl border border-emerald-400/50 bg-[#070d20]/90 p-5 shadow-[0_0_20px_rgba(0,255,157,0.14)] backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-[#00FF9D] hover:shadow-[0_0_26px_rgba(0,255,157,0.28)]"
              >
                <div className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-emerald-400/40 bg-emerald-500/15 text-[#00FF9D]">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-mono text-xs text-slate-400">Phone</p>
                  <p className="mt-0.5 font-mono text-sm font-semibold text-white">
                    {PORTFOLIO_PROFILE.phone}
                  </p>
                </div>
              </a>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <a
                  href={PORTFOLIO_PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-3 rounded-2xl border border-cyan-400/50 bg-[#070d20]/90 p-4 shadow-[0_0_18px_rgba(0,240,255,0.14)] backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-[#00F0FF] hover:shadow-[0_0_24px_rgba(0,240,255,0.28)]"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-cyan-400/40 bg-cyan-500/15 text-[#00F0FF]">
                      <Linkedin className="h-4 w-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="font-mono text-[11px] text-slate-400">LinkedIn</p>
                      <p className="truncate font-mono text-xs font-semibold text-white">
                        /in/mkglooks
                      </p>
                    </div>
                  </div>
                  <ExternalLink className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                </a>

                <a
                  href={PORTFOLIO_PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-3 rounded-2xl border border-purple-400/50 bg-[#070d20]/90 p-4 shadow-[0_0_18px_rgba(176,38,255,0.14)] backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-[#B026FF] hover:shadow-[0_0_24px_rgba(176,38,255,0.28)]"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-purple-400/40 bg-purple-500/15 text-[#B026FF]">
                      <Github className="h-4 w-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="font-mono text-[11px] text-slate-400">GitHub</p>
                      <p className="truncate font-mono text-xs font-semibold text-white">
                        /mkginfo
                      </p>
                    </div>
                  </div>
                  <ExternalLink className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                </a>
              </div>
            </div>

            {/* Interactive Cybertronic Transmission Form */}
            <div className="neon-border-flow rounded-2xl bg-gradient-to-br from-[#00F0FF]/80 via-[#B026FF]/75 to-[#00FF9D]/80 p-[1.5px] shadow-[0_0_34px_rgba(0,240,255,0.2)] lg:col-span-7">
              <div className="hud-chamfer-card h-full bg-[#070d20]/95 p-6 backdrop-blur-md sm:p-8">
                <h3 className="text-xl font-bold text-white">Send a Direct Message</h3>
                <p className="mt-1 text-sm text-slate-400">
                  Interested in Frontend Architecture leadership, Angular/Nx consulting, or AI-driven
                  engineering? Choose a topic and send a note.
                </p>

                {contactSent ? (
                  <div className="mt-8 flex flex-col items-center justify-center rounded-xl border border-emerald-400/50 bg-emerald-500/10 p-8 text-center">
                    <CheckCircle2 className="h-10 w-10 text-[#00FF9D]" />
                    <p className="mt-3 font-display text-lg font-bold text-white">
                      Message Prepared
                    </p>
                    <p className="mt-1 font-mono text-xs text-emerald-200">
                      Topic: {contactTopic} · Ready for {PORTFOLIO_PROFILE.email}.
                    </p>
                    <a
                      href={lastMailtoHref}
                      className="mt-4 inline-flex items-center gap-2 rounded-xl border border-cyan-400/50 bg-[#00F0FF] px-4 py-2 font-mono text-xs font-bold text-[#05050A] shadow-[0_0_16px_rgba(0,240,255,0.35)] hover:bg-cyan-300"
                    >
                      <Mail className="h-3.5 w-3.5" />
                      <span>Launch Email Client</span>
                    </a>
                  </div>
                ) : (
                  <form onSubmit={handleContactSubmit} className="mt-6 space-y-4">
                    <div>
                      <p className="font-mono text-xs text-slate-300">Topic</p>
                      <div className="mt-2 flex flex-wrap gap-2">
                        {CONTACT_TOPICS.map((topic) => {
                          const selected = contactTopic === topic;
                          return (
                            <button
                              key={topic}
                              type="button"
                              onClick={() => setContactTopic(topic)}
                              className={`rounded-lg border px-3 py-1.5 font-mono text-xs transition-colors whitespace-nowrap ${
                                selected
                                  ? 'border-[#00F0FF] bg-[#00F0FF] font-bold text-[#05050A]'
                                  : 'border-slate-700 bg-[#05050A]/80 text-slate-300 hover:border-cyan-400/60 hover:text-white'
                              }`}
                            >
                              {topic}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="block font-mono text-xs text-slate-300"
                        >
                          Name
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          required
                          value={contactName}
                          onChange={(e) => setContactName(e.target.value)}
                          placeholder="Your name"
                          className="mt-1.5 w-full rounded-xl border border-slate-700 bg-[#05050A]/80 px-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-[#00F0FF] focus:outline-none"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="contact-email"
                          className="block font-mono text-xs text-slate-300"
                        >
                          Email
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          required
                          value={contactEmail}
                          onChange={(e) => setContactEmail(e.target.value)}
                          placeholder="you@company.com"
                          className="mt-1.5 w-full rounded-xl border border-slate-700 bg-[#05050A]/80 px-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-[#00F0FF] focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="block font-mono text-xs text-slate-300"
                      >
                        Message
                      </label>
                      <textarea
                        id="contact-message"
                        rows={4}
                        required
                        value={contactMessage}
                        onChange={(e) => setContactMessage(e.target.value)}
                        placeholder="Share details about your project, team, or role..."
                        className="mt-1.5 w-full rounded-xl border border-slate-700 bg-[#05050A]/80 px-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-[#00F0FF] focus:outline-none"
                      />
                    </div>

                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#00F0FF] to-[#B026FF] px-6 py-3 font-display text-sm font-bold text-white shadow-[0_0_24px_rgba(0,240,255,0.3)] transition-transform hover:scale-[1.01]"
                    >
                      <Send className="h-4 w-4" />
                      <span>Send Message</span>
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="relative z-10 border-t border-cyan-500/20 bg-[#05050A]/90 py-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-5 text-center sm:flex-row sm:px-8 sm:text-left">
          <p className="font-mono text-xs text-slate-300">
            {PORTFOLIO_PROFILE.footerTagline}{' '}
            <span className="text-slate-600">|</span>{' '}
            <span className="text-[#00FF9D]">Languages: {PORTFOLIO_PROFILE.languages}</span>
          </p>
          <p className="font-mono text-xs text-slate-500">
            © {new Date().getFullYear()} {PORTFOLIO_PROFILE.name}
          </p>
        </div>
      </footer>

      {/* Download / Copy Toast Notification */}
      {toastMessage && (
        <div
          role="status"
          className="fixed bottom-20 right-5 z-50 flex items-center gap-2.5 rounded-xl border border-emerald-400/50 bg-[#0f1423] px-4 py-3 font-mono text-xs text-[#00FF9D] shadow-[0_0_25px_rgba(0,255,157,0.25)]"
        >
          <CheckCircle2 className="h-4 w-4" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Quick Scroll-to-Top Floating HUD Button */}
      {showScrollTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Scroll back to top"
          className="fixed bottom-5 left-5 z-40 inline-flex items-center gap-1.5 rounded-full border border-cyan-400/55 bg-[#070d20]/90 px-3.5 py-2.5 font-mono text-xs font-semibold text-[#00F0FF] shadow-[0_0_22px_rgba(0,240,255,0.28)] backdrop-blur-md transition-all hover:-translate-y-0.5 hover:border-[#00F0FF] hover:bg-cyan-500/15"
        >
          <ArrowUp className="h-3.5 w-3.5" />
          <span className="hidden sm:inline">Top</span>
        </button>
      )}

      {/* Floating Ask Mohit's AI Twin Chat & Role Matcher */}
      <AiTwinChat
        isOpen={isAiTwinOpen}
        onToggle={() => setIsAiTwinOpen((prev) => !prev)}
        queuedPrompt={queuedAiPrompt}
        onPromptConsumed={() => setQueuedAiPrompt(null)}
        onOpenCv={(edition) => openCvModal(edition)}
        onLaunch3D={() => setIs3DAircraftOpen(true)}
      />

      {/* Downloadable CV Summary Modal */}
      <CvModal
        isOpen={isCvModalOpen}
        onClose={() => setIsCvModalOpen(false)}
        defaultEdition={cvEdition}
        onTriggerDownloadToast={() =>
          showToast(
            cvEdition === 'manager'
              ? 'CV PDF downloaded: Mohit_Kumar_Gupta_Frontend_Manager_Engineering_Lead_CV.pdf'
              : 'CV PDF downloaded: Mohit_Kumar_Gupta_Standard_Senior_Lead_Frontend_CV.pdf'
          )
        }
      />

      {/* Interactive Architecture Holo-Blueprint Modal */}
      <CaseStudyBlueprintModal
        study={activeBlueprintStudy}
        onClose={() => setActiveBlueprintStudy(null)}
        onLaunch3D={() => setIs3DAircraftOpen(true)}
        onAskAiTwin={askAiTwinWithPrompt}
      />

      {/* Interactive 3D Three.js KLM Aircraft Preview Modal */}
      <Aircraft3DModal
        isOpen={is3DAircraftOpen}
        onClose={() => setIs3DAircraftOpen(false)}
      />
    </div>
  );
}

export default App;
