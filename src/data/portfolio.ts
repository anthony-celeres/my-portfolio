export type AppId = 'finder' | 'photos' | 'about' | 'terminal' | 'resume' | 'mail';
export type AppearanceMode = 'light' | 'dark';
export type WallpaperId = 'sequoia' | 'sonoma' | 'ventura' | 'midnight';
export type ProjectCategory = 'Full-Stack' | 'Frontend' | 'Creative';

export interface WallpaperOption {
  id: WallpaperId;
  label: string;
  swatch: string;
}

export interface ProjectMetric {
  label: string;
  value: string;
}

export interface ProjectArchitecture {
  frontend: string;
  api: string;
  infra: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: ProjectCategory;
  year: string;
  tagColor: string;
  iconKey: 'activity' | 'palette' | 'layers' | 'shoppingBag';
  iconGradient: string;
  summary: string;
  stack: string[];
  metrics: ProjectMetric[];
  challenge: string;
  solution: string;
  architecture: ProjectArchitecture;
  liveUrl: string;
  repoUrl: string;
}

export interface SkillGroup {
  group: string;
  items: string[];
}

export interface ExperienceItem {
  period: string;
  role: string;
  company: string;
  location: string;
  highlight: string;
}

export interface EducationItem {
  period: string;
  degree: string;
  school: string;
  location: string;
  details: string;
}

export interface AchievementItem {
  year: string;
  title: string;
  issuer: string;
  type: 'Certificate' | 'Achievement';
  details: string;
}

export const CONTACT_EMAIL = 'anthony@celeres.dev';

export const PROFILE = {
  name: 'Anthony Celeres',
  initials: 'AC',
  role: 'Full-Stack Developer',
  location: 'San Francisco, CA',
  avatarUrl: '/avatar.jpg',
};

export const WALLPAPERS: WallpaperOption[] = [
  {
    id: 'midnight',
    label: 'Midnight Pro',
    swatch: 'linear-gradient(135deg, #060914 0%, #142042 52%, #1d3557 100%)',
  },
  {
    id: 'sequoia',
    label: 'Obsidian Ember',
    swatch: 'linear-gradient(135deg, #0f090a 0%, #3d1820 52%, #6e2b1d 100%)',
  },
  {
    id: 'sonoma',
    label: 'Abyssal Teal',
    swatch: 'linear-gradient(135deg, #041014 0%, #0b2d36 52%, #134e4a 100%)',
  },
  {
    id: 'ventura',
    label: 'Ultraviolet Noir',
    swatch: 'linear-gradient(135deg, #090616 0%, #241247 52%, #4a1747 100%)',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'aether-trace',
    title: 'Aether Trace',
    subtitle: 'Distributed Observability Workspace',
    category: 'Full-Stack',
    year: '2026',
    tagColor: '#FF453A',
    iconKey: 'activity',
    iconGradient: 'linear-gradient(180deg, #FF6961 0%, #D93025 100%)',
    summary:
      'Turns millions of live OpenTelemetry spans into a calm, navigable waterfall timeline with sub-200ms filtering.',
    stack: ['React 19', 'TypeScript', 'Go', 'ClickHouse', 'WebSockets'],
    metrics: [
      { label: 'p95 Latency', value: '180 ms' },
      { label: 'Spans / Day', value: '42M+' },
      { label: 'MTTR Drop', value: '38%' },
    ],
    challenge:
      'On-call engineers struggled with sluggish flamegraphs that froze browsers whenever traces crossed 5,000 microservice spans.',
    solution:
      'Engineered a virtualized Canvas 2D waterfall backed by incremental ClickHouse rollups and a snappy keyboard workflow.',
    architecture: {
      frontend:
        'Virtualized canvas timeline overlayed on accessible DOM rows, React 19 concurrent transitions, and Zustand state slices.',
      api:
        'Go gRPC/HTTP ingestion gateway with backpressure batching and multiplexed WebSocket anomaly streams.',
      infra:
        'ClickHouse materialized views partitioned by service and hour, Redis pub/sub fan-out, and blue/green deploys.',
    },
    liveUrl: 'https://example.com/aether-trace',
    repoUrl: 'https://github.com/example/aether-trace',
  },
  {
    id: 'verve-studio',
    title: 'Verve Studio',
    subtitle: 'Multi-Brand Design Token Engine',
    category: 'Frontend',
    year: '2025',
    tagColor: '#30D158',
    iconKey: 'palette',
    iconGradient: 'linear-gradient(180deg, #4CD964 0%, #1E8E3E 100%)',
    summary:
      'Automated Figma-to-CSS variable pipeline and accessible component library powering six product teams.',
    stack: ['TypeScript', 'Next.js', 'Style Dictionary', 'Radix UI', 'Playwright'],
    metrics: [
      { label: 'Bundle Size', value: '-41%' },
      { label: 'WCAG AA', value: '100%' },
      { label: 'Teams', value: '6' },
    ],
    challenge:
      'Six web apps had drifted into mismatched spacing, contrast regressions, and duplicated modal/popover logic.',
    solution:
      'Shipped a single token compiler, tree-shakable headless primitives, and automated visual diffing on every pull request.',
    architecture: {
      frontend:
        'Modular React component package with CSS custom property themes, strict keyboard support, and interactive docs.',
      api:
        'Webhook sync service normalizing Figma variables into CSS, Tailwind tokens, and mobile JSON outputs via PR automation.',
      infra:
        'Turborepo monorepo with Playwright visual regression checks and semantic releases to a private registry.',
    },
    liveUrl: 'https://example.com/verve-studio',
    repoUrl: 'https://github.com/example/verve-studio',
  },
  {
    id: 'pulse-canvas',
    title: 'Pulse Canvas',
    subtitle: 'Multiplayer Spatial Whiteboard',
    category: 'Creative',
    year: '2025',
    tagColor: '#0A84FF',
    iconKey: 'layers',
    iconGradient: 'linear-gradient(180deg, #64D2FF 0%, #0A84FF 100%)',
    summary:
      'Collaborative infinite whiteboard with CRDT conflict resolution, smooth 60fps pan/zoom, and live cursor presence.',
    stack: ['Three.js', 'Yjs', 'Node.js', 'PostgreSQL', 'Redis'],
    metrics: [
      { label: 'Live Editors', value: '250+' },
      { label: 'Sync RTT', value: '42 ms' },
      { label: 'Frame Rate', value: '60 fps' },
    ],
    challenge:
      'Remote design critiques stuttered on large wireframes, and simultaneous edits caused lost annotations.',
    solution:
      'Moved rendering onto a GPU-friendly spatial layer powered by Yjs CRDT state syncing with binary delta compression.',
    architecture: {
      frontend:
        'Hardware-accelerated viewport with damped inertia, frustum culling, and live presence cursors via requestAnimationFrame.',
      api:
        'Stateful Node.js WebSocket relay managing room awareness, binary Yjs update deltas, and signed JWT permissions.',
      infra:
        'Periodic CRDT document compaction into PostgreSQL with S3 asset storage and Redis adapter for horizontal scaling.',
    },
    liveUrl: 'https://example.com/pulse-canvas',
    repoUrl: 'https://github.com/example/pulse-canvas',
  },
  {
    id: 'kinfolk-commerce',
    title: 'Kinfolk Commerce',
    subtitle: 'Headless Editorial Storefront',
    category: 'Full-Stack',
    year: '2024',
    tagColor: '#FF9F0A',
    iconKey: 'shoppingBag',
    iconGradient: 'linear-gradient(180deg, #FFB340 0%, #D97706 100%)',
    summary:
      'Bespoke storefront for an independent ceramics house pairing print-grade photography with sub-second checkout.',
    stack: ['Next.js', 'PostgreSQL', 'Prisma', 'Stripe', 'Edge Cache'],
    metrics: [
      { label: 'Conversion', value: '+29%' },
      { label: 'Lighthouse', value: '99' },
      { label: 'Mobile LCP', value: '0.9 s' },
    ],
    challenge:
      'A sluggish legacy store lost mobile shoppers during high-traffic limited-edition ceramic drops.',
    solution:
      'Built an edge-cached catalog with atomic inventory reservation holds and a single-sheet Stripe checkout.',
    architecture: {
      frontend:
        'App Router storefront using streaming server components, responsive AVIF media, and minimal client JavaScript.',
      api:
        'Idempotent Stripe webhooks, optimistic cart updates, and temporary reservation locks against overselling.',
      infra:
        'Serverless Postgres with Prisma pooling, global CDN edge caching, and synthetic checkout uptime monitoring.',
    },
    liveUrl: 'https://example.com/kinfolk-commerce',
    repoUrl: 'https://github.com/example/kinfolk-commerce',
  },
];

export const SKILLS: SkillGroup[] = [
  {
    group: 'Frontend & UI',
    items: ['React 19', 'TypeScript', 'Next.js', 'CSS Architecture', 'Radix UI', 'Framer / Motion'],
  },
  {
    group: 'Backend & Data',
    items: ['Node.js', 'Go', 'PostgreSQL', 'Redis', 'ClickHouse', 'WebSockets / REST'],
  },
  {
    group: 'Creative & Tooling',
    items: ['Canvas 2D', 'Three.js', 'Playwright', 'Turborepo', 'Vite', 'GitHub Actions'],
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    period: '2024 — Present',
    role: 'Staff Frontend / Full-Stack Engineer',
    company: 'Atelier Digital',
    location: 'San Francisco · Remote',
    highlight:
      'Leading interactive web architecture, design systems, and flagship product launches for developer tools.',
  },
  {
    period: '2021 — 2024',
    role: 'Senior Product Engineer',
    company: 'Northstar Systems',
    location: 'New York, NY',
    highlight:
      'Built realtime observability dashboards and unified six apps onto a single multi-brand token system.',
  },
  {
    period: '2019 — 2021',
    role: 'Frontend Developer',
    company: 'Mono Studio',
    location: 'Brooklyn, NY',
    highlight:
      'Delivered editorial commerce storefronts, interactive product demos, and high-converting launch sites.',
  },
];

export const EDUCATION: EducationItem[] = [
  {
    period: '2015 — 2019',
    degree: 'B.S. in Computer Science',
    school: 'University of Your Choice',
    location: 'City, Country',
    details:
      'Focused on software engineering, web technologies, databases, and human-computer interaction.',
  },
  {
    period: '2023',
    degree: 'Full-Stack Web & Cloud Certification',
    school: 'Online Academy / Program',
    location: 'Remote',
    details:
      'Hands-on coursework covering TypeScript, modern React architecture, REST/WebSocket APIs, and PostgreSQL.',
  },
];

export const CERTIFICATES_ACHIEVEMENTS: AchievementItem[] = [
  {
    year: '2025',
    title: 'AWS Certified Developer — Associate',
    issuer: 'Amazon Web Services',
    type: 'Certificate',
    details:
      'Validated expertise in developing, deploying, and debugging cloud-native applications on AWS.',
  },
  {
    year: '2024',
    title: 'Meta Front-End Developer Professional Certificate',
    issuer: 'Meta · Coursera',
    type: 'Certificate',
    details:
      'Completed intensive projects covering React, responsive UI systems, testing, and UX engineering.',
  },
  {
    year: '2024',
    title: '1st Place — Full-Stack Web Hackathon',
    issuer: 'Tech Community Summit',
    type: 'Achievement',
    details:
      'Led a 3-person team to ship a real-time collaborative productivity app in 24 hours.',
  },
];
