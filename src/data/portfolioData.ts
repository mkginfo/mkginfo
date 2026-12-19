export type TechCategory =
  | 'All'
  | 'Front-End'
  | 'Architecture'
  | 'State Management'
  | 'Hybrid Apps'
  | 'Backend & Integration'
  | 'Testing'
  | 'Engineering & Delivery'
  | 'AI-Assisted Engineering'
  | 'UI, Analytics & Viz';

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
  sectorContext?: string;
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
  status: 'Active Production' | 'Exploring';
  domainContext: string;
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
  engineeringApproach: string;
  architectureSolution: string;
  myContribution: string;
  metrics: string[];
  stack: string[];
  accent: 'cyan' | 'purple' | 'emerald';
  has3DPreview?: boolean;
  blueprintNodes: BlueprintNode[];
}

export const PORTFOLIO_PROFILE = {
  brandCode: 'Mohit Kumar Gupta',
  statusPill: '15+ Years Enterprise Engineering · Almere, Netherlands',
  name: 'Mohit Kumar Gupta',
  subtitle: 'Senior / Lead Front-End Engineer | Frontend Architect',
  heroHeadline: 'Building Scalable Digital Experiences with Modern Engineering & AI',
  heroSupporting:
    'I am naturally curious about solving complex engineering challenges. I enjoy architecting scalable digital solutions, exploring emerging technologies and bringing people together to build accessible, high-performing and sustainable digital experiences.',
  tagline: 'Think Beyond Code | Build Better Together | Embrace Innovation',
  location: 'Almere, Netherlands',
  email: 'mohit0313@gmail.com',
  phone: '+31 629325362',
  linkedin: 'https://linkedin.com/in/mkglooks',
  github: 'https://github.com/mkginfo',
  cvPdfPath: '/assets/cv/Mohit_Kumar_Gupta_Standard_Senior_Lead_Frontend_CV_fbf1518f.pdf',
  cvManagerPdfPath:
    '/assets/cv/Mohit_Kumar_Gupta_Frontend_Manager_Engineering_Lead_CV_f57e8991.pdf',
  cvInfographicPath: '/assets/cv/Mohit_Kumar_Gupta_Infographic_Resume.png',
  cvLeadershipInfographicPath: '/assets/cv/Mohit_Kumar_Gupta_Leadership_Infographic_Resume.png',
  cvCareerJourneyInfographicPath: '/assets/cv/Mohit_Kumar_Gupta_Career_Journey_Infographic.png',
  // Client-free local architectural infographic banners
  bannerBuildingNext: '/assets/aistudio/Mohit_Kumar_Gupta__Building_What_s_Next-3_f19fb438.png',
  bannerLeadershipCyber: '/assets/aistudio/Neon-Cyber_Engineering_Leadership_Banner-2_8382ae64.png',
  bannerBeyondCode: '/assets/aistudio/Mohit_Kumar_Gupta__Engineering_Beyond_Code-4_41868f03.png',
  bannerLegacy: '/assets/aistudio/Mohit_Kumar_Gupta__Neon_Engineering_Legacy-1_5627d34d.png',
  bannerLeadershipDeck:
    '/assets/aistudio/Mohit_Kumar_Gupta__Neon_Tech_Leadership_Infographic-5_eb781a4f.png',
  portrait: '/assets/aistudio/image_1c9faab6.png',
  languages: 'English (Fluent), Hindi (Native)',
  otherIndustries: 'Other enterprise domains include Media, Hospitality, and Credit Systems.',
  footerTagline: 'Think Beyond Code | Build Better Together | Embrace Innovation',
};

export const BANNER_STATS = [
  {
    id: 'enterprise',
    targetNumber: 15,
    suffix: '+ Years',
    value: '15+ Years',
    label: 'Enterprise Technology',
    description: 'End-to-end scalable platforms & web ecosystems',
    tone: 'cyan' as const,
  },
  {
    id: 'banking',
    targetNumber: 8,
    suffix: '+ Years',
    value: '8+ Years',
    label: 'Digital Banking',
    description: 'Commercial onboarding, KVK API, SSO & investments',
    tone: 'purple' as const,
  },
  {
    id: 'aviation',
    targetNumber: 4,
    suffix: '+ Years',
    value: '4+ Years',
    label: 'Aviation',
    description: 'Real-time 3D WebGL field & hangar maintenance',
    tone: 'emerald' as const,
  },
  {
    id: 'education',
    targetNumber: 2,
    suffix: '+ Years',
    value: '2+ Years',
    label: 'Education',
    description: 'Digital learning portals & Chrome Extensions',
    tone: 'purple' as const,
  },
  {
    id: 'coe',
    targetNumber: 4,
    suffix: '+ Years',
    value: '4+ Years',
    label: 'Center of Excellence',
    description: 'Reusable component libraries & rapid SPA POCs',
    tone: 'cyan' as const,
  },
];

export const BANNER_TECH_RIBBON: {
  label: string;
  short: string;
  category: Exclude<TechCategory, 'All'>;
}[] = [
  { label: 'Angular', short: 'Ng', category: 'Front-End' },
  { label: 'TypeScript', short: 'TS', category: 'Front-End' },
  { label: 'React', short: 'Re', category: 'Front-End' },
  { label: 'Vue.js', short: 'Vu', category: 'Front-End' },
  { label: 'Nx Monorepos', short: 'Nx', category: 'Architecture' },
  { label: 'Signals', short: 'Sg', category: 'State Management' },
  { label: 'RxJS', short: 'Rx', category: 'State Management' },
  { label: 'Ionic', short: 'Io', category: 'Hybrid Apps' },
  { label: 'Playwright', short: 'PW', category: 'Testing' },
  { label: 'Cypress', short: 'Cy', category: 'Testing' },
  { label: 'GitHub Copilot', short: 'AI', category: 'AI-Assisted Engineering' },
  { label: 'Three.js / WebGL', short: '3D', category: 'UI, Analytics & Viz' },
];

export interface CoreCapabilityPanel {
  id: string;
  code: string;
  title: string;
  description: string;
  bullets: string[];
  accent: 'cyan' | 'purple' | 'emerald';
}

export const CORE_CAPABILITY_PANELS: CoreCapabilityPanel[] = [
  {
    id: 'scalable-architecture',
    code: 'A',
    title: 'Scalable Architecture',
    description: 'Modular frontend foundations engineered for multi-team enterprise velocity.',
    bullets: [
      'Nx Monorepos',
      'Micro-Frontends',
      'Reusable Component Libraries',
      'Design Systems',
      'Modular & Maintainable Architecture',
      'Enterprise Application Development',
    ],
    accent: 'purple',
  },
  {
    id: 'ai-driven',
    code: 'B',
    title: 'AI-Driven Engineering',
    description: 'Pragmatic Copilot and prompt workflows amplifying code quality and delivery speed.',
    bullets: [
      'GitHub Copilot',
      'Prompt Engineering',
      'AI-Assisted Development',
      'Code Refactoring',
      'Automated Test Authoring',
      'Developer Productivity',
    ],
    accent: 'cyan',
  },
  {
    id: 'quality-a11y',
    code: 'C',
    title: 'Quality & Accessibility',
    description: 'Inclusive, resilient, and rigorously tested user journeys built to WCAG standards.',
    bullets: [
      'WCAG 2.1 / 2.2 Compliance',
      'Semantic HTML, ARIA & Keyboard UX',
      'Responsive Design',
      'Unit, BDD & E2E Testing',
      'Performance Optimisation & Core Web Vitals',
    ],
    accent: 'emerald',
  },
  {
    id: 'leadership',
    code: 'D',
    title: 'Engineering Leadership',
    description: 'People-first mentoring, pull-request governance, and cross-functional alignment.',
    bullets: [
      'Technical Mentoring',
      'Code Reviews & Quality Standards',
      'Architectural Collaboration',
      'Agile Scrum & Kanban',
      'Stakeholder Communication & Knowledge Sharing',
    ],
    accent: 'purple',
  },
  {
    id: 'analytics-innovation',
    code: 'E',
    title: 'Analytics & Innovation',
    description: 'Data-informed experimentation paired with 3D WebGL and real-time telemetry.',
    bullets: [
      'A/B Testing & Feature Flags',
      'Google Analytics',
      'Frontend Event Measurement',
      'D3.js & Plotly.js Data Visualisation',
      'Three.js, WebGL & Emerging Tech',
    ],
    accent: 'cyan',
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
      '15+ years leading front-end engineering teams across regulated Dutch digital banking and international aviation—delivering verified runtime speedups, automated regression savings, and elevated stakeholder satisfaction.',
    keyFocus: [
      '+35% Engineering Productivity',
      '+60% Runtime Performance',
      'Dell Champion & Bronze Awards',
    ],
    recommendedPrompt: 'What are his verified project outcomes?',
  },
  {
    id: 'architect',
    label: 'Architecture & AI Lens',
    headline: 'Nx Monorepos, Angular Signals, WebGL & AI Workflows',
    brief:
      'Architects scalable Nx micro-frontends, strict TypeScript 5 design systems, and Three.js / WebGL spatial interfaces while embedding GitHub Copilot & prompt workflows into daily coding and automated Playwright E2E authoring.',
    keyFocus: [
      'Angular & Signals',
      'Nx Monorepos & Micro-Frontends',
      'Copilot & Playwright Automation',
    ],
    recommendedPrompt: 'Tell me about his Nx & Angular experience',
  },
  {
    id: 'domain',
    label: 'Domain & Industry Lens',
    headline: 'Digital Banking, Aviation 3D & Center of Excellence',
    brief:
      '8+ years in regulated digital banking (commercial onboarding, KVK company lookup, SSO, investments), 4+ years in real-time 3D aviation maintenance apps, 4+ years in UX Centers of Excellence, plus Education, Media, Hospitality, and Credit.',
    keyFocus: [
      'Commercial Banking & KVK API',
      '3D Aviation Maintenance Apps',
      'WCAG 2.1 / 2.2 Accessibility',
    ],
    recommendedPrompt: 'Tell me about his banking and 3D aviation engineering work',
  },
];

export const CAREER_TIMELINE: TimelineEntry[] = [
  {
    id: 'sogeti',
    period: 'Sep 2023 – Present',
    role: 'Expert Front-End Developer & Technical Lead',
    company: 'Sogeti Netherlands B.V.',
    domain: 'Digital Banking Sector',
    sectorContext: 'Consumer & Commercial Digital Card & Banking Portals (Netherlands)',
    location: 'Netherlands',
    highlightBadge: '+35% Productivity · +40% Satisfaction',
    summary:
      'Guiding modern Angular & Nx Monorepo architecture, pull-request governance, and AI-assisted engineering workflows for regulated European consumer and commercial banking portals.',
    achievements: [
      'Engineered commercial banking onboarding, contact-person management, authorised-signatory, extra-cardholder, and reusable KVK company search journeys using Angular, Nx Monorepo, and Signals.',
      'Delivered authentication/SSO, payment, transaction, and chargeback journeys alongside WCAG 2.1/2.2 accessibility, localisation, and Azure DevOps CI/CD stability.',
      'Led pull-request reviews, shared architectural practices across engineering communities, and embedded GitHub Copilot & prompt engineering to raise productivity by 35% and stakeholder satisfaction by 40%.',
    ],
    metrics: [
      { label: 'Developer Productivity Gain', value: '+35%', percent: 78 },
      { label: 'Stakeholder Satisfaction Lift', value: '+40%', percent: 84 },
      { label: 'WCAG 2.1/2.2 Standards Alignment', value: 'AA Compliant', percent: 96 },
    ],
    tags: ['Angular', 'Nx Monorepo', 'Signals', 'KVK API', 'WCAG 2.2', 'Azure DevOps'],
    aiQuestion: 'Tell me about Mohit’s current work at Sogeti Netherlands',
  },
  {
    id: 'tcs',
    period: 'May 2016 – Aug 2023',
    role: 'Assistant Consultant – Lead Front-End Developer',
    company: 'Tata Consultancy Services',
    domain: 'Banking & Aviation 3D Sectors',
    sectorContext: 'Retail Investment Banking & International Aviation Maintenance',
    location: 'Netherlands',
    highlightBadge: '+60% Performance · -75% Regression Time',
    summary:
      'Directed front-end modernisation, micro-frontend architecture, 3D WebGL aviation maintenance applications, and automated BDD testing across digital banking and aviation programmes.',
    achievements: [
      'Migrated 20+ legacy investment flows into modular micro-frontends and modern Angular (+60% performance improvement) supporting web, iOS, and Android.',
      'Reduced regression testing time and cost by 75% using Cucumber BDD and automated unit testing integrated into Azure Pipelines and Jenkins.',
      'Built 3D WebGL aviation maintenance tablet applications using Three.js, WebGL, Ionic, real-time WebSocket APIs, and encrypted offline exports.',
    ],
    metrics: [
      { label: 'Runtime Performance Lift', value: '+60%', percent: 88 },
      { label: 'Regression Time & Cost Reduction', value: '-75%', percent: 92 },
      { label: 'Legacy Flows Modernised', value: '20+ Journeys', percent: 85 },
    ],
    tags: ['Micro-Frontends', 'Angular', 'NgRx', 'Three.js / WebGL', 'Cucumber BDD', 'Ionic'],
    aiQuestion: 'Explain Mohit’s impact across banking modernisation and 3D aviation at TCS',
  },
  {
    id: 'magic',
    period: 'Aug 2014 – May 2016',
    role: 'IT Analyst – Front-End Developer',
    company: 'Magic Software Private Limited',
    domain: 'Education & Digital Publishing',
    sectorContext: 'Educational Technology & Interactive Reader Platforms',
    location: 'Noida, India',
    highlightBadge: '-41% Deployment Time',
    summary:
      'Delivered responsive mobile-first digital education applications, administration portals, and interactive Chrome browser extensions.',
    achievements: [
      'Built an interactive ePub Reader Chrome Extension, support webapp, and administration portal with responsive mobile-first design principles.',
      'Refactored high-volume legacy applications to improve maintainability and reduce deployment time by 41%.',
    ],
    metrics: [
      { label: 'Deployment Time Reduction', value: '-41%', percent: 76 },
      { label: 'Core Education Platforms', value: '3 Apps', percent: 80 },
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
    sectorContext: 'Enterprise Financial Services, Credit & Banking Portals',
    location: 'Noida, India',
    highlightBadge: 'Dell Champion & Bronze Awards (2014)',
    summary:
      'UX Center of Excellence engineer crafting reusable UI component kits, customisable controls, and rapid single-page proofs of concept for financial institutions.',
    achievements: [
      'Designed 40+ reusable UI components, 25+ customisable controls, and 15+ single-page application POCs across financial services and credit journeys.',
      'Awarded both the Dell Champion Award (2014) and Dell Bronze Award (2014) for technical delivery, capability building, and solution development.',
    ],
    metrics: [
      { label: 'Reusable UI Components Built', value: '40+ Kits', percent: 90 },
      { label: 'Enterprise SPA POCs', value: '15+ POCs', percent: 82 },
    ],
    tags: ['Center of Excellence', '40+ UI Components', 'SPA POCs', 'Banking UI'],
    aiQuestion: 'Tell me about Mohit’s Dell Champion Award and UX COE work',
  },
  {
    id: 'elite',
    period: 'Aug 2011 – Dec 2012',
    role: 'Software Developer',
    company: 'Elite Coders Software Technologies',
    domain: 'Enterprise Web Engineering',
    sectorContext: 'Global Enterprise Development Platform',
    location: 'Noida, India',
    highlightBadge: 'Enterprise Client Performance Tuning',
    summary:
      'Focused on client-side performance diagnostics and JavaScript bottleneck resolution across large-scale global enterprise web platforms.',
    achievements: [
      'Diagnosed and eliminated JavaScript performance bottlenecks across large-scale enterprise development platforms and multi-environment builds.',
    ],
    metrics: [
      { label: 'Client-Side Performance Focus', value: 'Enterprise Web', percent: 74 },
    ],
    tags: ['JavaScript', 'Performance Tuning', 'Enterprise Web'],
    aiQuestion: 'Tell me about Mohit’s early enterprise performance work at Elite Coders',
  },
];

export const TECH_MATRIX: TechSkill[] = [
  // Front-End
  {
    name: 'Angular',
    category: 'Front-End',
    status: 'Active Production',
    domainContext: 'Enterprise Banking & Hybrid Portals (v2–v21)',
    impact: 'Architected Signals-driven enterprise banking and hybrid platforms across versions.',
  },
  {
    name: 'TypeScript',
    category: 'Front-End',
    status: 'Active Production',
    domainContext: 'Monorepo Libraries & Regulated APIs',
    impact: 'Strict end-to-end type contracts across shared API schemas and UI libraries.',
  },
  {
    name: 'JavaScript',
    category: 'Front-End',
    status: 'Active Production',
    domainContext: '15+ Years Core Web Engineering',
    impact: 'Performance optimisation, browser extensions, and resilient runtime engineering.',
  },
  {
    name: 'React',
    category: 'Front-End',
    status: 'Active Production',
    domainContext: 'Modular Interfaces & Aviation Field Apps',
    impact: 'Built responsive modular interfaces and interactive 3D/AI web views.',
  },
  {
    name: 'Vue.js',
    category: 'Front-End',
    status: 'Active Production',
    domainContext: 'Enterprise Web Initiatives',
    impact: 'Progressive component architecture for fast cross-team web delivery.',
  },
  {
    name: 'HTML5',
    category: 'Front-End',
    status: 'Active Production',
    domainContext: 'WCAG 2.1 / 2.2 Semantic Foundations',
    impact: 'Landmark-first semantic markup enabling reliable screen-reader and keyboard UX.',
  },
  {
    name: 'CSS3',
    category: 'Front-End',
    status: 'Active Production',
    domainContext: 'Responsive & Accessible Styling',
    impact: 'Fluid grids, adaptive multi-theme tokens, and compositor-friendly transitions.',
  },
  {
    name: 'SCSS',
    category: 'Front-End',
    status: 'Active Production',
    domainContext: 'Enterprise Design Systems',
    impact: 'Tokenised mixins and modular component stylesheets across portals.',
  },
  // Architecture
  {
    name: 'Nx Monorepos',
    category: 'Architecture',
    status: 'Active Production',
    domainContext: 'Enterprise Digital Banking Workspaces',
    impact: 'Affected-only CI caching, strict library boundaries, and +35% developer productivity.',
  },
  {
    name: 'Micro-Frontends',
    category: 'Architecture',
    status: 'Active Production',
    domainContext: 'Financial Investment Modernisation',
    impact: 'Migrated 20+ legacy features to modular micro-frontends (+60% performance lift).',
  },
  {
    name: 'Reusable Component Libraries',
    category: 'Architecture',
    status: 'Active Production',
    domainContext: 'Center of Excellence & Multi-Portal UI',
    impact: '40+ shared UI components accelerating cross-squad onboarding and consistency.',
  },
  {
    name: 'Design Systems',
    category: 'Architecture',
    status: 'Active Production',
    domainContext: 'Cross-Brand Accessibility & Tokens',
    impact: 'Tokenised, WCAG-verified component foundations across regulated web portals.',
  },
  {
    name: 'Scalable UI Architecture',
    category: 'Architecture',
    status: 'Active Production',
    domainContext: 'Domain-Driven Frontend Topology',
    impact: 'Clean separation of smart facades, state stores, and presentational views.',
  },
  {
    name: 'REST API Integration',
    category: 'Architecture',
    status: 'Active Production',
    domainContext: 'KVK Company Lookup, SSO & Banking',
    impact: 'Typed resilience layers with structured error recovery and contract mapping.',
  },
  {
    name: 'Microservices Integration',
    category: 'Architecture',
    status: 'Active Production',
    domainContext: 'Distributed Banking & Enterprise APIs',
    impact: 'Orchestrated multi-service payloads cleanly for complex multi-step user journeys.',
  },
  // State Management
  {
    name: 'RxJS',
    category: 'State Management',
    status: 'Active Production',
    domainContext: 'Real-Time Streams & Banking Flows',
    impact: 'Orchestrated resilient WebSocket streams, debounced lookups, and race-safe cancellation.',
  },
  {
    name: 'Angular Signals',
    category: 'State Management',
    status: 'Active Production',
    domainContext: 'Commercial Onboarding & Shared Stores',
    impact: 'Fine-grained reactivity eliminating unnecessary change-detection passes.',
  },
  {
    name: 'NgRx Signal Store',
    category: 'State Management',
    status: 'Active Production',
    domainContext: 'Multi-Step Banking Wizards',
    impact: 'Predictable signal-backed state across signatory and cardholder onboarding steps.',
  },
  {
    name: 'NgRx',
    category: 'State Management',
    status: 'Active Production',
    domainContext: 'Investment & Enterprise Apps',
    impact: 'Strict unidirectional state orchestration for large multi-team financial portals.',
  },
  // Hybrid Apps
  {
    name: 'Ionic',
    category: 'Hybrid Apps',
    status: 'Active Production',
    domainContext: 'Aviation Tablet & Mobile Banking',
    impact: 'Shared web codebase compiled reliably for field iPad, iOS, and Android apps.',
  },
  {
    name: 'React Native',
    category: 'Hybrid Apps',
    status: 'Active Production',
    domainContext: 'Cross-Platform Mobile Engineering',
    impact: 'Native mobile delivery patterns aligned with shared JavaScript/TypeScript logic.',
  },
  // Backend & Integration
  {
    name: 'Node.js',
    category: 'Backend & Integration',
    status: 'Active Production',
    domainContext: 'Shared Libraries & Tooling',
    impact: 'BFF helpers, build tooling, shared schema packages, and workspace automation.',
  },
  {
    name: 'REST APIs',
    category: 'Backend & Integration',
    status: 'Active Production',
    domainContext: 'Regulated Onboarding & Aviation Sync',
    impact: 'Predictable client-server validation and fault-tolerant data synchronisation.',
  },
  {
    name: 'WebSockets',
    category: 'Backend & Integration',
    status: 'Active Production',
    domainContext: 'Aviation Hangar Telemetry',
    impact: 'Low-latency bidirectional status sync across field engineering tablets.',
  },
  // Testing
  {
    name: 'Playwright',
    category: 'Testing',
    status: 'Active Production',
    domainContext: 'Commercial Banking E2E Coverage',
    impact: 'Role-based accessible E2E validation paired with AI-assisted test authoring.',
  },
  {
    name: 'Cypress',
    category: 'Testing',
    status: 'Active Production',
    domainContext: 'Automated User Journey Gates',
    impact: 'Deterministic regression protection integrated directly into pull-request checks.',
  },
  {
    name: 'Jest',
    category: 'Testing',
    status: 'Active Production',
    domainContext: 'Nx Library Unit Testing',
    impact: 'Fast affected-only unit coverage across domain services and reactive stores.',
  },
  {
    name: 'Jasmine',
    category: 'Testing',
    status: 'Active Production',
    domainContext: 'Angular Enterprise Test Suites',
    impact: 'Comprehensive component and service specification coverage.',
  },
  {
    name: 'Karma',
    category: 'Testing',
    status: 'Active Production',
    domainContext: 'Browser-Level Test Runners',
    impact: 'Verified DOM/browser execution across regulated enterprise codebases.',
  },
  {
    name: 'Cucumber BDD',
    category: 'Testing',
    status: 'Active Production',
    domainContext: 'Business-Readable Acceptance Suites',
    impact: 'Cut regression testing time and cost by 75% across Azure Pipelines & Jenkins.',
  },
  {
    name: 'Vitest',
    category: 'Testing',
    status: 'Exploring',
    domainContext: 'Modern Fast Vite Unit Suites',
    impact: 'High-speed unit verification alongside modern standalone component architectures.',
  },
  {
    name: 'WebdriverIO',
    category: 'Testing',
    status: 'Active Production',
    domainContext: 'Cross-Browser Hybrid Automation',
    impact: 'Automated hybrid mobile and desktop browser verification pipelines.',
  },
  // Engineering & Delivery
  {
    name: 'Azure DevOps',
    category: 'Engineering & Delivery',
    status: 'Active Production',
    domainContext: 'Enterprise Delivery & PR Governance',
    impact: 'Automated build gates, branch policies, and cross-team release governance.',
  },
  {
    name: 'Azure Pipelines',
    category: 'Engineering & Delivery',
    status: 'Active Production',
    domainContext: 'Affected Nx & Test Automation',
    impact: 'Deterministic multi-stage validation before production deployment.',
  },
  {
    name: 'Jenkins',
    category: 'Engineering & Delivery',
    status: 'Active Production',
    domainContext: 'Automated Build & BDD Runners',
    impact: 'Continuous integration orchestration for banking and aviation programmes.',
  },
  {
    name: 'Bamboo',
    category: 'Engineering & Delivery',
    status: 'Active Production',
    domainContext: 'Enterprise Release Pipelines',
    impact: 'Multi-environment build promotion and deployment tracking.',
  },
  {
    name: 'Git',
    category: 'Engineering & Delivery',
    status: 'Active Production',
    domainContext: 'Trunk-Based & PR Workflows',
    impact: 'Clean commit hygiene, code-review leadership, and release branch reliability.',
  },
  // AI-Assisted Engineering
  {
    name: 'GitHub Copilot',
    category: 'AI-Assisted Engineering',
    status: 'Active Production',
    domainContext: 'Daily Feature & Test Workflows',
    impact: 'Accelerated scaffolding, refactoring, and automated test generation safely.',
  },
  {
    name: 'Prompt Engineering',
    category: 'AI-Assisted Engineering',
    status: 'Active Production',
    domainContext: 'Structured Enterprise AI Patterns',
    impact: 'Constraint-driven prompt blueprints aligned with Nx and WCAG governance.',
  },
  {
    name: 'AI-Assisted Implementation',
    category: 'AI-Assisted Engineering',
    status: 'Active Production',
    domainContext: 'Enterprise Delivery Velocity',
    impact: 'Faster component scaffolding reviewed under strict human engineering standards.',
  },
  {
    name: 'AI-Assisted Refactoring',
    category: 'AI-Assisted Engineering',
    status: 'Active Production',
    domainContext: 'Legacy-to-Modern Migrations',
    impact: 'Structured modernisation into standalone Angular and reactive Signal patterns.',
  },
  {
    name: 'AI-Assisted Test Authoring',
    category: 'AI-Assisted Engineering',
    status: 'Exploring',
    domainContext: 'Figma-to-Playwright & Unit Coverage',
    impact: 'Generating role-first Playwright and Jest specifications directly from flows.',
  },
  // UI, Analytics & Viz
  {
    name: 'Figma',
    category: 'UI, Analytics & Viz',
    status: 'Active Production',
    domainContext: 'Design Systems & UX Collaboration',
    impact: 'Seamless design-to-code handoff and tokenised component specifications.',
  },
  {
    name: 'Google Analytics',
    category: 'UI, Analytics & Viz',
    status: 'Active Production',
    domainContext: 'Privacy-Safe Funnel Measurement',
    impact: 'Frontend event telemetry informing UX research and conversion improvements.',
  },
  {
    name: 'A/B Testing',
    category: 'UI, Analytics & Viz',
    status: 'Active Production',
    domainContext: 'Evidence-Based UX Experimentation',
    impact: 'Measured journey variations improving user task completion and clarity.',
  },
  {
    name: 'Feature Flags',
    category: 'UI, Analytics & Viz',
    status: 'Active Production',
    domainContext: 'Progressive Banking Rollouts',
    impact: 'Safe decoupled deployments and zero-downtime incremental feature toggles.',
  },
  {
    name: 'Three.js',
    category: 'UI, Analytics & Viz',
    status: 'Active Production',
    domainContext: '3D Aviation Hangar Visualisation',
    impact: 'Interactive 3D spatial aircraft model rendering in field tablet browsers.',
  },
  {
    name: 'WebGL',
    category: 'UI, Analytics & Viz',
    status: 'Active Production',
    domainContext: 'GPU-Accelerated 3D Inspection',
    impact: 'Smooth hardware-accelerated 3D scenes for field maintenance workflows.',
  },
  {
    name: 'D3.js',
    category: 'UI, Analytics & Viz',
    status: 'Active Production',
    domainContext: 'Custom Financial & Telemetry Charts',
    impact: 'Precision data visualisations for financial journeys and enterprise metrics.',
  },
  {
    name: 'Plotly.js',
    category: 'UI, Analytics & Viz',
    status: 'Active Production',
    domainContext: 'Operational & Analytics Charts',
    impact: 'Interactive multi-series analytical graphs with zoom and inspection tools.',
  },
];

export const FEATURED_CASE_STUDIES: CaseStudy[] = [
  {
    id: 'commercial-banking-onboarding',
    title: 'Commercial & Consumer Banking Onboarding Platform',
    domain: 'Digital Banking · Sogeti Netherlands',
    summary:
      'Regulated consumer and commercial banking journeys featuring multi-step validation, authorised-signatory management, KVK company search integration, and SSO authentication.',
    challenge:
      'Complex multi-step commercial onboarding (authorised signatories, contact persons, and extra-cardholder administration) required zero-error validation, real-time Chamber of Commerce (KVK) lookup, strict WCAG 2.1/2.2 accessibility, and multi-language readiness.',
    engineeringApproach:
      'Adopted domain-driven Nx Monorepo boundaries paired with Angular Signals and NgRx Signal Store to isolate multi-step wizard state, while embedding GitHub Copilot & automated Playwright E2E gates.',
    architectureSolution:
      'Modular @scope/domain Nx libraries powering SSO authentication, KVK company search API orchestration, review-and-edit summary flows, localisation, and Azure DevOps CI pipelines.',
    myContribution:
      'Technical Lead & Expert Frontend Developer guiding architectural patterns, leading pull-request reviews, implementing core signatory and KVK journeys, and coaching cross-functional squads.',
    metrics: ['+35% Developer Productivity', '+40% Stakeholder Satisfaction'],
    stack: ['Angular', 'Nx Monorepos', 'Signals', 'KVK API', 'SSO Auth', 'WCAG 2.2'],
    accent: 'cyan',
    blueprintNodes: [
      {
        id: 'sso-shell',
        label: 'Portal & SSO Gateway',
        layer: 'Angular + Auth / SSO',
        detail: 'Route-level lazy loading for commercial & consumer banking flows with localisation.',
      },
      {
        id: 'kvk-engine',
        label: 'KVK Search & Validation',
        layer: 'Nx Domain Library',
        detail: 'Dutch Chamber of Commerce company lookup API with debounced Signals & schema checks.',
      },
      {
        id: 'signatory-wizard',
        label: 'Signatory & Multi-Step UX',
        layer: 'WCAG 2.2 Design System',
        detail: 'Authorised-signatory, contact-person, and extra-cardholder accessible step validation.',
      },
      {
        id: 'ci-copilot',
        label: 'Azure CI + Playwright QA',
        layer: 'Automated Delivery Gate',
        detail: 'Affected Nx builds, unit suites, and AI-assisted regression verification.',
      },
    ],
  },
  {
    id: 'investment-microfrontends',
    title: 'Omnichannel Investment & Financial Journeys',
    domain: 'Wealth & Digital Banking · TCS',
    summary:
      'Cross-platform financial and investment web, iOS, and Android journeys modernised from monoliths into modular micro-frontends with analytics and automated BDD suites.',
    challenge:
      'Tightly coupled legacy investment screens slowed runtime rendering, delayed cross-platform mobile releases, and required costly manual regression testing prior to each release cycle.',
    engineeringApproach:
      'Incrementally decomposed 20+ legacy financial journeys into independent Angular micro-frontends with shared UI libraries, instrumented frontend event telemetry, and automated Cucumber BDD suites.',
    architectureSolution:
      'Federated Angular micro-frontend architecture with NgRx state, shared cross-platform UI components for browser/iOS/Android, A/B experimentation flags, and Azure Pipelines / Jenkins BDD runners.',
    myContribution:
      'Lead Front-End Developer directing monolith-to-micro-frontend migration, establishing automated BDD regression coverage, and partnering with UX research on analytics instrumentation.',
    metrics: ['+60% Runtime Performance', '-75% Regression Time & Cost'],
    stack: ['Angular', 'Micro-Frontends', 'NgRx', 'Cucumber BDD', 'Google Analytics', 'A/B Testing'],
    accent: 'purple',
    blueprintNodes: [
      {
        id: 'mfe-mesh',
        label: 'Micro-Frontend Mesh',
        layer: '20+ Modernised Flows',
        detail: 'Decoupled investment domains delivering a measured 60% runtime speedup.',
      },
      {
        id: 'omni-shell',
        label: 'Omnichannel UI Runtime',
        layer: 'Web · iOS · Android',
        detail: 'Shared component libraries serving desktop banking and mobile apps consistently.',
      },
      {
        id: 'telemetry',
        label: 'Analytics & Feature Flags',
        layer: 'Google Analytics + A/B',
        detail: 'Event tracking co-designed with UX research to measure investment journey clarity.',
      },
      {
        id: 'bdd-grid',
        label: 'Cucumber BDD Automation',
        layer: 'Azure & Jenkins CI',
        detail: 'Automated acceptance suites reducing regression testing time and cost by 75%.',
      },
    ],
  },
  {
    id: 'aviation-3d-maintenance',
    title: 'Aviation Maintenance 3D Telemetry & Hybrid Field Platform',
    domain: 'Aviation & 3D WebGL · TCS',
    summary:
      'Real-time tablet applications for aircraft maintenance engineers featuring interactive 3D WebGL visualisation, live WebSocket APIs, and encrypted offline work-package exports.',
    challenge:
      'Aircraft maintenance engineers working inside hangars needed immediate 3D visual inspection of aircraft structures on tablets alongside live maintenance updates, even during unstable tarmac connectivity.',
    engineeringApproach:
      'Combined GPU-accelerated Three.js / WebGL 3D viewports inside Ionic hybrid applications backed by real-time WebSocket streams, REST APIs, and encrypted local offline sync.',
    architectureSolution:
      'Hybrid Angular / React Ionic field application integrating Three.js 3D models, live bidirectional WebSocket status channels, REST microservice sync, and resilient encrypted offline storage.',
    myContribution:
      'Lead Front-End Engineer building interactive 3D WebGL inspection tools, real-time socket integration, offline encryption workflows, and touch-friendly tablet UI.',
    metrics: ['Real-Time Hangar WebSocket Sync', 'Encrypted Offline Field Export'],
    stack: ['Three.js / WebGL', 'WebSockets', 'REST APIs', 'Ionic Hybrid', 'Angular / React'],
    accent: 'emerald',
    has3DPreview: true,
    blueprintNodes: [
      {
        id: 'webgl-3d',
        label: '3D Spatial Viewport',
        layer: 'Three.js / WebGL',
        detail: 'Interactive 3D aircraft part inspection running smoothly on field tablet hardware.',
      },
      {
        id: 'socket-bus',
        label: 'Real-Time API & Sockets',
        layer: 'WebSockets + REST',
        detail: 'Live bidirectional maintenance task updates across field teams and control systems.',
      },
      {
        id: 'offline-vault',
        label: 'Encrypted Offline Sync',
        layer: 'Hybrid Field Resilience',
        detail: 'Secure work-package persistence when tarmac network connectivity fluctuates.',
      },
      {
        id: 'ionic-shell',
        label: 'Hybrid Tablet Shell',
        layer: 'Ionic + Touch UX',
        detail: 'Responsive touch-optimised field workflows designed for rapid hangar inspection.',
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
      'Integrating GitHub Copilot, AI agents, and structured prompt engineering into feature scaffolding, legacy refactoring, and automated Playwright/Jest test generation.',
    accent: 'cyan' as const,
  },
  {
    id: 'green-web',
    title: 'Green & Sustainable Web',
    subtitle: 'Low-Energy Core Web Vitals',
    description:
      'Reducing digital carbon footprints through route-level lazy loading, tree-shaken Nx libraries, lean Signals reactivity, and disciplined bundle performance.',
    accent: 'emerald' as const,
  },
  {
    id: 'inclusive-ui',
    title: 'Inclusive Human-Centric UI',
    subtitle: 'WCAG 2.1/2.2 Universal Design',
    description:
      'Crafting semantic HTML, ARIA patterns, and full keyboard-first navigation so regulated banking and enterprise journeys work effortlessly for everyone.',
    accent: 'purple' as const,
  },
];

export interface ExploringItem {
  id: string;
  title: string;
  stage: 'Exploring Next' | 'Active Integration';
  focus: string;
  description: string;
}

export const CURRENTLY_EXPLORING: ExploringItem[] = [
  {
    id: 'ai-agents',
    title: 'AI Agents & Copilot Workflows',
    stage: 'Active Integration',
    focus: 'Agentic Engineering Loops',
    description:
      'Designing multi-step Copilot agent instructions and workspace context files that enforce strict Nx boundaries and architectural conventions.',
  },
  {
    id: 'prompt-eng',
    title: 'Prompt Engineering',
    stage: 'Active Integration',
    focus: 'Deterministic Code Synthesis',
    description:
      'Standardising repeatable prompt templates for type-safe state machines, accessible forms, and legacy refactors.',
  },
  {
    id: 'ai-sdlc',
    title: 'AI-Assisted SDLC',
    stage: 'Exploring Next',
    focus: 'Requirement -> Code -> Review -> Test',
    description:
      'Connecting story specifications, pull-request checklists, ADR documentation, and release notes in a cohesive human-governed pipeline.',
  },
  {
    id: 'nx-angular-next',
    title: 'Advanced Nx & Angular Architecture',
    stage: 'Active Integration',
    focus: 'Signal Stores & Incremental Builds',
    description:
      'Zoneless Angular readiness, Signal-based resource primitives, and workspace computation caching strategies for large monorepos.',
  },
  {
    id: 'mfe-evolution',
    title: 'Micro-Frontend Evolution',
    stage: 'Exploring Next',
    focus: 'Native Federation & Shared Runtime',
    description:
      'Evaluating lightweight native module federation and zero-overhead runtime composition across autonomous banking squads.',
  },
  {
    id: 'visual-regression',
    title: 'Automated Testing & Visual Regression',
    stage: 'Exploring Next',
    focus: 'CI Snapshot & Behaviour Guards',
    description:
      'Combining deterministic Playwright screenshot diffs with semantic accessibility assertions inside Azure DevOps PR gates.',
  },
  {
    id: 'figma-playwright',
    title: 'Figma-to-Playwright Automation Concepts',
    stage: 'Exploring Next',
    focus: 'Design-Driven QA Blueprints',
    description:
      'Translating Figma flow annotations and accessible component roles directly into structured Playwright user-journey specs.',
  },
  {
    id: 'design-reuse',
    title: 'Design Systems & Component Reuse',
    stage: 'Active Integration',
    focus: 'Tokenised Multi-Theme Governance',
    description:
      'CSS-variable driven design tokens enabling instant Light, Dark, and Cyber theme parity across shared enterprise libraries.',
  },
  {
    id: 'modern-practices',
    title: 'Modern Frontend Engineering Practices',
    stage: 'Active Integration',
    focus: 'Green Web & Core Web Vitals',
    description:
      'Applying lean reactivity, speculative prefetch restraint, and measurable UX performance budgets for sustainable digital products.',
  },
];

export interface ValuePillar {
  id: string;
  title: string;
  description: string;
}

export const LEADERSHIP_VALUES: ValuePillar[] = [
  {
    id: 'excellence',
    title: 'Engineering Excellence',
    description:
      'Clean modular architecture, strict typing, automated tests, and maintainable standards designed to endure years of product evolution.',
  },
  {
    id: 'people-first',
    title: 'People-First Collaboration',
    description:
      'Building psychological safety across Product, UX, Backend, and QA so engineering teams solve complex challenges together.',
  },
  {
    id: 'mentoring',
    title: 'Technical Mentoring',
    description:
      'Coaching engineers through thoughtful pull-request reviews, architecture talks, and hands-on pair problem solving.',
  },
  {
    id: 'learning',
    title: 'Continuous Learning',
    description:
      'Staying naturally curious—exploring AI-assisted SDLC, modern framework evolution, and emerging web capabilities with pragmatic curiosity.',
  },
  {
    id: 'a11y',
    title: 'Accessibility & Inclusion',
    description:
      'Ensuring semantic HTML, ARIA patterns, contrast clarity, and keyboard usability are built in from day one, never added late.',
  },
  {
    id: 'sustainable',
    title: 'Sustainable Engineering',
    description:
      'Eliminating waste through tree-shaken bundles, lazy loading, lean change detection, and long-lived reusable design systems.',
  },
  {
    id: 'purpose',
    title: 'Innovation with Purpose',
    description:
      'Applying AI, 3D WebGL, and real-time analytics only where they solve tangible business and human needs with measurable impact.',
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
    title: 'Legacy NgModule -> Modern Angular Signals Migration',
    domainContext: 'Commercial Banking Nx Monorepo · Enterprise Standard',
    impactLabel: 'Fine-grained reactivity · Reduced change-detection overhead',
    prompt: `Role: Lead Angular Architect (Nx Monorepo).
Task: Refactor KvkSearchComponent from RxJS BehaviorSubject + NgModule into a standalone component using Signal Store & strict TypeScript.
Constraints:
1. Enforce Nx @scope/domain-kvk library boundaries.
2. Debounce KVK registry lookup with clean request cancellation.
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
    domainContext: 'Digital Banking Compliance (WCAG 2.1 / 2.2 AA)',
    impactLabel: 'Keyboard Accessible · Multi-Step Validation',
    prompt: `Role: Accessibility Specialist.
Task: Audit multi-step Extra-Cardholder form template for WCAG 2.2 Level AA compliance.
Check: Focus order across step transitions, explicit aria-describedby error binding, 4.5:1 contrast, and localised screen-reader labels.`,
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
      'Verify keyboard-only navigation walkthrough across every step transition',
      'Check programmatic focus shift to main heading or error summary on submit',
      'Validate translation keys for clear screen-reader punctuation',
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
• Governance Check: Full Jest coverage verified; zero blocking main-thread listeners.`,
    guardrails: [
      'Never permit raw PII or IBAN strings in analytics event payloads',
      'Pair every architectural review with constructive mentoring notes',
      'Verify bundle budget thresholds in Azure Pipelines before release',
    ],
  },
];

export interface AiTwinAction {
  label: string;
  actionType: 'scroll' | 'cv' | '3d' | 'page';
  target?: string;
  page?: 'overview' | 'mind-map' | 'projects' | 'journey' | 'ai-lab';
}

export interface AiTwinResponse {
  text: string;
  actions?: AiTwinAction[];
}

export function getAiTwinReply(input: string): AiTwinResponse {
  const q = input.toLowerCase();

  if (q.includes('lead') || q.includes('manage') || q.includes('govern') || q.includes('mentor') || q.includes('pr')) {
    return {
      text: 'As a Front-End Engineering Lead / Frontend Architect, Mohit leads pull-request governance, mentors engineers across Agile Scrum & Kanban teams, aligns Product, UX, Backend, and QA stakeholders, and shares architecture insights across engineering communities. You can inspect or download his Engineering Lead CV directly!',
      actions: [
        { label: 'Open Manager CV', actionType: 'cv' },
        { label: 'View Career Journey', actionType: 'page', page: 'journey' },
      ],
    };
  }

  if (q.includes('sogeti') || q.includes('banking') || q.includes('kvk') || q.includes('onboard')) {
    return {
      text: 'At Sogeti Netherlands (Sep 2023 – Present), Mohit leads modern Angular & Nx Monorepo architecture for major European consumer and commercial digital banking portals—delivering signatory onboarding, reusable KVK company lookup, SSO, localisation, and WCAG 2.2 accessibility (+35% productivity, +40% satisfaction).',
      actions: [
        { label: 'Inspect Case Studies', actionType: 'page', page: 'projects' },
        { label: 'Open CV Dossier', actionType: 'cv' },
      ],
    };
  }

  if (q.includes('aviation') || q.includes('webgl') || q.includes('three') || q.includes('3d')) {
    return {
      text: 'Across aviation maintenance programmes during his TCS tenure, Mohit engineered real-time tablet applications featuring interactive 3D WebGL aircraft models (Three.js), live WebSocket telemetry APIs, Ionic hybrid shells, and encrypted offline exports. Launch the interactive 3D Aircraft WebGL preview below!',
      actions: [
        { label: 'Launch 3D Aircraft Model', actionType: '3d' },
        { label: 'View Aviation Case Study', actionType: 'page', page: 'projects' },
      ],
    };
  }

  if (q.includes('magic') || q.includes('dell') || q.includes('award') || q.includes('elite')) {
    return {
      text: 'Earlier career milestones include cutting deployment time by 41% at Magic Software (ePub Reader Chrome Extension & EdTech portals), winning the 2014 Dell Champion & Bronze Awards in the UX Center of Excellence (40+ UI components & 15+ banking SPA POCs), and eliminating JavaScript bottlenecks on global enterprise platforms at Elite Coders.',
      actions: [{ label: 'Explore Career Journey', actionType: 'page', page: 'journey' }],
    };
  }

  if (q.includes('nx') || q.includes('angular') || q.includes('architecture') || q.includes('signal')) {
    return {
      text: 'Mohit brings deep mastery across Angular (v2–v21), Angular Signals, NgRx Signal Store, and Nx Monorepos—designing strict library boundaries, federated micro-frontends, and WCAG 2.1/2.2 accessible Design Systems.',
      actions: [
        { label: 'Explore Mind Map', actionType: 'page', page: 'mind-map' },
        { label: 'Open AI Workflow Lab', actionType: 'page', page: 'ai-lab' },
      ],
    };
  }

  if (q.includes('metric') || q.includes('project') || q.includes('impact') || q.includes('outcome')) {
    return {
      text: 'Verified delivery outcomes: +60% runtime performance lift migrating 20+ legacy financial flows to modular micro-frontends, -75% regression time via Cucumber BDD in Azure/Jenkins CI, +35% productivity & +40% stakeholder satisfaction in commercial banking, and -41% deployment time at Magic Software.',
      actions: [
        { label: 'View Mind Map & KPIs', actionType: 'page', page: 'mind-map' },
        { label: 'Run Impact Simulator', actionType: 'page', page: 'ai-lab' },
      ],
    };
  }

  if (q.includes('ai') || q.includes('sustain') || q.includes('green') || q.includes('copilot') || q.includes('prompt')) {
    return {
      text: 'Mohit integrates GitHub Copilot, AI agents, and structured prompt engineering into daily implementation, legacy refactoring, PR governance, and Playwright test authoring—and is actively exploring Figma-to-Playwright automation, visual regression, and AI-assisted SDLC workflows.',
      actions: [{ label: 'Open AI Lab & Exploring', actionType: 'page', page: 'ai-lab' }],
    };
  }

  if (q.includes('contact') || q.includes('hire') || q.includes('availab') || q.includes('location') || q.includes('email')) {
    return {
      text: 'Mohit is based in Almere, Netherlands and open to Senior / Lead Front-End Engineer, Frontend Architect, or Engineering Lead opportunities. Reach him at mohit0313@gmail.com, +31 629325362, or linkedin.com/in/mkglooks.',
      actions: [
        { label: 'Go to Contact Section', actionType: 'page', page: 'journey', target: '#contact' },
        { label: 'Download CV PDF', actionType: 'cv' },
      ],
    };
  }

  return {
    text: 'Mohit Kumar Gupta is a Senior / Lead Front-End Engineer & Frontend Architect in Almere, Netherlands with 15+ years across Digital Banking (8+ yrs), Aviation (4+ yrs), Center of Excellence (4+ yrs), and Education (2+ yrs). Ask about his architecture, AI workflows, verified outcomes, or try the Role-Fit Matcher!',
    actions: [
      { label: 'Explore Mind Map', actionType: 'page', page: 'mind-map' },
      { label: 'Open CV Dossier', actionType: 'cv' },
    ],
  };
}

export type MindMapDomain = 'all' | 'architecture' | 'domains' | 'ai-qa' | 'leadership';

export interface MindMapNode {
  id: string;
  label: string;
  shortDesc: string;
  kind: 'hub' | 'branch' | 'leaf';
  domain: Exclude<MindMapDomain, 'all'> | 'hub';
  x: number;
  y: number;
  metric: string;
  timeframe: string;
  summary: string;
  stack: string[];
  linkedPage: 'overview' | 'mind-map' | 'projects' | 'journey' | 'ai-lab';
  aiPrompt: string;
}

export interface MindMapEdge {
  from: string;
  to: string;
  domain: Exclude<MindMapDomain, 'all'>;
}

export const MIND_MAP_NODES: MindMapNode[] = [
  {
    id: 'hub',
    label: 'Mohit Kumar Gupta',
    shortDesc: 'Frontend Architect · 15+ Yrs',
    kind: 'hub',
    domain: 'hub',
    x: 490,
    y: 280,
    metric: '15+ Years Enterprise Delivery',
    timeframe: '2011 – Present · Almere, Netherlands',
    summary:
      'Senior / Lead Front-End Engineer & Frontend Architect unifying scalable Angular & Nx architecture, regulated digital banking, real-time 3D aviation apps, and AI-assisted engineering.',
    stack: ['Angular', 'TypeScript', 'Nx Monorepo', 'AI Workflows', 'WCAG 2.2'],
    linkedPage: 'overview',
    aiPrompt: 'Give me an executive overview of Mohit Kumar Gupta',
  },
  {
    id: 'branch-arch',
    label: 'Architecture & Nx',
    shortDesc: 'Monorepos · MFE · Signals',
    kind: 'branch',
    domain: 'architecture',
    x: 245,
    y: 120,
    metric: '+60% Runtime Perf',
    timeframe: 'Core Specialization',
    summary:
      'Designs strict Nx library boundaries, Angular Signals reactive stores, and federated micro-frontends powering multi-portal enterprise platforms.',
    stack: ['Nx Monorepos', 'Angular Signals', 'Micro-Frontends', 'Design Systems'],
    linkedPage: 'projects',
    aiPrompt: 'Tell me about his Nx & Angular experience',
  },
  {
    id: 'branch-domains',
    label: 'Industry Impact',
    shortDesc: 'Banking · Aviation · CoE',
    kind: 'branch',
    domain: 'domains',
    x: 740,
    y: 120,
    metric: '8+ Yrs Banking · 4+ Yrs Aviation',
    timeframe: 'Enterprise Sector Depth',
    summary:
      'Deep domain delivery across regulated digital banking (onboarding, KVK API, SSO, investments), 3D aviation maintenance, UX Centers of Excellence, Education, Media, Hospitality, and Credit.',
    stack: ['Digital Banking', 'Aviation 3D', 'Center of Excellence', 'Education'],
    linkedPage: 'projects',
    aiPrompt: 'Tell me about his banking and 3D aviation engineering work',
  },
  {
    id: 'branch-ai',
    label: 'AI & Automation',
    shortDesc: 'Copilot · Playwright · BDD',
    kind: 'branch',
    domain: 'ai-qa',
    x: 740,
    y: 440,
    metric: '-75% Regression Cost',
    timeframe: 'Modern Delivery Loop',
    summary:
      'Embeds GitHub Copilot & prompt engineering with accessible Playwright E2E, Cucumber BDD, and Azure DevOps gates to accelerate delivery safely.',
    stack: ['GitHub Copilot', 'Prompt Engineering', 'Playwright', 'Cucumber BDD'],
    linkedPage: 'ai-lab',
    aiPrompt: 'How does Mohit apply AI workflows & Playwright QA?',
  },
  {
    id: 'branch-lead',
    label: 'Lead & Accessibility',
    shortDesc: 'Governance · WCAG 2.2 · CoE',
    kind: 'branch',
    domain: 'leadership',
    x: 245,
    y: 440,
    metric: '+40% Stakeholder Satisfaction',
    timeframe: 'Lead & Mentoring',
    summary:
      'Leads PR & architectural reviews, mentors cross-functional Agile Scrum/Kanban teams, shares technical talks, and champions WCAG 2.2 AA & Sustainable Web practices.',
    stack: ['Code Reviews', 'WCAG 2.1/2.2', 'Mentoring', 'Sustainable Web'],
    linkedPage: 'journey',
    aiPrompt: 'How does he lead teams & govern PRs?',
  },
  {
    id: 'leaf-angular',
    label: 'Angular & Signals',
    shortDesc: 'Fine-grained reactivity',
    kind: 'leaf',
    domain: 'architecture',
    x: 85,
    y: 62,
    metric: 'Enterprise SPA Mastery',
    timeframe: 'Sogeti & TCS',
    summary:
      'Standalone components, NgRx Signal Store, and RxJS orchestration across consumer and commercial banking applications.',
    stack: ['Angular', 'Signals', 'NgRx Signal Store', 'RxJS'],
    linkedPage: 'mind-map',
    aiPrompt: 'Tell me about his Nx & Angular experience',
  },
  {
    id: 'leaf-nx',
    label: 'Nx Monorepo & MFE',
    shortDesc: '20+ migrated flows',
    kind: 'leaf',
    domain: 'architecture',
    x: 68,
    y: 162,
    metric: '+35% Dev Productivity',
    timeframe: 'Digital Banking',
    summary:
      'Affected-only CI caching, strict library boundaries, and incremental migration from legacy screens into modular micro-frontends.',
    stack: ['Nx Monorepos', 'Micro-Frontends', 'Azure Pipelines'],
    linkedPage: 'projects',
    aiPrompt: 'Explain how Mohit structures Nx Monorepos and Micro-Frontends',
  },
  {
    id: 'leaf-design',
    label: 'Design Systems & UI',
    shortDesc: '40+ reusable components',
    kind: 'leaf',
    domain: 'architecture',
    x: 245,
    y: 34,
    metric: '40+ Reusable UI Kits',
    timeframe: '4+ Yrs CoE -> Present',
    summary:
      'Tokenised reusable UI libraries, customisable enterprise controls, and maintainable component systems built for cross-team velocity.',
    stack: ['Design Systems', 'CSS3 / SCSS', 'TypeScript'],
    linkedPage: 'journey',
    aiPrompt: 'Tell me about Mohit’s Dell Champion Award and UX COE work',
  },
  {
    id: 'leaf-banking-onboarding',
    label: 'Commercial Onboarding',
    shortDesc: 'KVK API · Signatory · SSO',
    kind: 'leaf',
    domain: 'domains',
    x: 740,
    y: 34,
    metric: '+35% Productivity · +40% CSAT',
    timeframe: 'Sep 2023 – Present',
    summary:
      'Multi-step commercial onboarding, authorised-signatory, extra-cardholder management, reusable KVK company search API integration, and SSO.',
    stack: ['Angular', 'Nx', 'KVK API', 'SSO Auth'],
    linkedPage: 'projects',
    aiPrompt: 'Tell me about Mohit’s current work at Sogeti Netherlands',
  },
  {
    id: 'leaf-investments',
    label: 'Investment Journeys',
    shortDesc: 'Web, iOS & Android',
    kind: 'leaf',
    domain: 'domains',
    x: 902,
    y: 78,
    metric: '+60% App Performance',
    timeframe: '8+ Yrs Banking Track',
    summary:
      'Omnichannel financial and investment journeys paired with analytics event measurement, feature flags, A/B testing, and BDD automation.',
    stack: ['Angular', 'Micro-Frontends', 'Google Analytics', 'A/B Testing'],
    linkedPage: 'projects',
    aiPrompt: 'What are his verified project outcomes?',
  },
  {
    id: 'leaf-aviation',
    label: 'Aviation 3D Apps',
    shortDesc: 'Three.js · WebGL · Sockets',
    kind: 'leaf',
    domain: 'domains',
    x: 910,
    y: 184,
    metric: 'Real-Time Hangar 3D',
    timeframe: '4+ Yrs Aviation',
    summary:
      'Interactive 3D aircraft maintenance tablet applications using Three.js, WebGL, real-time WebSocket APIs, Ionic hybrid apps, and encrypted offline exports.',
    stack: ['Three.js / WebGL', 'WebSockets', 'Ionic', 'REST APIs'],
    linkedPage: 'projects',
    aiPrompt: 'Tell me about his banking and 3D aviation engineering work',
  },
  {
    id: 'leaf-copilot',
    label: 'Copilot & Exploring AI',
    shortDesc: 'Agents · Figma-to-Playwright',
    kind: 'leaf',
    domain: 'ai-qa',
    x: 905,
    y: 382,
    metric: 'Active + Future SDLC',
    timeframe: 'AI Engineering Lab',
    summary:
      'Daily Copilot refactoring & prompt blueprints alongside active exploration of AI agents, visual regression, and Figma-to-Playwright automation.',
    stack: ['GitHub Copilot', 'Prompt Engineering', 'AI Agents'],
    linkedPage: 'ai-lab',
    aiPrompt: 'How does Mohit apply AI & Playwright QA?',
  },
  {
    id: 'leaf-qa',
    label: 'Playwright & BDD',
    shortDesc: 'Automated CI gates',
    kind: 'leaf',
    domain: 'ai-qa',
    x: 895,
    y: 486,
    metric: '-75% Regression Time',
    timeframe: 'Azure, Jenkins & Bamboo',
    summary:
      'Semantic E2E suites (Playwright, Cypress, Cucumber BDD, WebdriverIO) plus Jest, Jasmine, and Vitest unit coverage gated in CI/CD.',
    stack: ['Playwright', 'Cypress', 'Cucumber BDD', 'Jest', 'Azure DevOps'],
    linkedPage: 'ai-lab',
    aiPrompt: 'What are his verified project outcomes?',
  },
  {
    id: 'leaf-green',
    label: 'Green Web & Analytics',
    shortDesc: 'Core Web Vitals · D3 · Plotly',
    kind: 'leaf',
    domain: 'ai-qa',
    x: 740,
    y: 526,
    metric: 'Sustainable Telemetry',
    timeframe: 'Performance & Data Viz',
    summary:
      'Route-level code splitting, lean Signals reactivity, and interactive D3.js / Plotly.js data visualisation paired with A/B experimentation.',
    stack: ['Core Web Vitals', 'D3.js', 'Plotly.js', 'Feature Flags'],
    linkedPage: 'ai-lab',
    aiPrompt: 'How does Mohit support sustainable green web engineering?',
  },
  {
    id: 'leaf-wcag',
    label: 'WCAG 2.1 / 2.2 AA',
    shortDesc: 'Semantic · ARIA · Keyboard',
    kind: 'leaf',
    domain: 'leadership',
    x: 245,
    y: 526,
    metric: 'Inclusive Compliance',
    timeframe: 'Quality & Inclusion',
    summary:
      'Semantic HTML, ARIA status regions, keyboard focus management across multi-step journeys, and contrast-verified UI systems.',
    stack: ['WCAG 2.1/2.2', 'ARIA', 'Semantic HTML', 'Keyboard UX'],
    linkedPage: 'ai-lab',
    aiPrompt: 'How does Mohit enforce WCAG 2.2 accessibility?',
  },
  {
    id: 'leaf-gov',
    label: 'Mentoring & Governance',
    shortDesc: 'Code Reviews · Agile Scrum',
    kind: 'leaf',
    domain: 'leadership',
    x: 82,
    y: 486,
    metric: 'Dell Champion & Bronze',
    timeframe: 'People-First Leadership',
    summary:
      'Guides cross-functional Product, UX, Backend, and QA collaborators, coaches developers, and drives technical knowledge sharing.',
    stack: ['Technical Mentoring', 'Code Reviews', 'Scrum / Kanban'],
    linkedPage: 'journey',
    aiPrompt: 'How does he lead teams & govern PRs?',
  },
  {
    id: 'leaf-early',
    label: 'EdTech & COE Roots',
    shortDesc: '-41% Deploy · 15+ POCs',
    kind: 'leaf',
    domain: 'leadership',
    x: 72,
    y: 382,
    metric: '40+ Kits · 15+ POCs',
    timeframe: '2011 – 2016 Foundation',
    summary:
      'Early enterprise JavaScript performance diagnostics, interactive ePub Chrome extensions (-41% deploy time), and Center of Excellence UI libraries.',
    stack: ['JavaScript', 'Chrome Extensions', 'UX COE', 'Performance'],
    linkedPage: 'journey',
    aiPrompt: 'What did Mohit build earlier at Dell, Magic Software, and Elite Coders?',
  },
];

export const MIND_MAP_EDGES: MindMapEdge[] = [
  { from: 'hub', to: 'branch-arch', domain: 'architecture' },
  { from: 'hub', to: 'branch-domains', domain: 'domains' },
  { from: 'hub', to: 'branch-ai', domain: 'ai-qa' },
  { from: 'hub', to: 'branch-lead', domain: 'leadership' },

  { from: 'branch-arch', to: 'leaf-angular', domain: 'architecture' },
  { from: 'branch-arch', to: 'leaf-nx', domain: 'architecture' },
  { from: 'branch-arch', to: 'leaf-design', domain: 'architecture' },

  { from: 'branch-domains', to: 'leaf-banking-onboarding', domain: 'domains' },
  { from: 'branch-domains', to: 'leaf-investments', domain: 'domains' },
  { from: 'branch-domains', to: 'leaf-aviation', domain: 'domains' },

  { from: 'branch-ai', to: 'leaf-copilot', domain: 'ai-qa' },
  { from: 'branch-ai', to: 'leaf-qa', domain: 'ai-qa' },
  { from: 'branch-ai', to: 'leaf-green', domain: 'ai-qa' },

  { from: 'branch-lead', to: 'leaf-wcag', domain: 'leadership' },
  { from: 'branch-lead', to: 'leaf-gov', domain: 'leadership' },
  { from: 'branch-lead', to: 'leaf-early', domain: 'leadership' },
];

export const BENTO_DOMAIN_BARS = [
  {
    label: 'Enterprise Technology',
    years: '15+ Years',
    percent: 100,
    note: 'Full-lifecycle scalable systems · 2011 – Present',
  },
  {
    label: 'Digital Banking',
    years: '8+ Years',
    percent: 78,
    note: 'Commercial onboarding, KVK API, SSO & investments',
  },
  {
    label: 'Aviation',
    years: '4+ Years',
    percent: 54,
    note: '3D WebGL field maintenance, WebSockets & hybrid apps',
  },
  {
    label: 'Center of Excellence (CoE)',
    years: '4+ Years',
    percent: 54,
    note: '40+ reusable UI components & rapid SPA POCs',
  },
  {
    label: 'Education & Adjacent Domains',
    years: '2+ Years',
    percent: 36,
    note: 'Education platforms plus Media, Hospitality & Credit',
  },
];

export const BENTO_OUTCOME_KPI = [
  {
    value: '+60%',
    label: 'Runtime Performance',
    context: 'Monolith to modular Angular micro-frontends migration',
    page: 'projects' as const,
  },
  {
    value: '-75%',
    label: 'Regression Time & Cost',
    context: 'Cucumber BDD & automated Azure / Jenkins CI gates',
    page: 'projects' as const,
  },
  {
    value: '+40%',
    label: 'Stakeholder Satisfaction',
    context: 'Commercial & consumer banking portals at Sogeti',
    page: 'journey' as const,
  },
  {
    value: '+35%',
    label: 'Developer Productivity',
    context: 'Nx Monorepos, Signals & GitHub Copilot workflows',
    page: 'ai-lab' as const,
  },
  {
    value: '-41%',
    label: 'Deployment Time',
    context: 'Legacy EdTech portal refactoring at Magic Software',
    page: 'journey' as const,
  },
  {
    value: '40+',
    label: 'Reusable UI Libraries',
    context: 'UX Center of Excellence & Dell Champion Award',
    page: 'journey' as const,
  },
];

export const AI_TWIN_PROMPTS = [
  'Tell me about his Nx & Angular experience',
  'What are his verified project outcomes?',
  'How does he lead teams & govern PRs?',
  'Tell me about his banking and 3D aviation engineering work',
];

export interface RoleFitPreset {
  id: string;
  label: string;
  text: string;
}

export const ROLE_FIT_PRESETS: RoleFitPreset[] = [
  {
    id: 'lead-arch',
    label: 'Lead Angular / Nx Architect',
    text: 'Looking for a Lead Frontend Architect in the Netherlands with Angular, Signals, Nx Monorepos, Micro-Frontends, WCAG 2.2 accessibility, Playwright E2E, and Azure DevOps CI/CD in digital banking.',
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
    capability: 'Angular, Signals & Strict TypeScript',
    evidence: '8+ yrs banking Angular modernisation (+60% performance lift)',
    weight: 18,
  },
  {
    keywords: ['nx', 'monorepo', 'micro-frontend', 'microfrontend', 'mfe', 'design system', 'architecture', 'architect'],
    capability: 'Nx Monorepos, Micro-Frontends & Design Systems',
    evidence: 'Enterprise Nx monorepo (+35% productivity) & 20+ MFE migrations',
    weight: 18,
  },
  {
    keywords: ['lead', 'manager', 'mentor', 'govern', 'scrum', 'stakeholder', 'team', 'pr', 'review'],
    capability: 'Engineering Leadership, Mentoring & Code Reviews',
    evidence: 'Technical Lead at Sogeti & TCS; Dell Champion Award winner',
    weight: 16,
  },
  {
    keywords: ['ai', 'copilot', 'prompt', 'llm', 'automation', 'agent'],
    capability: 'GitHub Copilot & Prompt Engineering Workflows',
    evidence: 'Daily Copilot implementation, refactoring & automated E2E synthesis',
    weight: 14,
  },
  {
    keywords: ['wcag', 'accessib', 'a11y', 'aria', 'keyboard', 'localis', 'i18n'],
    capability: 'WCAG 2.1 / 2.2 AA Accessibility & Localisation',
    evidence: 'Accessible commercial & consumer banking portals with semantic ARIA',
    weight: 12,
  },
  {
    keywords: ['playwright', 'cypress', 'jest', 'cucumber', 'bdd', 'test', 'qa', 'azure', 'ci/cd', 'jenkins'],
    capability: 'Playwright, Cypress, Cucumber BDD & Azure DevOps CI',
    evidence: '-75% regression time via BDD & full KVK E2E automation',
    weight: 12,
  },
  {
    keywords: ['3d', 'webgl', 'three', 'three.js', 'socket', 'websocket', 'ionic', 'react', 'aviation'],
    capability: 'Three.js / WebGL 3D, WebSockets & Hybrid Apps',
    evidence: '4+ yrs building real-time 3D WebGL aviation maintenance tablet apps',
    weight: 12,
  },
  {
    keywords: ['bank', 'fintech', 'payment', 'analytics', 'a/b', 'feature flag', 'kvk', 'sso'],
    capability: 'Digital Banking, KVK/SSO & Analytics Experimentation',
    evidence: '8+ yrs Digital Banking across commercial onboarding & investment portals',
    weight: 12,
  },
];

export function analyzeRoleFit(rawInput: string): RoleFitAnalysis {
  const q = rawInput.toLowerCase();
  const matchedCapabilities: string[] = [];
  const relevantEvidence: string[] = [];
  let earned = 32;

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
      'Angular, Nx Monorepos & TypeScript',
      'AI-Assisted Delivery & WCAG 2.2 Quality'
    );
    relevantEvidence.push(
      'Digital Banking Portals (+35% productivity, +40% satisfaction)',
      'Modernisation & Aviation 3D (+60% perf, -75% regression cost)'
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
      ? 'Strong executive leadership & governance alignment across Agile Scrum/Kanban teams, PR standards, stakeholder alignment, and AI enablement.'
      : 'High hands-on architectural alignment across modern Angular/Nx systems, automated QA, accessible UI, and AI-assisted delivery.',
  };
}

export interface InterviewQaItem {
  id: string;
  category: 'Architecture' | 'Leadership' | 'AI Workflow' | 'Quality & 3D';
  question: string;
  executiveBrief: string;
  proofMetric: string;
}

export const INTERVIEW_QA_BANK: InterviewQaItem[] = [
  {
    id: 'qa-nx-banking',
    category: 'Architecture',
    question: 'How does Mohit structure Nx monorepos and micro-frontends for large banking teams?',
    executiveBrief:
      'Enforces strict Nx library boundaries (feature, data-access, UI, util), shared Signal-based state contracts, and federated module boundaries so independent squads ship safely without circular coupling.',
    proofMetric: '+35% team productivity & +60% runtime performance lift',
  },
  {
    id: 'qa-leadership-coe',
    category: 'Leadership',
    question: 'What is Mohit’s approach to mentoring engineers and running PR governance?',
    executiveBrief:
      'Combines constructive architecture reviews, documented ADRs, and pairing with Product, UX, and QA stakeholders—built on 4+ years in UX Centers of Excellence and Technical Lead roles.',
    proofMetric: '+40% stakeholder satisfaction · Dell Champion Award',
  },
  {
    id: 'qa-ai-sdlc',
    category: 'AI Workflow',
    question: 'How does Mohit apply GitHub Copilot and AI safely in regulated enterprise environments?',
    executiveBrief:
      'Uses structured prompt templates for boilerplate, Signal refactors, and Playwright specs while keeping strict human ownership over security boundaries, PII scrubbing, WCAG compliance, and architecture.',
    proofMetric: 'Active daily Copilot SDLC workflow · Zero blind AI merges',
  },
  {
    id: 'qa-a11y-testing',
    category: 'Quality & 3D',
    question: 'How does Mohit balance WCAG 2.2 accessibility, test coverage, and complex UI like 3D WebGL?',
    executiveBrief:
      'Builds semantic ARIA primitives directly into reusable design systems, backs critical onboarding flows with Playwright & Cucumber BDD, and tunes Three.js WebGL scenes for field tablet responsiveness.',
    proofMetric: '-75% regression testing time · 4+ yrs WebGL aviation apps',
  },
];

