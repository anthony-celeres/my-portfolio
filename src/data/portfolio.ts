export type AppId = 'finder' | 'photos' | 'about' | 'terminal' | 'resume' | 'mail';
export type AppearanceMode = 'light' | 'dark';
export type WallpaperId = 'sequoia' | 'sonoma' | 'ventura' | 'midnight';
export type ProjectCategory = 'Full-Stack' | 'AI / RAG' | 'Open Source';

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

export const CONTACT_EMAIL = '23-1-02249@vsu.edu.ph';

export const PROFILE = {
  name: 'Anthony Celeres',
  initials: 'AC',
  role: 'Full-Stack & Open Source Developer',
  location: 'Visayas State University, PH',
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
    id: 'mahogany-syc',
    title: 'mahogany-syc',
    subtitle: 'MMH Dormitory Management Portal',
    category: 'Full-Stack',
    year: '2026',
    tagColor: '#FF453A',
    iconKey: 'layers',
    iconGradient: 'linear-gradient(180deg, #FF6961 0%, #D93025 100%)',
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
    title: 'CLARA',
    subtitle: 'Civil Legal And Registry Assistant',
    category: 'AI / RAG',
    year: '2026',
    tagColor: '#30D158',
    iconKey: 'palette',
    iconGradient: 'linear-gradient(180deg, #4CD964 0%, #1E8E3E 100%)',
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
    title: 'auto-fio',
    subtitle: 'Automated fio Benchmark GUI Library',
    category: 'Open Source',
    year: '2025 — Present',
    tagColor: '#0A84FF',
    iconKey: 'activity',
    iconGradient: 'linear-gradient(180deg, #64D2FF 0%, #0A84FF 100%)',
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
    title: 'cfm64',
    subtitle: 'Celeres-Feistel Mix64',
    category: 'Open Source',
    year: '2025 — Present',
    tagColor: '#FF9F0A',
    iconKey: 'shoppingBag',
    iconGradient: 'linear-gradient(180deg, #FFB340 0%, #D97706 100%)',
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
