export type ProjectCategory = 'Full-Stack' | 'AI / RAG' | 'Open Source';

export interface SocialLink {
  id: 'github' | 'linkedin' | 'x';
  index: string;
  label: string;
  url: string;
  handle: string;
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
  index: string;
  frameCode: string;
  title: string;
  subtitle: string;
  category: ProjectCategory;
  year: string;
  org: string;
  accent?: boolean;
  liveLabel: string;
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

export interface HatRole {
  id: string;
  index: string;
  label: string;
  short: string;
  headline: string;
  description: string;
  deliverables: string[];
  tint: string;
}

export interface MethodStep {
  index: string;
  word: string;
  summary: string;
  detail: string;
}

export interface CapabilityItem {
  index: string;
  title: string;
  summary: string;
  detail: string;
  pills: string[];
  ledger?: ExperienceItem[];
}

export interface FinderQuestion {
  id: 'building' | 'stage' | 'bottleneck' | 'timeline';
  index: string;
  question: string;
  options: string[];
}

export interface BuildAnswers {
  building: string;
  stage: string;
  bottleneck: string;
  timeline: string;
}

export interface BuildPlan {
  title: string;
  subtitle: string;
  components: [string, string, string];
  recommendedService: string;
  mailtoHref: string;
}

export interface ProofStat {
  value: string;
  accent: string;
  label: string;
  note: string;
}

export interface ReceiptCard {
  id: string;
  tag: string;
  title: string;
  issuer: string;
  year: string;
  rotation: string;
  summary: string;
  details: string;
  highlight: string;
}

export const CONTACT_EMAIL = '23-1-02249@vsu.edu.ph';

export const SOCIAL_LINKS: SocialLink[] = [
  {
    id: 'github',
    index: '01',
    label: 'GitHub',
    url: 'https://github.com/anthony-celeres',
    handle: '@anthony-celeres',
  },
  {
    id: 'linkedin',
    index: '02',
    label: 'LinkedIn',
    url: 'https://www.linkedin.com/in/aceleres-nimbus',
    handle: 'aceleres-nimbus',
  },
  {
    id: 'x',
    index: '03',
    label: 'X',
    url: 'https://x.com/tonioJPEG',
    handle: '@tonioJPEG',
  },
];

export const PROFILE = {
  name: 'Anthony Celeres',
  initials: 'AC',
  role: 'Full-Stack & Open Source Developer',
  subrole: 'AI / RAG & Systems Builder',
  location: 'Baybay City, Leyte, PH',
  coordinates: '10.74° N, 124.79° E',
  school: 'Visayas State University',
  avatarUrl: '/avatar.jpg',
};

export const MANIFESTO_LINES = [
  'The system.',
  'The user.',
  'The architecture.',
  'The bottleneck.',
  'The craft.',
];

export const STUDIO_PASS_STATS = [
  { value: '4+', label: 'shipped systems' },
  { value: '2', label: 'PyPI libraries' },
  { value: '3+', label: 'years building' },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'mahogany-syc',
    index: '01',
    frameCode: 'SYS-01',
    title: 'mahogany-syc',
    subtitle: 'MMH Dormitory Management Portal',
    category: 'Full-Stack',
    year: '2026',
    org: 'MMH · VSU',
    liveLabel: 'GitHub',
    summary:
      'Ongoing dormitory portal for MMH at Visayas State University designed to streamline daily living with a complex occupant retention Evaluation System, payments, attendance, and violation tracking.',
    stack: ['Full-Stack Web', 'Evaluation Engine', 'Payments', 'Attendance', 'Violations'],
    metrics: [
      { label: 'Status', value: 'Ongoing' },
      { label: 'Org', value: 'MMH · VSU' },
      { label: 'Core Modules', value: '4+' },
    ],
    challenge:
      'Managing dormitory operations—especially tracking occupant retention evaluations, payments, daily attendance, and violations—is tedious and error-prone when handled manually.',
    solution:
      'Developing a unified web portal with a structured multi-criteria Evaluation System for occupant retention alongside integrated payment, attendance, and violation workflows.',
    architecture: {
      frontend:
        'Responsive portal interface built for dormitory residents and administrators to handle evaluations, records, and daily workflows efficiently.',
      api:
        'Modular business logic powering the occupant retention Evaluation System, payment tracking, attendance logs, and violation records.',
      infra:
        'Centralized data model designed for reliable academic-term tracking and streamlined reporting for MMH at Visayas State University.',
    },
    liveUrl: 'https://github.com/anthony-celeres',
    repoUrl: 'https://github.com/anthony-celeres',
  },
  {
    id: 'clara',
    index: '02',
    frameCode: 'SYS-02',
    title: 'CLARA',
    subtitle: 'Civil Legal And Registry Assistant',
    category: 'AI / RAG',
    year: '2026',
    org: 'AI4Gov',
    accent: true,
    liveLabel: 'GitHub',
    summary:
      'AI chatbot assistant developed during the AI4Gov internship to help communities process Civil Registry Documents—such as Birth, Marriage, and Death Certificates—using a RAG system.',
    stack: ['RAG System', 'AI Chatbot', 'LLM', 'AI-Augmented Dev', 'Civic Tech'],
    metrics: [
      { label: 'Program', value: 'AI4Gov' },
      { label: 'Architecture', value: 'RAG' },
      { label: 'Focus', value: 'Civic Docs' },
    ],
    challenge:
      'Navigating civil registry requirements and procedures for Birth, Marriage, Death Certificates, and related records can be confusing and time-consuming for community members.',
    solution:
      'Built CLARA with Retrieval-Augmented Generation (RAG) so users get grounded, accessible, step-by-step guidance tailored to civil registry document processes.',
    architecture: {
      frontend:
        'Conversational chatbot UI focused on clear, citizen-friendly responses for document requirements and process guidance.',
      api:
        'RAG retrieval pipeline grounding LLM responses in curated civil legal and registry reference documents to reduce hallucinations.',
      infra:
        'Developed using AI-augmented engineering workflows focused on rapid iteration, accuracy verification, and practical public-service impact.',
    },
    liveUrl: 'https://github.com/anthony-celeres',
    repoUrl: 'https://github.com/anthony-celeres',
  },
  {
    id: 'auto-fio',
    index: '03',
    frameCode: 'SYS-03',
    title: 'auto-fio',
    subtitle: 'Automated fio Benchmark GUI Library',
    category: 'Open Source',
    year: '2025 — Present',
    org: 'PyPI',
    liveLabel: 'PyPI',
    summary:
      'Ongoing Python library published on PyPI that wraps fio (Flexible IO Tester) with a GUI to automatically benchmark and discover the optimal block size for external storage devices.',
    stack: ['Python', 'PyPI', 'fio', 'GUI', 'Storage Benchmarking'],
    metrics: [
      { label: 'Registry', value: 'PyPI' },
      { label: 'Status', value: 'Ongoing' },
      { label: 'Interface', value: 'GUI' },
    ],
    challenge:
      'Finding the optimal block size on an external storage device with fio usually requires running repetitive CLI commands and manually comparing raw throughput results.',
    solution:
      'Created auto-fio to provide an approachable GUI where users can configure and automate fio runs to identify the best-performing block size automatically.',
    architecture: {
      frontend:
        'User-friendly desktop GUI allowing quick configuration of target external devices and automated block-size test sweeps.',
      api:
        'Python orchestration layer wrapping fio (Flexible IO Tester) execution, parsing benchmark output, and ranking block-size performance.',
      infra:
        'Packaged and distributed as an open-source Python library via the Python Package Index (PyPI).',
    },
    liveUrl: 'https://pypi.org',
    repoUrl: 'https://github.com/anthony-celeres',
  },
  {
    id: 'cfm64',
    index: '04',
    frameCode: 'SYS-04',
    title: 'cfm64',
    subtitle: 'Celeres-Feistel Mix64',
    category: 'Open Source',
    year: '2025 — Present',
    org: 'PyPI',
    liveLabel: 'PyPI',
    summary:
      'Ongoing Python library on PyPI implementing cryptography-based index permutation with Block Sequential Access to optimize textual data loading.',
    stack: ['Python', 'PyPI', 'Feistel Network', 'Cryptography', 'Data Loading'],
    metrics: [
      { label: 'Registry', value: 'PyPI' },
      { label: 'Status', value: 'Ongoing' },
      { label: 'Access', value: 'Block Seq.' },
    ],
    challenge:
      'Purely random index shuffling over large textual datasets harms locality and slows down sequential storage reads during data loading.',
    solution:
      'Designed cfm64 (Celeres-Feistel Mix64) using Feistel-based index permutation paired with Block Sequential Access for deterministic, cache-friendly shuffled loading.',
    architecture: {
      frontend:
        'Clean Python library API designed for straightforward integration into textual data loading pipelines.',
      api:
        '64-bit Feistel-network index mixer generating bijective permutations without materializing massive shuffle arrays in memory.',
      infra:
        'Published as an ongoing open-source package on PyPI targeting efficient block-sequential textual data access.',
    },
    liveUrl: 'https://pypi.org',
    repoUrl: 'https://github.com/anthony-celeres',
  },
];

export const FOUR_HATS: HatRole[] = [
  {
    id: 'fullstack',
    index: '01',
    label: 'the full-stack engineer',
    short: 'Operational portals + workflows',
    headline: 'Turning messy real-world rules into clean daily systems.',
    description:
      'From occupant retention evaluations to payments, attendance, and violation tracking in mahogany-syc at MMH · VSU, I build web applications that handle complex logic without burying users in friction.',
    deliverables: ['TypeScript & React', 'Modular State & Rules', 'Admin + Resident Flows'],
    tint: 'linear-gradient(180deg, rgba(151,10,10,0.48), rgba(11,9,9,0.85))',
  },
  {
    id: 'ai-rag',
    index: '02',
    label: 'the AI / RAG builder',
    short: 'Grounded retrieval + civic AI',
    headline: 'Accuracy first. Confident output second.',
    description:
      'Developed CLARA during the AI4Gov internship using Retrieval-Augmented Generation so citizens get grounded, step-by-step guidance for Birth, Marriage, and Death Certificates instead of hallucinated guesses.',
    deliverables: ['RAG Retrieval Pipelines', 'LLM Chatbot UX', 'AI-Augmented Development'],
    tint: 'linear-gradient(180deg, rgba(30,28,28,0.35), rgba(11,9,9,0.88))',
  },
  {
    id: 'systems',
    index: '03',
    label: 'the systems & storage dev',
    short: 'Benchmarking + locality',
    headline: 'Software should cooperate with physical hardware.',
    description:
      'Whether wrapping fio in a GUI to discover optimal external-storage block sizes or mixing indices with a 64-bit Feistel network for Block Sequential Access, I care about what happens beneath the abstraction.',
    deliverables: ['fio Orchestration', 'Feistel Index Permutation', 'Data Loading Optimization'],
    tint: 'linear-gradient(180deg, rgba(179,17,13,0.52), rgba(11,9,9,0.86))',
  },
  {
    id: 'oss',
    index: '04',
    label: 'the open-source author',
    short: 'PyPI packages + clean APIs',
    headline: 'Shipping tools others can install and trust.',
    description:
      'Actively publishing and maintaining original Python libraries on PyPI—auto-fio and cfm64—with focused APIs, clear docs, and practical engineering intent.',
    deliverables: ['PyPI Packaging', 'Git & GitHub Workflows', 'GUI & Library Design'],
    tint: 'linear-gradient(180deg, rgba(45,42,40,0.4), rgba(151,10,10,0.72))',
  },
];

export const METHOD_STEPS: MethodStep[] = [
  {
    index: '01',
    word: 'diagnose',
    summary: 'Find the real bottleneck before writing code.',
    detail:
      'Map the manual workflow, retrieval failure mode, or storage I/O slow path so every line targets actual friction.',
  },
  {
    index: '02',
    word: 'architect',
    summary: 'Model the rules and boundaries cleanly.',
    detail:
      'Define the data model, evaluation criteria, or Feistel permutation contract upfront so complexity stays contained.',
  },
  {
    index: '03',
    word: 'ground',
    summary: 'Anchor AI and decisions in verified sources.',
    detail:
      'For RAG systems like CLARA, curate authoritative civil registry references to keep answers accurate and auditable.',
  },
  {
    index: '04',
    word: 'build',
    summary: 'Ship focused interfaces and modular logic.',
    detail:
      'Move fast with React, TypeScript, Python, and AI-augmented engineering—keeping components crisp and maintainable.',
  },
  {
    index: '05',
    word: 'benchmark',
    summary: 'Measure throughput, locality, and edge cases.',
    detail:
      'Automate block-size sweeps in auto-fio and test sequential access behavior instead of trusting assumptions.',
  },
  {
    index: '06',
    word: 'ship',
    summary: 'Package, document, and iterate in the open.',
    detail:
      'Publish clean releases to PyPI, push working builds for campus stakeholders, and refine from real usage.',
  },
];

export const SKILLS: SkillGroup[] = [
  {
    group: 'Languages & Web',
    items: ['Python', 'TypeScript', 'JavaScript', 'React', 'HTML / CSS', 'Full-Stack Web'],
  },
  {
    group: 'AI & Systems',
    items: ['RAG Systems', 'AI-Augmented Development', 'LLM Chatbots', 'fio / Storage I/O', 'Feistel Permutation'],
  },
  {
    group: 'Tooling & Platforms',
    items: ['PyPI Packaging', 'Git & GitHub', 'GUI Development', 'Vite', 'Data Loading Optimization'],
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    period: 'Aug 2026 — Present',
    role: 'Student Assistant',
    company: 'MMH · Visayas State University',
    location: 'Baybay City, Leyte, PH',
    highlight:
      'Developing mahogany-syc, an ongoing dormitory management portal featuring a complex occupant retention Evaluation System, payments, attendance, violations, and resident workflows.',
  },
  {
    period: 'Jun 2026 — Jul 2026',
    role: 'Student Intern',
    company: 'AI4Gov',
    location: 'Internship · Civic AI',
    highlight:
      'Developed CLARA (Civil Legal And Registry Assistant), a RAG-powered AI chatbot for civil registry document processing (Birth, Marriage, Death Certificates, etc.), gaining extensive experience in AI-Augmented Development.',
  },
  {
    period: 'Nov 2025 — Present',
    role: 'Open Source Developer',
    company: 'Python Package Index (PyPI)',
    location: 'Open Source · Remote',
    highlight:
      'Building ongoing Python libraries including auto-fio (GUI-based automation for finding optimal block sizes with fio) and cfm64 (Celeres-Feistel Mix64 for cryptography-based index permutation with Block Sequential Access).',
  },
];

export const EDUCATION: EducationItem[] = [
  {
    period: '2023 — Present',
    degree: 'B.S. in Computer Science',
    school: 'Visayas State University',
    location: 'Baybay City, Leyte, PH',
    details:
      'Active student developer working on full-stack campus systems, AI/RAG civic applications, and open-source Python libraries.',
  },
];

export const CERTIFICATES_ACHIEVEMENTS: AchievementItem[] = [
  {
    year: '2026',
    title: 'AI4Gov Internship — CLARA Civic AI Project',
    issuer: 'AI4Gov',
    type: 'Achievement',
    details:
      'Completed intensive internship focused on AI-Augmented Development and built a RAG-based civil registry assistant.',
  },
  {
    year: '2025 — Present',
    title: 'PyPI Open Source Author (auto-fio & cfm64)',
    issuer: 'Python Package Index (PyPI)',
    type: 'Achievement',
    details:
      'Publishing and actively maintaining original Python libraries for automated storage benchmarking and textual data loading optimization.',
  },
];

export const CAPABILITIES: CapabilityItem[] = [
  {
    index: '01',
    title: 'full-stack web portals',
    summary: 'Structured operational software for real-world teams.',
    detail:
      'Designing and shipping responsive web applications that replace manual spreadsheets with clear evaluation engines, tracking workflows, and clean administrative interfaces—modeled on mahogany-syc for MMH at VSU.',
    pills: ['TypeScript', 'React', 'HTML / CSS', 'Full-Stack Web', 'Vite', 'Evaluation Systems'],
  },
  {
    index: '02',
    title: 'AI & RAG assistants',
    summary: 'Grounded conversational systems built for accuracy.',
    detail:
      'Pairing LLMs with curated Retrieval-Augmented Generation pipelines so answers stay tethered to real documents and processes—just like CLARA during the AI4Gov internship.',
    pills: ['RAG Systems', 'AI-Augmented Dev', 'LLM Chatbots', 'Civic Tech', 'Python'],
  },
  {
    index: '03',
    title: 'Python & systems tooling',
    summary: 'Open-source packages engineered close to hardware.',
    detail:
      'Creating installable Python libraries and desktop GUIs for storage benchmarking (auto-fio wrapping fio) and cache-friendly shuffled textual data loading (cfm64 Feistel permutation).',
    pills: ['Python', 'PyPI Packaging', 'fio / Storage I/O', 'Feistel Permutation', 'GUI Development'],
  },
  {
    index: '04',
    title: 'experience & credentials',
    summary: 'B.S. Computer Science · MMH · AI4Gov · PyPI.',
    detail:
      'Currently pursuing a B.S. in Computer Science at Visayas State University (2023 — Present) while building production campus software, civic AI tools, and open-source Python packages.',
    pills: ['Visayas State University', 'B.S. Computer Science', 'Git & GitHub', 'Baybay City, Leyte'],
    ledger: EXPERIENCE,
  },
];

export const FINDER_QUESTIONS: FinderQuestion[] = [
  {
    id: 'building',
    index: '01',
    question: 'What are you building?',
    options: ['Web portal / app', 'AI / RAG chatbot', 'Python / CLI tool', 'Data pipeline'],
  },
  {
    id: 'stage',
    index: '02',
    question: 'Current stage',
    options: ['Just an idea', 'Prototype / MVP', 'Needs refactor', 'Ready to scale'],
  },
  {
    id: 'bottleneck',
    index: '03',
    question: 'Biggest bottleneck',
    options: ['Manual workflows', 'Hallucinating AI', 'Slow I/O / data', 'Unclear architecture'],
  },
  {
    id: 'timeline',
    index: '04',
    question: 'Timeline',
    options: ['ASAP (2–4 wks)', 'This quarter', 'Ongoing collab', 'Flexible'],
  },
];

export const DEFAULT_BUILD_ANSWERS: BuildAnswers = {
  building: 'Web portal / app',
  stage: 'Prototype / MVP',
  bottleneck: 'Manual workflows',
  timeline: 'This quarter',
};

export function resolveBuildPlan(answers: BuildAnswers): BuildPlan {
  let title = 'Full-Stack Portal Architecture';
  let subtitle =
    'Replace spreadsheet friction with structured rules, clean role workflows, and an auditable data model.';
  let components: [string, string, string] = [
    'Modular evaluation & workflow logic',
    'Responsive resident & admin interface',
    'Clean reporting & record persistence',
  ];
  let recommendedService = '01 Full-Stack Web Portals';

  if (answers.building === 'AI / RAG chatbot' || answers.bottleneck === 'Hallucinating AI') {
    title = 'Grounded RAG Assistant';
    subtitle =
      'Anchor LLM answers in curated reference documents so users get accurate, step-by-step guidance.';
    components = [
      'Curated document ingestion & retrieval layer',
      'Prompting & grounding guardrails for accuracy',
      'Clear conversational UI focused on task completion',
    ];
    recommendedService = '02 AI & RAG Assistants';
  } else if (
    answers.building === 'Python / CLI tool' ||
    answers.building === 'Data pipeline' ||
    answers.bottleneck === 'Slow I/O / data'
  ) {
    title = 'Systems & Python Package';
    subtitle =
      'Build a focused Python library or GUI wrapper that respects hardware locality and removes repetitive CLI work.';
    components = [
      'Core Python engine with minimal overhead',
      'Benchmarking or block-sequential access validation',
      'PyPI-ready packaging & clean documentation',
    ];
    recommendedService = '03 Python & Systems Tooling';
  }

  const subject = encodeURIComponent(`Project brief: ${title}`);
  const body = encodeURIComponent(
    `Hi Anthony,\n\nI used the Scope a Build tool on AC. Studio:\n- Building: ${answers.building}\n- Stage: ${answers.stage}\n- Bottleneck: ${answers.bottleneck}\n- Timeline: ${answers.timeline}\n- Recommended build: ${title} (${recommendedService})\n\nLet's talk!\n`
  );

  return {
    title,
    subtitle,
    components,
    recommendedService,
    mailtoHref: `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`,
  };
}

export const PROOF_STATS: ProofStat[] = [
  {
    value: '4',
    accent: '+',
    label: 'shipped & active systems',
    note: 'Spanning campus web portals, civic RAG AI, and PyPI libraries.',
  },
  {
    value: '2',
    accent: '',
    label: 'PyPI Python libraries',
    note: 'Original open-source tools: auto-fio and cfm64.',
  },
  {
    value: '3',
    accent: '+',
    label: 'years building software',
    note: 'B.S. Computer Science at Visayas State University.',
  },
];

export const RECEIPT_CARDS: ReceiptCard[] = [
  {
    id: 'rec-ai4gov',
    tag: 'INTERNSHIP · 2026',
    title: 'AI4Gov — CLARA Civic AI',
    issuer: 'AI4Gov',
    year: 'Jun — Jul 2026',
    rotation: '-3deg',
    summary: 'Built a RAG chatbot helping communities navigate Birth, Marriage, and Death Certificates.',
    highlight: 'AI-Augmented Development',
    details:
      'During the AI4Gov internship, developed CLARA (Civil Legal And Registry Assistant) using Retrieval-Augmented Generation so community members receive grounded, accessible guidance for civil registry document processing.',
  },
  {
    id: 'rec-mmh',
    tag: 'CAMPUS SYSTEM · 2026',
    title: 'MMH · VSU Portal',
    issuer: 'Visayas State University',
    year: 'Aug 2026 — Present',
    rotation: '2deg',
    summary: 'Developing mahogany-syc with an occupant retention Evaluation System, payments, and attendance.',
    highlight: 'Student Assistant',
    details:
      'Ongoing full-stack dormitory management portal built for MMH at Visayas State University. Unifies a complex occupant retention Evaluation System alongside payment, attendance, and violation tracking workflows.',
  },
  {
    id: 'rec-autofio',
    tag: 'OPEN SOURCE · PYPI',
    title: 'auto-fio Library',
    issuer: 'Python Package Index',
    year: '2025 — Present',
    rotation: '-2deg',
    summary: 'GUI-wrapped fio automation discovering optimal block sizes for external storage devices.',
    highlight: 'Storage Benchmarking',
    details:
      'Published and actively maintained on PyPI. Eliminates repetitive fio CLI sweeps by giving users a desktop GUI to automate block-size benchmarks and rank throughput results.',
  },
  {
    id: 'rec-cfm64',
    tag: 'OPEN SOURCE · PYPI',
    title: 'cfm64 Library',
    issuer: 'Python Package Index',
    year: '2025 — Present',
    rotation: '3deg',
    summary: 'Celeres-Feistel Mix64 index permutation with Block Sequential Access for textual data loading.',
    highlight: 'Cryptography · I/O',
    details:
      'Original Python package on PyPI implementing a 64-bit Feistel-network mixer paired with Block Sequential Access to deliver deterministic, cache-friendly shuffled textual data loading without huge index arrays.',
  },
];
