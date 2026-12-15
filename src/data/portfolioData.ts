export type TechCategory =
  | 'All'
  | 'Frontend & State'
  | 'Architecture'
  | 'Testing & CI/CD'
  | 'AI & Data Viz';

export type VisitorLensId = 'executive' | 'architect' | 'domain';

export interface VisitorLens {
  id: VisitorLensId;
  label: string;
  headline: string;
  brief: string;
  keyFocus: string[];
  recommendedPrompt: string;
}

export interface TimelineMetric {
  label: string;
  value: string;
  percent: number;
}

export interface TimelineEntry {
  id: string;
  period: string;
  role: string;
  company: string;
  domain: string;
  client?: string;
  location: string;
  highlightBadge: string;
  summary: string;
  achievements: string[];
  metrics: TimelineMetric[];
  tags: string[];
  aiQuestion: string;
}

export interface TechSkill {
  name: string;
  category: Exclude<TechCategory, 'All'>;
  level: string;
  proficiency: number;
  appliedAt: string;
  impact: string;
}

export interface BlueprintNode {
  id: string;
  label: string;
  layer: string;
  detail: string;
}

export interface CaseStudy {
  id: string;
  title: string;
  domain: string;
  summary: string;
  challenge: string;
  architectureSolution: string;
  metrics: string[];
  stack: string[];
  accent: 'cyan' | 'purple' | 'emerald';
  has3DPreview?: boolean;
  blueprintNodes: BlueprintNode[];
}

export const PORTFOLIO_PROFILE = {
  brandCode: 'MKG // ARCHITECT',
  statusPill: 'SYSTEM ONLINE // 15+ YEARS ENTERPRISE ARCHITECTURE',
  name: 'Mohit Kumar Gupta',
  subtitle: 'Senior / Lead Front-End Engineer | Frontend Architect',
  tagline:
    'Building Scalable Digital Experiences with Modern Engineering & AI — Think Beyond Code • Build Better Together • Embrace Innovation.',
  location: 'Almere, Netherlands',
  email: 'mohit0313@gmail.com',
  phone: '+31 629325362',
  linkedin: 'https://www.linkedin.com/in/mkglooks',
  github: 'https://github.com/mkginfo',
  cvPdfPath: '/assets/aistudio/Mohit_Kumar_Gupta_Standard_Senior_Lead_Frontend_CV_fbf1518f.pdf',
  cvManagerPdfPath:
    '/assets/aistudio/Mohit_Kumar_Gupta_Frontend_Manager_Engineering_Lead_CV_f57e8991.pdf',
  scalableBanner:
    '/assets/aistudio/Mohit_Kumar_Gupta__Scalable_Digital_Innovation_b6c88c6b.png',
  leadershipBanner:
    '/assets/aistudio/Mohit_Kumar_Gupta__Future-Ready_Engineering_Leadership_299500a9.png',
  portrait: '/assets/aistudio/image_1c9faab6.png',
  languages: 'English (Fluent), Hindi (Native)',
  footerTagline: 'Think Beyond Code • Build Better Together • Embrace Innovation',
};

export const HERO_STAT_PILLS = [
  { label: '15+ Years Enterprise Tech', tone: 'cyan' as const },
  { label: '8+ Years Digital Banking', tone: 'purple' as const },
  { label: '4+ Years Aviation', tone: 'emerald' as const },
  { label: 'WCAG 2.1/2.2 Accessibility', tone: 'cyan' as const },
];

export const BANNER_STATS = [
  {
    id: 'enterprise',
    value: '15+ Years',
    label: 'Enterprise Technology',
    tone: 'cyan' as const,
  },
  {
    id: 'banking',
    value: '8+ Years',
    label: 'Digital Banking',
    tone: 'cyan' as const,
  },
  {
    id: 'aviation',
    value: '4+ Years',
    label: 'Aviation',
    tone: 'purple' as const,
  },
  {
    id: 'education',
    value: '2+ Years',
    label: 'Education',
    tone: 'emerald' as const,
  },
  {
    id: 'coe',
    value: '4+ Years',
    label: 'Center of Excellence',
    tone: 'cyan' as const,
  },
];

export const BANNER_TECH_RIBBON: {
  label: string;
  short: string;
  category: Exclude<TechCategory, 'All'>;
  badgeClass: string;
}[] = [
  {
    label: 'Angular',
    short: 'A',
    category: 'Frontend & State',
    badgeClass: 'border-rose-500/60 bg-rose-500/20 text-rose-300',
  },
  {
    label: 'React',
    short: 'Re',
    category: 'Frontend & State',
    badgeClass: 'border-cyan-400/60 bg-cyan-500/20 text-cyan-300',
  },
  {
    label: 'Vue.js',
    short: 'V',
    category: 'Frontend & State',
    badgeClass: 'border-emerald-400/60 bg-emerald-500/20 text-emerald-300',
  },
  {
    label: 'Nx',
    short: 'Nx',
    category: 'Architecture',
    badgeClass: 'border-slate-300/50 bg-slate-200/15 text-white',
  },
  {
    label: 'Node.js',
    short: 'JS',
    category: 'Architecture',
    badgeClass: 'border-lime-400/60 bg-lime-500/20 text-lime-300',
  },
  {
    label: 'TypeScript',
    short: 'TS',
    category: 'Frontend & State',
    badgeClass: 'border-sky-500/60 bg-sky-500/20 text-sky-300',
  },
  {
    label: 'RxJS',
    short: 'Rx',
    category: 'Frontend & State',
    badgeClass: 'border-fuchsia-500/60 bg-fuchsia-500/20 text-fuchsia-300',
  },
  {
    label: 'Ionic',
    short: 'Io',
    category: 'Frontend & State',
    badgeClass: 'border-blue-400/60 bg-blue-500/20 text-blue-300',
  },
  {
    label: 'Playwright',
    short: 'PW',
    category: 'Testing & CI/CD',
    badgeClass: 'border-amber-400/60 bg-amber-500/20 text-amber-300',
  },
  {
    label: 'Cypress',
    short: 'cy',
    category: 'Testing & CI/CD',
    badgeClass: 'border-emerald-300/60 bg-emerald-400/20 text-emerald-200',
  },
  {
    label: 'GitHub Copilot',
    short: 'AI',
    category: 'AI & Data Viz',
    badgeClass: 'border-purple-400/60 bg-purple-500/20 text-purple-200',
  },
  {
    label: 'Azure DevOps',
    short: 'Az',
    category: 'Testing & CI/CD',
    badgeClass: 'border-cyan-400/60 bg-cyan-500/20 text-cyan-200',
  },
];

export const CORE_PILLARS = [
  {
    id: 'architecture',
    title: 'Architect Scalable Solutions',
    description: 'Nx Monorepos, Micro-Frontends, Reusable Design Systems.',
    bullets: [
      'Nx Monorepos & Micro-Frontends',
      'Reusable Component Libraries',
      'Modern Web & Hybrid Apps',
    ],
    accent: 'purple' as const,
  },
  {
    id: 'ai',
    title: 'AI-Driven Engineering',
    description: 'GitHub Copilot, Prompt Engineering, Automated Test Authoring.',
    bullets: [
      'GitHub Copilot & Prompt Engineering',
      'Automated CI/CD Workflows',
      'AI-Enhanced Dev Productivity',
    ],
    accent: 'cyan' as const,
  },
  {
    id: 'quality',
    title: 'Ensure Quality & Accessibility',
    description: 'WCAG 2.1/2.2 Compliance, Core Web Vitals, Playwright & Cypress.',
    bullets: [
      'WCAG 2.1/2.2 Compliance',
      'Automated Testing (Playwright, Cypress)',
      'Performance & Analytics',
    ],
    accent: 'emerald' as const,
  },
  {
    id: 'leadership',
    title: 'Lead & Inspire Teams',
    description: 'Technical Governance, Team Mentoring, PR Reviews & Agile Delivery.',
    bullets: [
      'Mentor & Coach Engineers',
      'Lead PR & ADR Governance',
      'Cross-Functional Agile Delivery',
    ],
    accent: 'purple' as const,
  },
];

export interface CareerBadge {
  timelineId: string;
  lanyardLabel: string;
  companyName: string;
  companySub?: string;
  roleTitle: string;
  period: string;
  actionRibbon: string;
  portrait: string;
  tone: 'purple' | 'cyan' | 'rose' | 'emerald';
}

export const BADGE_JOURNEY: CareerBadge[] = [
  {
    timelineId: 'magic',
    lanyardLabel: 'Magic',
    companyName: 'MagicSoftware',
    roleTitle: 'IT Analyst – Front-End Developer',
    period: '2014 – 2016',
    actionRibbon: 'Build & Enhance',
    portrait: '/assets/aistudio/image_c5c562c0.png',
    tone: 'purple',
  },
  {
    timelineId: 'dell',
    lanyardLabel: 'DELL',
    companyName: 'DELL',
    roleTitle: 'Senior Associate Developer',
    period: '2013 – 2014',
    actionRibbon: 'Grow & Deliver',
    portrait: '/assets/aistudio/image_9fff5191.png',
    tone: 'cyan',
  },
  {
    timelineId: 'tcs',
    lanyardLabel: 'tcs',
    companyName: 'TCS',
    companySub: 'Tata Consultancy Services',
    roleTitle: 'Assistant Consultant – Lead Front-End Developer',
    period: '2016 – 2023',
    actionRibbon: 'Lead & Collaborate',
    portrait: '/assets/aistudio/image_1c9faab6.png',
    tone: 'rose',
  },
  {
    timelineId: 'sogeti',
    lanyardLabel: 'sogeti',
    companyName: 'Sogeti',
    companySub: 'part of Capgemini',
    roleTitle: 'Expert Frontend Developer',
    period: '2023 – Present',
    actionRibbon: 'Broader Impact',
    portrait: '/assets/aistudio/image_1c9faab6.png',
    tone: 'emerald',
  },
];

export const VISITOR_LENSES: VisitorLens[] = [
  {
    id: 'executive',
    label: 'Hiring / CTO Lens',
    headline: 'High-Impact Delivery & Engineering Leadership',
    brief:
      '15+ years leading front-end teams across Dutch banking and global aviation—delivering +60% runtime speedups, -75% QA regression cost, and +40% client satisfaction through resilient architecture.',
    keyFocus: ['+35% Client Productivity (ABN AMRO)', '+60% App Performance (Rabobank)', 'Dell Champion & Bronze Awards'],
    recommendedPrompt: 'What are his biggest project metrics?',
  },
  {
    id: 'architect',
    label: 'Architecture & AI Lens',
    headline: 'Nx Monorepos, Angular Signals, WebGL & AI Workflows',
    brief:
      'Architects scalable Nx micro-frontends, strict TypeScript 5 design systems, and Three.js 3D telemetry portals while embedding GitHub Copilot & prompt workflows into daily feature and Playwright test authoring.',
    keyFocus: ['Angular 2–21 & Signals', 'Nx Monorepos & Micro-Frontends', 'Copilot & Playwright Automation'],
    recommendedPrompt: 'Tell me about his Nx & Angular experience',
  },
  {
    id: 'domain',
    label: 'Banking & Aviation Lens',
    headline: 'Regulated FinTech, Commercial Onboarding & Aviation Hangar Apps',
    brief:
      'Deep domain fluency in Dutch digital banking (ABN AMRO / ICS, Rabobank, Bank of Ireland, AIB, Experian) and real-time 3D aircraft maintenance (KLM Royal Dutch Airlines, United Airlines).',
    keyFocus: ['KVK API & SSO Banking Portals', 'KLM iMech & iVop 3D Maintenance', 'WCAG 2.1/2.2 & Green Web'],
    recommendedPrompt: 'Tell me about his KLM 3D aviation and banking work',
  },
];

export const CAREER_TIMELINE: TimelineEntry[] = [
  {
    id: 'sogeti',
    period: 'Sep 2023 – Present',
    role: 'Expert Front-End Developer & Technical Lead',
    company: 'Sogeti Netherlands B.V.',
    domain: 'Digital Banking',
    client: 'Client: ABN AMRO / ICS (Consumer & Commercial Portals)',
    location: 'Utrecht, Netherlands',
    highlightBadge: '+35% Productivity · +40% Satisfaction',
    summary:
      'Guiding Angular 18–21 & Nx Monorepo architecture, pull-request governance, and AI-assisted delivery for ABN AMRO / International Card Services consumer and commercial portals.',
    achievements: [
      'Engineered commercial banking onboarding, contact-person, authorised-signatory, extra-cardholder, and reusable KVK (Dutch Chamber of Commerce) company search journeys using Angular 18–21, Nx Monorepo, and Signals.',
      'Delivered authentication/SSO, payment, transaction, and chargeback journeys alongside WCAG 2.1/2.2 accessibility, Lokalise localisation, and Azure DevOps CI/CD stability.',
      'Led pull-request reviews, shared architectural practices across the Cloud & Development Interaction community, and embedded GitHub Copilot & prompt engineering to raise productivity by 35% and client satisfaction by 40%.',
    ],
    metrics: [
      { label: 'Client Productivity Gain', value: '+35%', percent: 78 },
      { label: 'Client Satisfaction Lift', value: '+40%', percent: 84 },
      { label: 'WCAG 2.1/2.2 & Nx Signal Adoption', value: '100%', percent: 100 },
    ],
    tags: ['Angular 18–21', 'Nx Monorepo', 'Signals', 'KVK API', 'WCAG 2.2', 'Azure DevOps'],
    aiQuestion: 'Tell me about Mohit’s current work at Sogeti for ABN AMRO / ICS',
  },
  {
    id: 'tcs',
    period: 'May 2016 – Aug 2023',
    role: 'Assistant Consultant – Lead Front-End Developer',
    company: 'Tata Consultancy Services',
    domain: 'Banking & Aviation 3D',
    client: 'Clients: Rabobank, KLM Royal Dutch Airlines, United Airlines',
    location: 'Netherlands',
    highlightBadge: '+60% Performance · -75% Regression Time',
    summary:
      'Directed front-end modernisation, micro-frontend architecture, 3D WebGL aviation maintenance apps, and BDD test automation across Dutch banking and global aviation.',
    achievements: [
      'Migrated 20+ legacy features at Rabobank into modular micro-frontends and modern Angular (+60% performance improvement) supporting web, iOS, and Android.',
      'Reduced regression testing time and cost by 75% using Cucumber BDD and unit automation integrated into Azure Pipelines and Jenkins.',
      'Built 3D WebGL aviation maintenance apps (iMech & iVop) for KLM Royal Dutch Airlines & United Airlines using Three.js, WebGL, xeogl, Ionic, and real-time WebSocket APIs.',
    ],
    metrics: [
      { label: 'Runtime Performance Lift', value: '+60%', percent: 88 },
      { label: 'Regression Time & Cost Reduction', value: '-75%', percent: 92 },
      { label: 'Legacy Features Modernised', value: '20+ Flows', percent: 85 },
    ],
    tags: ['Micro-Frontends', 'Angular 15', 'NgRx', 'Three.js / WebGL', 'Cucumber BDD', 'Ionic'],
    aiQuestion: 'Explain Mohit’s impact at Rabobank and KLM Royal Dutch Airlines',
  },
  {
    id: 'magic',
    period: 'Aug 2014 – May 2016',
    role: 'IT Analyst – Front-End Developer',
    company: 'Magic Software Private Limited',
    domain: 'EdTech & Publishing',
    location: 'Noida, India',
    highlightBadge: '-41% Deployment Time',
    summary:
      'Delivered responsive mobile-first EdTech applications, administration portals, and interactive Chrome browser extensions.',
    achievements: [
      'Built the ePub Reader Chrome Extension, MagicBox Support WebApp, and Administration Portal with responsive mobile-first design principles.',
      'Refactored high-volume legacy applications to streamline maintainability and cut deployment time by 41%.',
    ],
    metrics: [
      { label: 'Deployment Time Reduction', value: '-41%', percent: 76 },
      { label: 'Core Platforms Shipped', value: '3 Apps', percent: 80 },
    ],
    tags: ['JavaScript', 'HTML5', 'CSS3', 'Chrome Extension', 'Responsive UI'],
    aiQuestion: 'What did Mohit build at Magic Software?',
  },
  {
    id: 'dell',
    period: 'Jan 2013 – Aug 2014',
    role: 'Senior Associate Developer',
    company: 'Dell International Services',
    domain: 'UX Center of Excellence',
    client: 'Bank of Ireland, AIB, Experian',
    location: 'Noida, India',
    highlightBadge: 'Dell Champion & Bronze Awards (2014)',
    summary:
      'UX Center of Excellence engineer crafting reusable UI component kits, customisable controls, and rapid banking proofs of concept.',
    achievements: [
      'Designed 40+ UI components, 25+ customisable controls, and 15+ single-page application POCs for Bank of Ireland, Allied Irish Banks, and Experian.',
      'Awarded both the Dell Champion Award (2014) and Dell Bronze Award (2014) for technical delivery, capability building, and solution development.',
    ],
    metrics: [
      { label: 'Reusable UI Components Built', value: '40+ Kits', percent: 90 },
      { label: 'Banking SPA Proofs of Concept', value: '15+ POCs', percent: 82 },
    ],
    tags: ['UX COE', '40+ UI Components', 'SPA POCs', 'Banking UI'],
    aiQuestion: 'Tell me about Mohit’s Dell Champion Award and UX COE work',
  },
  {
    id: 'elite',
    period: 'Aug 2011 – Dec 2012',
    role: 'Software Developer',
    company: 'Elite Coders Software Technologies',
    domain: 'Global Automotive',
    client: 'Ford Motor Company (GPD)',
    location: 'Noida, India',
    highlightBadge: 'Global Enterprise Performance',
    summary:
      'Focused on client-side performance diagnostics and JavaScript bottleneck resolution across global enterprise platforms.',
    achievements: [
      'Diagnosed and eliminated JavaScript performance bottlenecks across Ford Motor Company’s Global Development Platform (GPD) and environment-specific builds.',
    ],
    metrics: [
      { label: 'Global Platform Tuning', value: 'Ford GPD', percent: 74 },
    ],
    tags: ['JavaScript', 'Performance Tuning', 'Enterprise Web'],
    aiQuestion: 'What performance work did Mohit do for Ford Motor Company?',
  },
];

export const TECH_MATRIX: TechSkill[] = [
  {
    name: 'Angular (2–21)',
    category: 'Frontend & State',
    level: '10+ yrs',
    proficiency: 98,
    appliedAt: 'ABN AMRO / ICS, Rabobank & KLM',
    impact: 'Architected Signals-driven enterprise banking & hybrid portals across 10+ versions.',
  },
  {
    name: 'TypeScript 5',
    category: 'Frontend & State',
    level: 'Expert',
    proficiency: 97,
    appliedAt: 'Sogeti & TCS Monorepos',
    impact: 'Strict end-to-end type contracts across shared API schemas and UI libraries.',
  },
  {
    name: 'RxJS',
    category: 'Frontend & State',
    level: 'Reactive',
    proficiency: 95,
    appliedAt: 'ABN AMRO / ICS & KLM iMech',
    impact: 'Orchestrated resilient real-time WebSocket streams and async KVK search flows.',
  },
  {
    name: 'Signals',
    category: 'Frontend & State',
    level: 'Angular 18–21',
    proficiency: 94,
    appliedAt: 'ABN AMRO / ICS Commercial Journeys',
    impact: 'Fine-grained reactivity eliminating unnecessary change detection cycles.',
  },
  {
    name: 'NgRx Signal Store',
    category: 'Frontend & State',
    level: 'State',
    proficiency: 92,
    appliedAt: 'Banking Onboarding & Self-Investment',
    impact: 'Predictable multi-step wizard state for commercial signatory & payment workflows.',
  },
  {
    name: 'React',
    category: 'Frontend & State',
    level: 'Production',
    proficiency: 88,
    appliedAt: 'KLM Aviation & Modern Portals',
    impact: 'Built responsive modular interfaces and interactive 3D/AI web views.',
  },
  {
    name: 'Vue.js',
    category: 'Frontend & State',
    level: 'Production',
    proficiency: 85,
    appliedAt: 'Enterprise Web Prototypes',
    impact: 'Fast progressive component architecture for cross-team UI initiatives.',
  },
  {
    name: 'Ionic',
    category: 'Frontend & State',
    level: 'Hybrid Apps',
    proficiency: 90,
    appliedAt: 'KLM iMech / iVop iPad & Rabobank Mobile',
    impact: 'Unified browser, iOS, and Android delivery from shared web codebases.',
  },
  {
    name: 'Nx Monorepos',
    category: 'Architecture',
    level: 'Enterprise',
    proficiency: 96,
    appliedAt: 'Sogeti / ABN AMRO & TCS',
    impact: 'Affected-only CI caching, strict library boundaries, and +35% developer productivity.',
  },
  {
    name: 'Micro-Frontends',
    category: 'Architecture',
    level: 'Federated',
    proficiency: 93,
    appliedAt: 'Rabobank Self-Investment Platform',
    impact: 'Migrated 20+ legacy features to independent micro-frontends (+60% performance).',
  },
  {
    name: 'Tailwind CSS',
    category: 'Architecture',
    level: 'Design Systems',
    proficiency: 94,
    appliedAt: 'Design Systems & Modern SPAs',
    impact: 'Consistent tokenised UI systems with lean CSS bundle output.',
  },
  {
    name: 'WCAG 2.1/2.2',
    category: 'Architecture',
    level: 'Accessibility',
    proficiency: 96,
    appliedAt: 'ABN AMRO / ICS & Dutch Banking',
    impact: 'Keyboard-first navigation, semantic ARIA landmarks, and contrast-verified portals.',
  },
  {
    name: 'Playwright',
    category: 'Testing & CI/CD',
    level: 'E2E',
    proficiency: 92,
    appliedAt: 'Sogeti / ABN AMRO KVK Journeys',
    impact: 'Reliable cross-browser automated E2E coverage integrated with Copilot authoring.',
  },
  {
    name: 'Cypress',
    category: 'Testing & CI/CD',
    level: 'E2E',
    proficiency: 90,
    appliedAt: 'Enterprise Banking Portals',
    impact: 'Automated journey validation and regression guards before merge.',
  },
  {
    name: 'Jest',
    category: 'Testing & CI/CD',
    level: 'Unit QA',
    proficiency: 93,
    appliedAt: 'Nx Monorepo Libraries',
    impact: 'Fast deterministic unit testing across business logic and reactive stores.',
  },
  {
    name: 'Cucumber BDD',
    category: 'Testing & CI/CD',
    level: '-75% Reg Time',
    proficiency: 94,
    appliedAt: 'Rabobank Modernisation',
    impact: 'Cut regression testing time & cost by 75% across Azure and Jenkins pipelines.',
  },
  {
    name: 'Azure DevOps',
    category: 'Testing & CI/CD',
    level: 'CI/CD',
    proficiency: 91,
    appliedAt: 'Sogeti & Rabobank Pipelines',
    impact: 'Automated build gates, quality checks, and multi-environment release stability.',
  },
  {
    name: 'Three.js / WebGL',
    category: 'AI & Data Viz',
    level: '3D Spatial',
    proficiency: 89,
    appliedAt: 'KLM iMech & iVop Maintenance',
    impact: 'Interactive 3D aircraft part inspection and telemetry overlays for hangar engineers.',
  },
  {
    name: 'D3.js',
    category: 'AI & Data Viz',
    level: 'Analytics Viz',
    proficiency: 87,
    appliedAt: 'FinTech & Enterprise Telemetry',
    impact: 'Custom visual charts for investment analytics and system metrics.',
  },
  {
    name: 'Plotly.js',
    category: 'AI & Data Viz',
    level: 'Telemetry',
    proficiency: 85,
    appliedAt: 'Engineering Analytics Dashboards',
    impact: 'Interactive multi-series operational charts with responsive zoom.',
  },
  {
    name: 'GitHub Copilot',
    category: 'AI & Data Viz',
    level: 'AI Workflow',
    proficiency: 95,
    appliedAt: 'Daily Sogeti Engineering Workflow',
    impact: 'Accelerated feature scaffolding, legacy refactoring, and automated test generation.',
  },
  {
    name: 'Prompt Engineering',
    category: 'AI & Data Viz',
    level: 'AI Enablement',
    proficiency: 94,
    appliedAt: 'Enterprise Team Workflows',
    impact: 'Structured architectural prompts improving PR consistency and review throughput.',
  },
  {
    name: 'Google Analytics & A/B Testing',
    category: 'AI & Data Viz',
    level: 'Experimentation',
    proficiency: 90,
    appliedAt: 'Rabobank & ABN AMRO Journeys',
    impact: 'Front-end event telemetry, feature flags, and UX research conversion tracking.',
  },
  {
    name: 'WebSockets & REST Microservices',
    category: 'Architecture',
    level: 'Real-Time APIs',
    proficiency: 94,
    appliedAt: 'KLM iMech & Banking Portals',
    impact: 'Resilient bidirectional hangar telemetry and typed KVK/banking API orchestration.',
  },
  {
    name: 'Technical Governance & PRs',
    category: 'Architecture',
    level: 'Lead / Manager',
    proficiency: 96,
    appliedAt: 'Sogeti & TCS Scrum Teams',
    impact: 'Coding standards, ADR reviews, mentoring developers, and stakeholder alignment.',
  },
  {
    name: 'Jasmine & Karma',
    category: 'Testing & CI/CD',
    level: 'Angular Unit QA',
    proficiency: 92,
    appliedAt: 'Enterprise Banking Suites',
    impact: 'Comprehensive component and service test coverage gated in Azure & Jenkins CI.',
  },
];

export const FEATURED_CASE_STUDIES: CaseStudy[] = [
  {
    id: 'abn-amro',
    title: 'ABN AMRO / ICS Banking Portals',
    domain: 'Digital Banking · Sogeti',
    summary:
      'Consumer & commercial onboarding, KVK API company search, SSO authentication, and chargeback journeys built inside an Angular & Nx Signals monorepo.',
    challenge:
      'Complex multi-step commercial onboarding (authorised signatories, contact persons, extra cardholders) required strict validation, WCAG 2.2 compliance, and rapid localisation across teams.',
    architectureSolution:
      'Designed modular Nx domain libraries powered by Angular 18–21 Signals, reusable KVK Dutch Chamber of Commerce search components, and Copilot-assisted Playwright E2E regression suites.',
    metrics: ['35% Higher Productivity', '40% Client Satisfaction'],
    stack: ['Angular 21', 'Nx Signals', 'KVK API', 'WCAG 2.2'],
    accent: 'cyan',
    blueprintNodes: [
      {
        id: 'shell',
        label: 'ICS Portal Shell',
        layer: 'Angular 21 + SSO Auth',
        detail: 'Route-level lazy loading for Consumer & Commercial banking journeys with Lokalise i18n.',
      },
      {
        id: 'kvk',
        label: 'KVK Search Engine',
        layer: 'Reusable Nx Feature Lib',
        detail: 'Dutch Chamber of Commerce company lookup with Signals state & full Playwright coverage.',
      },
      {
        id: 'design',
        label: 'Shared UI & WCAG 2.2',
        layer: 'Accessible Design System',
        detail: 'Keyboard-navigable multi-step review/edit forms and ARIA-compliant validation patterns.',
      },
      {
        id: 'ci',
        label: 'Azure CI + Copilot QA',
        layer: 'Automated Delivery Gate',
        detail: 'Affected Nx builds, unit suites, and AI-assisted regression checks (+35% productivity).',
      },
    ],
  },
  {
    id: 'rabobank',
    title: 'Rabobank Self-Investment Platform',
    domain: 'Wealth & FinTech · TCS',
    summary:
      'Cross-platform web, iOS, and Android investment journeys backed by modular micro-frontends, shared Node UI libraries, and Google Analytics telemetry.',
    challenge:
      'Monolithic legacy investment screens slowed runtime rendering, delayed cross-platform releases, and required expensive manual regression cycles before every banking release.',
    architectureSolution:
      'Migrated 20+ legacy features into federated Angular micro-frontends with NgRx state, instrumented user-research event telemetry, and automated Cucumber BDD E2E suites.',
    metrics: ['60% Faster Performance', '75% Less Regression Time'],
    stack: ['Angular 15', 'Micro-Frontends', 'NgRx', 'Cucumber BDD'],
    accent: 'purple',
    blueprintNodes: [
      {
        id: 'mfe',
        label: 'Micro-Frontend Mesh',
        layer: '20+ Modernised Flows',
        detail: 'Decoupled self-investment domains delivering a 60% measured performance improvement.',
      },
      {
        id: 'omni',
        label: 'Omnichannel Runtime',
        layer: 'Browser · iOS · Android',
        detail: 'Shared Angular UI packages powering both desktop banking and native mobile journeys.',
      },
      {
        id: 'analytics',
        label: 'UX & Event Telemetry',
        layer: 'Google Analytics + A/B',
        detail: 'Front-end funnel instrumentation co-designed with UX research to optimise investment UX.',
      },
      {
        id: 'bdd',
        label: 'Cucumber BDD Grid',
        layer: 'Azure & Jenkins CI',
        detail: 'Automated acceptance suites reducing regression testing time and cost by 75%.',
      },
    ],
  },
  {
    id: 'klm-aviation',
    title: 'KLM Aviation Maintenance (iMech & iVop)',
    domain: 'Aviation & 3D WebGL · TCS',
    summary:
      'Real-time iPad apps for aircraft mechanics featuring interactive 3D Aircraft Models (Three.js / WebGL), socket APIs, and encrypted offline exports.',
    challenge:
      'Hangar engineers needed instant 3D spatial aircraft inspection on iPads alongside live maintenance status updates, even during intermittent tarmac connectivity.',
    architectureSolution:
      'Combined Three.js / WebGL & xeogl 3D rendering inside Ionic hybrid apps backed by WebSocket streams, REST APIs, and encrypted offline data export.',
    metrics: ['Real-Time 3D Hangar Sync', 'Encrypted Offline Export'],
    stack: ['Three.js / WebGL', 'xeogl', 'Socket APIs', 'Ionic'],
    accent: 'emerald',
    has3DPreview: true,
    blueprintNodes: [
      {
        id: 'webgl',
        label: '3D Hangar Viewport',
        layer: 'Three.js / WebGL / xeogl',
        detail: 'Interactive 3D aircraft part inspection running smoothly on field iPad hardware.',
      },
      {
        id: 'sockets',
        label: 'Live Telemetry Bus',
        layer: 'WebSockets + REST APIs',
        detail: 'Real-time maintenance task sync across mechanics and hangar control teams.',
      },
      {
        id: 'offline',
        label: 'Encrypted Local Vault',
        layer: 'Offline-First Hybrid Sync',
        detail: 'Resilient encrypted work-package export when tarmac network links drop.',
      },
      {
        id: 'hybrid',
        label: 'Ionic Field Shell',
        layer: 'Angular / React Hybrid',
        detail: 'Touch-optimised iMech & iVop workflows built for gloved field engineering usage.',
      },
    ],
  },
];

export const VISION_CARDS = [
  {
    id: 'ai-workflows',
    title: 'AI-Accelerated Workflows',
    subtitle: 'Copilot & Prompt-Driven Engineering',
    description:
      'Integrating GitHub Copilot agents and structured prompt engineering into feature scaffolding, legacy refactoring, and automated Playwright/Jest test generation.',
    accent: 'cyan' as const,
  },
  {
    id: 'green-web',
    title: 'Green & Sustainable Web',
    subtitle: 'Low-Energy Core Web Vitals',
    description:
      'Reducing digital carbon footprints through aggressive bundle splitting, route-level lazy loading, tree-shaken Nx libraries, and lean reactive Signals.',
    accent: 'emerald' as const,
  },
  {
    id: 'inclusive-ui',
    title: 'Inclusive Human-Centric UI',
    subtitle: 'WCAG 2.1/2.2 Universal Design',
    description:
      'Crafting semantic HTML, ARIA patterns, and full keyboard-first navigation so banking and enterprise journeys work effortlessly for every human.',
    accent: 'purple' as const,
  },
];

export interface AiWorkflowBlueprint {
  id: string;
  label: string;
  title: string;
  domainContext: string;
  impactLabel: string;
  prompt: string;
  outputTitle: string;
  outputCode: string;
  guardrails: string[];
}

export const AI_WORKFLOW_LABS: AiWorkflowBlueprint[] = [
  {
    id: 'nx-signals',
    label: 'Nx & Signals',
    title: 'Legacy NgModule -> Angular 21 Signals Migration',
    domainContext: 'ABN AMRO / ICS Commercial Banking Monorepo',
    impactLabel: 'Fine-grained reactivity · Zero Zone.js overhead',
    prompt: `Role: Lead Angular Architect (Nx Monorepo).
Task: Refactor KvkSearchComponent from RxJS BehaviorSubject + NgModule into an Angular 21 standalone component using Signal Store & strict TypeScript 5.
Constraints:
1. Enforce Nx @scope/domain-kvk library boundaries.
2. Debounce KVK lookup via rxResource / signal effects with clean cancellation.
3. Preserve WCAG 2.2 ARIA live status announcements.`,
    outputTitle: 'Synthesised Signal Store Pattern',
    outputCode: `export const KvkSearchStore = signalStore(
  withState({ query: '', results: [] as KvkCompany[], loading: false }),
  withMethods((store, kvkApi = inject(KvkGatewayService)) => ({
    search: rxMethod<string>(pipe(
      debounceTime(300),
      distinctUntilChanged(),
      tap(() => patchState(store, { loading: true })),
      switchMap((q) => kvkApi.lookupCompany(q)),
      tap((results) => patchState(store, { results, loading: false }))
    ))
  }))
);`,
    guardrails: [
      'Verify Nx affected:lint & module-boundary rules pass in Azure Pipelines',
      'Audit signal computed graph to prevent redundant API calls',
      'Confirm screen-reader aria-live="polite" result counts',
    ],
  },
  {
    id: 'playwright-e2e',
    label: 'Playwright QA',
    title: 'AI-Authored KVK & Signatory E2E Regression Suite',
    domainContext: 'Commercial Onboarding · Automated CI Gates',
    impactLabel: '+35% Delivery Speed · Deterministic CI Coverage',
    prompt: `Role: Senior QA & Frontend Engineer.
Task: Generate a Playwright E2E spec for the Commercial Signatory + KVK Company Search flow.
Requirements:
- Use semantic accessible locators (getByRole, getByLabel) only — no brittle CSS selectors.
- Assert keyboard-only Tab/Enter navigation & error summary focus management.
- Stub KVK API edge cases (timeout + invalid CoC number).`,
    outputTitle: 'Accessible Playwright Spec',
    outputCode: `test('authorised signatory selects KVK entity via keyboard', async ({ page }) => {
  await page.getByLabel('Chamber of Commerce (KVK) number').fill('34101234');
  await page.getByRole('button', { name: 'Search KVK Registry' }).click();
  await expect(page.getByRole('status')).toContainText('1 matching company found');
  await page.getByRole('button', { name: 'Confirm Signatory Details' }).press('Enter');
  await expect(page.getByRole('heading', { name: 'Review & Submit' })).toBeVisible();
});`,
    guardrails: [
      'Enforce role/label-first locators to couple E2E stability with WCAG compliance',
      'Validate deterministic mock fixtures in Azure DevOps PR checks',
      'Review edge-case assertions manually before merge approval',
    ],
  },
  {
    id: 'wcag-audit',
    label: 'WCAG 2.2 A11y',
    title: 'Automated Accessibility & Semantic ARIA Hardening',
    domainContext: 'Dutch Banking Compliance (WCAG 2.1 / 2.2 AA)',
    impactLabel: '100% Keyboard Accessible · Compliant Banking Flows',
    prompt: `Role: Accessibility Specialist.
Task: Audit multi-step Extra-Cardholder form template for WCAG 2.2 Level AA compliance.
Check: Focus order across step transitions, explicit aria-describedby error binding, 4.5:1 contrast, and Lokalise i18n screen-reader labels.`,
    outputTitle: 'WCAG 2.2 Hardened Control',
    outputCode: `<label for="cardholder-iban" class="text-sm font-medium">IBAN Account</label>
<input
  id="cardholder-iban"
  [attr.aria-invalid]="ibanCtrl.invalid && ibanCtrl.touched"
  aria-describedby="iban-hint iban-error"
  autocomplete="off"
/>
<p id="iban-error" role="alert" class="text-xs">
  @if (ibanCtrl.hasError('pattern')) { {{ 'VALIDATION.IBAN' | translate }} }
</p>`,
    guardrails: [
      'Verify with VoiceOver / NVDA keyboard-only navigation walkthrough',
      'Check programmatic focus shift to main heading or error summary on step submit',
      'Validate Lokalise translation keys for screen-reader punctuation',
    ],
  },
  {
    id: 'pr-governance',
    label: 'PR & ADR Lead',
    title: 'Engineering Lead PR Governance & ADR Synthesis',
    domainContext: 'Team Mentoring & Architectural Consistency',
    impactLabel: 'Cross-Team Standards · Faster Onboarding',
    prompt: `Role: Frontend Engineering Lead.
Task: Review feature PR adding a shared analytics event directive across 3 Nx portals.
Inspect: Bundle tree-shaking impact, PII redaction before Google Analytics dispatch, unit test coverage, and draft a concise ADR summary for the team wiki.`,
    outputTitle: 'PR Governance & ADR Summary',
    outputCode: `ADR-014: Shared Telemetry Directive (@mkg/analytics)
• Decision: Standalone directive with Signals input + PII scrubber allowlist.
• Impact: +1.1 kB gzipped; zero side effects when feature flag disabled.
• Governance Check: 100% Jest coverage verified; zero blocking main-thread listeners.`,
    guardrails: [
      'Never permit raw PII or IBAN strings in analytics event payloads',
      'Pair every architectural review with constructive mentoring notes',
      'Verify bundle budget thresholds in Azure Pipelines before release',
    ],
  },
];

export const AI_TWIN_PROMPTS = [
  'Tell me about his Nx & Angular experience',
  'What are his biggest project metrics?',
  'How does he lead teams & govern PRs?',
  'Tell me about his KLM 3D aviation and banking work',
];

export interface AiTwinAction {
  label: string;
  actionType: 'scroll' | 'cv' | '3d';
  target?: string;
}

export interface AiTwinResponse {
  text: string;
  actions?: AiTwinAction[];
}

export function getAiTwinReply(input: string): AiTwinResponse {
  const q = input.toLowerCase();

  if (q.includes('lead') || q.includes('manage') || q.includes('govern') || q.includes('mentor') || q.includes('pr')) {
    return {
      text: 'As a Front-End Engineering Lead / Manager, Mohit leads pull-request governance, mentors engineers across Agile Scrum teams, drives cross-functional alignment (POs, UX, Backend, QA), and shares architecture practices in Sogeti’s Cloud & Development Interaction community. You can inspect or download his Engineering Lead / Manager CV directly!',
      actions: [
        { label: 'Open Manager CV', actionType: 'cv' },
        { label: 'View Timeline', actionType: 'scroll', target: '#timeline' },
      ],
    };
  }

  if (q.includes('sogeti') || q.includes('abn') || q.includes('ics') || q.includes('kvk')) {
    return {
      text: 'At Sogeti Netherlands (Sep 2023 – Present) for ABN AMRO / ICS, Mohit leads Angular 18–21 & Nx Monorepo features across consumer & commercial portals—including signatory onboarding, reusable KVK company lookup, SSO, Lokalise i18n, and WCAG 2.2 accessibility—delivering +35% client productivity and +40% satisfaction.',
      actions: [
        { label: 'Inspect ABN AMRO Case Study', actionType: 'scroll', target: '#portfolio' },
        { label: 'Open CV Dossier', actionType: 'cv' },
      ],
    };
  }

  if (q.includes('klm') || q.includes('aviation') || q.includes('webgl') || q.includes('three')) {
    return {
      text: 'For KLM Royal Dutch Airlines & United Airlines (via TCS), Mohit engineered the iMech & iVop iPad aviation maintenance apps using Angular, React, Ionic, Three.js / WebGL, xeogl, real-time WebSockets, and encrypted offline exports. Launch the interactive 3D Aircraft WebGL preview below!',
      actions: [
        { label: 'Launch 3D Aircraft Model', actionType: '3d' },
        { label: 'View Aviation Case Study', actionType: 'scroll', target: '#portfolio' },
      ],
    };
  }

  if (q.includes('magic') || q.includes('dell') || q.includes('ford') || q.includes('award')) {
    return {
      text: 'Earlier milestones include cutting deployment time by 41% at Magic Software (ePub Reader Chrome Extension & portals), winning the 2014 Dell Champion & Bronze Awards after building 40+ UI components & 15+ banking POCs (Bank of Ireland, AIB, Experian), and optimising JavaScript performance for Ford Motor Company (GPD).',
      actions: [{ label: 'Explore Career Timeline', actionType: 'scroll', target: '#timeline' }],
    };
  }

  if (q.includes('nx') || q.includes('angular') || q.includes('architecture') || q.includes('signal')) {
    return {
      text: 'Mohit brings 10+ years of Angular mastery from Angular 2 through Angular 21, Signals, NgRx Signal Store, and Nx Monorepos. He designs strict library boundaries, federated micro-frontends, and WCAG 2.1/2.2 accessible Design Systems.',
      actions: [
        { label: 'Inspect Tech Stack Matrix', actionType: 'scroll', target: '#tech-stack' },
        { label: 'Try AI Workflow Lab', actionType: 'scroll', target: '#ai-sustainability' },
      ],
    };
  }

  if (q.includes('metric') || q.includes('project') || q.includes('impact') || q.includes('rabobank')) {
    return {
      text: 'Key verified outcomes: +60% performance lift migrating 20+ Rabobank legacy flows to micro-frontends, -75% regression time via Cucumber BDD in Azure/Jenkins CI, +35% productivity & +40% satisfaction at ABN AMRO / ICS, and -41% deployment time at Magic Software.',
      actions: [
        { label: 'Run Impact Simulator', actionType: 'scroll', target: '#ai-sustainability' },
        { label: 'Inspect Case Studies', actionType: 'scroll', target: '#portfolio' },
      ],
    };
  }

  if (q.includes('ai') || q.includes('sustain') || q.includes('green') || q.includes('copilot') || q.includes('prompt')) {
    return {
      text: 'Mohit integrates GitHub Copilot and structured prompt engineering into daily implementation, legacy refactoring, PR governance, and Playwright/Jest test authoring. For Green Web sustainability, he applies Nx tree-shaking, route lazy loading, fine-grained Angular Signals, and WCAG 2.2 inclusive performance.',
      actions: [{ label: 'Open AI Workflow Lab', actionType: 'scroll', target: '#ai-sustainability' }],
    };
  }

  if (q.includes('contact') || q.includes('hire') || q.includes('availab') || q.includes('location') || q.includes('email')) {
    return {
      text: 'Mohit is based in Almere, Netherlands and open to Lead Front-End Engineer / Frontend Architect / Engineering Lead opportunities. Reach him at mohit0313@gmail.com, +31 629325362, or linkedin.com/in/mkglooks. Languages: English (Fluent) and Hindi (Native).',
      actions: [
        { label: 'Go to Contact Uplink', actionType: 'scroll', target: '#contact' },
        { label: 'Download CV PDF', actionType: 'cv' },
      ],
    };
  }

  return {
    text: 'Mohit Kumar Gupta is a Senior / Lead Front-End Engineer & Frontend Architect in Almere, Netherlands with 15+ years across Digital Banking (ABN AMRO / ICS, Rabobank), Aviation (KLM, United Airlines), and Enterprise Tech (Dell COE, Ford GPD). Ask about his architecture, leadership, metrics, AI workflows, or try the Role-Fit Matcher tab!',
    actions: [
      { label: 'Open CV Dossier', actionType: 'cv' },
      { label: 'Explore Timeline', actionType: 'scroll', target: '#timeline' },
    ],
  };
}

export interface RoleFitPreset {
  id: string;
  label: string;
  text: string;
}

export const ROLE_FIT_PRESETS: RoleFitPreset[] = [
  {
    id: 'lead-arch',
    label: 'Lead Angular / Nx Architect',
    text: 'Looking for a Lead Frontend Architect in the Netherlands with Angular 18-21, Signals, Nx Monorepos, Micro-Frontends, WCAG 2.2 accessibility, Playwright E2E, and Azure DevOps CI/CD in digital banking.',
  },
  {
    id: 'eng-lead',
    label: 'Frontend Engineering Lead / Manager',
    text: 'Hiring an Engineering Lead to mentor frontend developers, lead PR governance, align PO/UX/backend stakeholders, run A/B testing & analytics, and drive AI Copilot adoption across Scrum teams.',
  },
  {
    id: 'ai-3d',
    label: 'AI & 3D WebGL Specialist',
    text: 'Need a Senior Frontend Engineer experienced with Three.js / WebGL 3D visualization, real-time WebSockets, React/Angular hybrid apps, and GitHub Copilot prompt engineering.',
  },
];

export interface RoleFitAnalysis {
  score: number;
  recommendedCv: 'Senior / Lead Front-End CV' | 'Engineering Lead / Manager CV';
  matchedCapabilities: string[];
  relevantEvidence: string[];
  summary: string;
}

const MATCH_RULES: { keywords: string[]; capability: string; evidence: string; weight: number }[] = [
  {
    keywords: ['angular', 'signal', 'rxjs', 'ngrx', 'typescript'],
    capability: 'Angular (2–21), Signals & Strict TypeScript 5',
    evidence: '10+ yrs production Angular across ABN AMRO / ICS & Rabobank (+60% perf)',
    weight: 18,
  },
  {
    keywords: ['nx', 'monorepo', 'micro-frontend', 'microfrontend', 'mfe', 'design system', 'architecture', 'architect'],
    capability: 'Nx Monorepos, Micro-Frontends & Design Systems',
    evidence: 'ABN AMRO Nx monorepo (+35% productivity) & 20+ Rabobank MFE migrations',
    weight: 18,
  },
  {
    keywords: ['lead', 'manager', 'mentor', 'govern', 'scrum', 'stakeholder', 'team', 'pr', 'review'],
    capability: 'Engineering Leadership, Mentoring & PR Governance',
    evidence: 'Technical Lead at Sogeti & TCS; Dell Champion Award & Cloud Community contributor',
    weight: 16,
  },
  {
    keywords: ['ai', 'copilot', 'prompt', 'llm', 'automation'],
    capability: 'GitHub Copilot & Prompt Engineering Workflows',
    evidence: 'Daily Copilot implementation, refactoring & automated E2E synthesis at Sogeti',
    weight: 14,
  },
  {
    keywords: ['wcag', 'accessib', 'a11y', 'aria', 'keyboard', 'localis', 'i18n'],
    capability: 'WCAG 2.1 / 2.2 AA Accessibility & Localisation',
    evidence: 'Compliant consumer & commercial banking portals with Lokalise & semantic ARIA',
    weight: 12,
  },
  {
    keywords: ['playwright', 'cypress', 'jest', 'cucumber', 'bdd', 'test', 'qa', 'azure', 'ci/cd', 'jenkins'],
    capability: 'Playwright, Cypress, Cucumber BDD & Azure DevOps CI',
    evidence: '-75% regression time at Rabobank + full KVK automated test suites at ABN AMRO',
    weight: 12,
  },
  {
    keywords: ['3d', 'webgl', 'three', 'three.js', 'socket', 'websocket', 'ionic', 'react', 'aviation', 'klm'],
    capability: 'Three.js / WebGL 3D, WebSockets & Hybrid Apps',
    evidence: 'KLM & United Airlines iMech / iVop 3D hangar maintenance iPad applications',
    weight: 12,
  },
  {
    keywords: ['bank', 'fintech', 'payment', 'analytics', 'a/b', 'feature flag', 'kvk', 'sso'],
    capability: 'Digital Banking, KVK/SSO & Analytics Experimentation',
    evidence: '8+ yrs FinTech across ABN AMRO, Rabobank, Bank of Ireland, AIB & Experian',
    weight: 12,
  },
];

export function analyzeRoleFit(rawInput: string): RoleFitAnalysis {
  const q = rawInput.toLowerCase();
  const matchedCapabilities: string[] = [];
  const relevantEvidence: string[] = [];
  let earned = 32; // base 15+ yr enterprise engineering baseline

  for (const rule of MATCH_RULES) {
    if (rule.keywords.some((kw) => q.includes(kw))) {
      matchedCapabilities.push(rule.capability);
      relevantEvidence.push(rule.evidence);
      earned += rule.weight;
    }
  }

  if (matchedCapabilities.length === 0) {
    matchedCapabilities.push(
      'Enterprise Frontend Architecture (15+ Years)',
      'Angular 2–21, Nx Monorepos & TypeScript 5',
      'AI-Assisted Delivery & WCAG 2.2 Quality'
    );
    relevantEvidence.push(
      'Sogeti / ABN AMRO ICS (+35% productivity, +40% satisfaction)',
      'TCS / Rabobank & KLM (+60% perf, -75% QA regression, 3D WebGL)'
    );
    earned = 86;
  }

  const isManagerFocus =
    q.includes('manager') ||
    q.includes('lead') ||
    q.includes('mentor') ||
    q.includes('govern') ||
    q.includes('stakeholder');

  const score = Math.min(99, Math.max(76, earned));
  const recommendedCv = isManagerFocus
    ? 'Engineering Lead / Manager CV'
    : 'Senior / Lead Front-End CV';

  return {
    score,
    recommendedCv,
    matchedCapabilities: matchedCapabilities.slice(0, 5),
    relevantEvidence: relevantEvidence.slice(0, 4),
    summary: isManagerFocus
      ? 'Strong executive leadership & governance alignment across Agile Scrum teams, PR standards, stakeholder alignment, and AI enablement.'
      : 'High hands-on architectural alignment across modern Angular/Nx systems, automated QA, accessible UI, and AI-assisted delivery.',
  };
}
