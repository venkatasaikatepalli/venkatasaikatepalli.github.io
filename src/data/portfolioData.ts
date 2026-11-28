export const ASSETS = {
  monogramUrl:
    'https://lh3.googleusercontent.com/aida/ALJJyrDmSapjkBmqSiN0050BmjJynCiv67LTxG8bkNrhgufS0RchDQhq2I9CtZ05Ln8tBuwBYVGiAU1WjArscFm-Y5jmtWePFjLFj0SjY77gc-ibhKVO98LfHBRJBrQLKrgWWcHIIH3IF1lS1u6r82OKGtyHDMzIGWpyyhvG3bhhs3M3ujZOI7MEmNlNGl77P8WYbnHiBVSQ6FnQQ18ScogSgEuTRUXW5ncZ9h0t169booL3',
  portraitUrl:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuDAoSMzYrhKeO3bGnrgzBALakSCl6J5EJnQrK0jjUZgvy-3zaEwwa-PwB2CBzhTQFvqxqSFid_gZeMJgFTDnqS8aNhL0J8DCkDA8NNNtCJAOVYfFGBiMXE6maBxHAThqTtMKQjh-T5eDjOxZxe5-OnXzw9GzFaSDbFWRUF__Kdp7yvTTrwSpRzrP9VAYzxNbNuYA4sZlUjRwIHr1n1q6OfRePnFtRM4ZcrL2qyXnYhS',
};

export interface HeroStat {
  value: string;
  label: string;
  description: string;
  accentColor: string;
  gradientClass: string;
  hoverBorderClass: string;
}

export const HERO_STATS: HeroStat[] = [
  {
    value: '11+',
    label: 'Years',
    description: 'Engineering & Architecture Experience',
    accentColor: 'text-[#06b6d4]',
    gradientClass: 'from-[#06b6d4] to-transparent',
    hoverBorderClass: 'hover:border-[#06b6d4]/50',
  },
  {
    value: '20+',
    label: 'Web Apps',
    description: 'Shipped to Production at Enterprise Scale',
    accentColor: 'text-[#818cf8]',
    gradientClass: 'from-[#6366f1] to-transparent',
    hoverBorderClass: 'hover:border-[#6366f1]/50',
  },
  {
    value: '4',
    label: 'Products Founded',
    description: 'Bootstrapped Ventures across India & Global',
    accentColor: 'text-[#22d3ee]',
    gradientClass: 'from-[#06b6d4] via-[#6366f1] to-transparent',
    hoverBorderClass: 'hover:border-[#06b6d4]/50',
  },
  {
    value: '10+',
    label: 'Packages',
    description: 'Open Source Tooling & NPM Libraries',
    accentColor: 'text-[#6366f1]',
    gradientClass: 'from-[#6366f1] to-transparent',
    hoverBorderClass: 'hover:border-[#6366f1]/50',
  },
];

export interface AiPillar {
  id: string;
  title: string;
  description: string;
  tags: string[];
  accent: 'indigo' | 'cyan';
  spanWide?: boolean;
  icon: 'terminal' | 'workflow' | 'database' | 'link' | 'sparkles';
}

export const AI_PILLARS: AiPillar[] = [
  {
    id: 'genai',
    title: 'Generative AI & Prompt Design',
    description:
      'Advanced system prompting, chain-of-thought orchestration, few-shot contextual injection, and rigid Pydantic/JSON schema enforcement via native LLM function calling.',
    tags: ['Few-Shot', 'Structured JSON', 'Guardrails'],
    accent: 'indigo',
    icon: 'terminal',
  },
  {
    id: 'agentic',
    title: 'Agentic AI & Multi-Agent Loops',
    description:
      'Designing self-correcting task decomposition loops, human-in-the-loop validation barriers, dynamic tool invocation, and state machine graph workflows.',
    tags: ['ReAct Loops', 'Task Graphs', 'Tool Use'],
    accent: 'cyan',
    icon: 'workflow',
  },
  {
    id: 'rag',
    title: 'Hybrid RAG & Vector Search',
    description:
      'Dense semantic embeddings combined with sparse BM25 retrieval, cross-encoder reranking, hierarchical chunking strategies, and pgvector/Elastic indexing.',
    tags: ['Cohere Rerank', 'pgvector', 'Elasticsearch'],
    accent: 'indigo',
    icon: 'database',
  },
  {
    id: 'orchestration',
    title: 'LangChain, LangGraph & LlamaIndex',
    description:
      'Production orchestration using LangGraph cyclical graphs, state memory stores, asynchronous token streaming, and automated evaluation frameworks (RAGAS).',
    tags: ['LangGraph', 'LlamaIndex', 'RAGAS Eval'],
    accent: 'cyan',
    icon: 'link',
  },
  {
    id: 'google-adk',
    title: 'Google ADK & Multi-Modal Frontier Models',
    description:
      'Native integrations with Google AI Studio and Vertex AI pipelines. Harnessing Gemini 1.5 Pro and Flash massive context windows (2M+ tokens) for deep repository comprehension, multi-modal PDF parsing, and low-latency production inference routing.',
    tags: ['Gemini 1.5 Pro', 'Vertex AI', '2M Context', 'Multi-Modal'],
    accent: 'indigo',
    spanWide: true,
    icon: 'sparkles',
  },
];

export interface AuditTraceScenario {
  id: string;
  command: string;
  lines: { text: string; colorClass: string }[];
}

export const AUDIT_TRACE_SCENARIOS: AuditTraceScenario[] = [
  {
    id: 'monolith-core',
    command: 'audit-agent --repo=monolith-core',
    lines: [
      { text: '> AST Analysis complete: 142 functions analyzed', colorClass: 'text-[#06b6d4]' },
      {
        text: '> Discovered 3 N+1 query bottlenecks in /src/services/billing',
        colorClass: 'text-[#f8fafc]',
      },
      {
        text: '> Synthesizing Jest test suites: 100% assertions green',
        colorClass: 'text-[#818cf8]',
      },
      {
        text: '> PR #1409 generated: +420 / -890 lines optimized',
        colorClass: 'text-emerald-400',
      },
    ],
  },
  {
    id: 'wealth-api',
    command: 'audit-agent --repo=wealth-ledger-api',
    lines: [
      { text: '> Security AST scan: 88 FCA-regulated endpoints checked', colorClass: 'text-[#06b6d4]' },
      {
        text: '> Flagged unparameterized filter in /src/routes/portfolio.ts:114',
        colorClass: 'text-[#f8fafc]',
      },
      {
        text: '> Applied Zod strict schema + prepared statement patch',
        colorClass: 'text-[#818cf8]',
      },
      {
        text: '> PR #1412 verified: 0 high-severity findings remaining',
        colorClass: 'text-emerald-400',
      },
    ],
  },
];

export interface RagBenchmarkScenario {
  id: string;
  label: string;
  query: string;
  latencyMs: number;
  latencyPct: number;
  accuracy: string;
  accuracyPct: number;
  sourceRef: string;
}

export const RAG_BENCHMARK_SCENARIOS: RagBenchmarkScenario[] = [
  {
    id: 'mandate',
    label: 'FCA Mandate Lookup',
    query: 'Verify drawdown eligibility rules for Scottish Widows Pension Portfolio B',
    latencyMs: 280,
    latencyPct: 94,
    accuracy: '99.4%',
    accuracyPct: 99.4,
    sourceRef: 'SW-REG-2024 §14.2 · p.48',
  },
  {
    id: 'tax-relief',
    label: 'Tax Relief Clause',
    query: 'Compare annual allowance carry-forward thresholds across FY23–FY25 tranches',
    latencyMs: 245,
    latencyPct: 96,
    accuracy: '99.7%',
    accuracyPct: 99.7,
    sourceRef: 'HMRC-PTM055100 · p.12',
  },
];

export interface VentureItem {
  id: string;
  name: string;
  category: string;
  domain: string;
  url: string;
  description: string;
  stack: string[];
  statusLabel: string;
  accent: 'cyan' | 'indigo';
  architectureHighlights: string[];
  roleScope: string;
  impactMetric: string;
}

export const VENTURES: VentureItem[] = [
  {
    id: 'ebechana',
    name: 'EBechana',
    category: 'Marketplace Platform',
    domain: 'ebechana.com',
    url: 'https://ebechana.com',
    description:
      "India's modern classifieds marketplace connecting C2C buyers and sellers. Features instant digital storefront generation, instant photo compression, geolocation indexing, and zero-friction ad distribution.",
    stack: ['React', 'Node.js', 'PostgreSQL', 'GCP Cloud Run'],
    statusLabel: 'STATUS: LIVE / HIGH SCALE',
    accent: 'cyan',
    roleScope: 'Founder & Principal Architect (Zero-to-One)',
    impactMetric: 'Sub-second geo-indexed listing queries across regional clusters',
    architectureHighlights: [
      'Client-side WebP photo compression pipeline cutting media payload sizes by ~78% before upload.',
      'Spatial PostgreSQL indexing for radius-based hyperlocal buyer/seller matching.',
      'Stateless Cloud Run microservices with automatic horizontal scaling during traffic spikes.',
    ],
  },
  {
    id: 'aacharya',
    name: 'Aacharya',
    category: 'EdTech & Scheduling',
    domain: 'aacharya.net',
    url: 'https://aacharya.net',
    description:
      "India's first verified teacher appointment booking platform. Streamlines 1-on-1 tutoring sessions, automated calendar synchronization, verified credential checks, and direct UPI micro-transactions.",
    stack: ['Next.js', 'TypeScript', 'Redis', 'AWS Lambda'],
    statusLabel: 'STATUS: LIVE / EDTECH',
    accent: 'indigo',
    roleScope: 'Founder & Lead Full-Stack Engineer',
    impactMetric: 'Zero double-bookings with atomic Redis slot-locking',
    architectureHighlights: [
      'Distributed Redis slot reservation locks preventing race conditions during concurrent bookings.',
      'Automated webhook settlement flow integrating direct UPI micro-transactions and calendar invites.',
      'Credential verification workflow for educator onboarding and trust scoring.',
    ],
  },
  {
    id: 'goteacherpro',
    name: 'GoTeacherPro',
    category: 'Global SaaS',
    domain: 'goteacherpro.com',
    url: 'https://goteacherpro.com',
    description:
      'Global marketplace connecting international educators with students worldwide. Incorporates multi-currency Stripe billing, timezone-aware dynamic booking engines, and integrated interactive video rooms.',
    stack: ['Vue.js', 'FastAPI', 'Stripe Connect', 'Docker'],
    statusLabel: 'STATUS: LIVE / GLOBAL',
    accent: 'indigo',
    roleScope: 'Founder & Systems Architect',
    impactMetric: 'Multi-timezone conflict-free scheduling across 18+ timezones',
    architectureHighlights: [
      'Stripe Connect split-payout ledger supporting multi-currency settlements and automated tax invoices.',
      'IANA timezone-normalized availability engine built on FastAPI and containerized workers.',
      'Embedded low-latency interactive classroom sessions with synchronized session notes.',
    ],
  },
  {
    id: 'kisan365',
    name: 'Kisan365',
    category: 'AgriTech Logistics',
    domain: 'kisan365.com',
    url: 'https://kisan365.com',
    description:
      'Agri-tech fresh farm produce and vegetable distribution mobile and web application. Architected route-optimization algorithms and inventory forecasting for Hyderabad supply chains.',
    stack: ['React Native', 'Node.js', 'MySQL', 'AWS SQS'],
    statusLabel: 'STATUS: DEPLOYED / HYD SUPPLY',
    accent: 'cyan',
    roleScope: 'Founder & Mobile/Backend Architect',
    impactMetric: 'Morning farm-to-door dispatch routing across Hyderabad corridors',
    architectureHighlights: [
      'Event-driven AWS SQS dispatch queues decoupling order intake from cold-chain route batching.',
      'Cross-platform React Native field app supporting offline manifest updates for delivery agents.',
      'Perishable inventory forecasting model balancing daily mandi procurement against demand.',
    ],
  },
];

export interface ExperienceItem {
  id: string;
  company: string;
  period: string;
  role: string;
  subtitle: string;
  description: string;
  stack: string[];
  domain: 'fintech' | 'healthcare' | 'media' | 'foundational';
  highlighted?: 'cyan' | 'indigo';
}

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'lloyds',
    company: "LLOYD'S Technology Center",
    period: 'Oct 2024 — Present',
    role: 'Lead Software Engineer',
    subtitle: 'Project: Scottish Widows (UK Insurance & Wealth)',
    description:
      'Heading a squad of 10 engineers building high-security, compliant wealth advisory and retirement management applications. Designing foundational frontend architecture, micro-frontends, robust GCP serverless routines, and ensuring strict FCA compliance.',
    stack: ['React', 'Node.js', 'TypeScript', 'PostgreSQL', 'GCP'],
    domain: 'fintech',
    highlighted: 'cyan',
  },
  {
    id: 'tao',
    company: 'TAO DIGITAL INDIA Pvt. Ltd',
    period: 'Dec 2022 — Oct 2024',
    role: 'Consultant Team Lead',
    subtitle: 'Project: Careexpand (US Healthcare)',
    description:
      'Led an 8-engineer team driving HIPAA-compliant telehealth dashboards, dynamic patient monitoring charts, and real-time vital ingestion pipelines. Architected asynchronous messaging brokers and reduced core dashboard load times by 48%.',
    stack: ['React', 'Python', 'TypeScript', 'PostgreSQL', 'GCP'],
    domain: 'healthcare',
    highlighted: 'indigo',
  },
  {
    id: 'innova',
    company: 'INNOVA SOLUTIONS Pvt. Ltd',
    period: 'May 2021 — Oct 2022',
    role: 'Senior Software Engineer',
    subtitle: 'Healthcare Platforms',
    description:
      'Implemented scalable frontend UI layers and secure microservices integrations for clinical workflow tools. Engineered patient onboarding pipelines and automated test validation suites.',
    stack: ['React', 'Python', 'MySQL', 'GCP'],
    domain: 'healthcare',
  },
  {
    id: 'gaian',
    company: 'GAIAN SOLUTIONS Pvt. Ltd',
    period: 'Aug 2019 — Apr 2021',
    role: 'Frontend Developer / Team Lead',
    subtitle: 'Designer Canvas UI & ATSC 3.0 NextGen TV',
    description:
      'Spearheaded a 9-engineer UI team engineering the proprietary "Designer Canvas UI Tool" and the STF Analytics live visualizer. Architected interactive TV application frameworks utilizing AWS and D3.js data visualizations.',
    stack: ['AWS', 'D3.js', 'React', 'Node.js'],
    domain: 'media',
  },
  {
    id: 'inmar',
    company: 'INMAR TECHNOLOGIES',
    period: 'May 2018 — Aug 2019',
    role: 'Jr. Software Engineer to Tech Lead',
    subtitle: 'Promoted in 4 months',
    description:
      'Architected "INmail" (enterprise email marketing scaled to SendGrid benchmarks). Migrated legacy ColdFusion engines to Vue.js and Python with PySpark. Engineered "Elask", an in-house Python ORM for Elasticsearch.',
    stack: ['Vue.js', 'Python', 'PySpark', 'Elasticsearch'],
    domain: 'media',
  },
  {
    id: 'subalkan',
    company: 'Subalkan Technologies & SHPL',
    period: '2016 — 2018',
    role: 'Foundational Software Engineering',
    subtitle: 'Enterprise Web & Healthcare Systems',
    description:
      'Built Uni Healthcare (real-time ICU bed booking portal), Inspire Young India CRM & e-commerce portal, custom HRMS & payroll calculation engine, and the SHPLUI responsive lightweight CSS framework.',
    stack: ['JavaScript', 'CSS Architecture', 'SQL'],
    domain: 'foundational',
  },
];

export interface TechSkill {
  name: string;
  tone: 'indigo' | 'cyan' | 'crisp' | 'muted';
}

export interface TechCategory {
  id: string;
  title: string;
  spanWide?: boolean;
  skills: TechSkill[];
}

export const TECH_MATRIX: TechCategory[] = [
  {
    id: 'ai-data',
    title: 'AI & Data Engineering',
    skills: [
      { name: 'Generative AI', tone: 'indigo' },
      { name: 'LangChain', tone: 'cyan' },
      { name: 'Google ADK', tone: 'crisp' },
      { name: 'RAG', tone: 'cyan' },
      { name: 'Prompt Engineering', tone: 'crisp' },
      { name: 'Vector Search', tone: 'indigo' },
      { name: 'Pandas', tone: 'muted' },
      { name: 'PySpark', tone: 'muted' },
      { name: 'Hadoop', tone: 'muted' },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend Engineering',
    skills: [
      { name: 'React', tone: 'cyan' },
      { name: 'Vue.js', tone: 'crisp' },
      { name: 'Next.js / Nuxt', tone: 'crisp' },
      { name: 'TypeScript', tone: 'indigo' },
      { name: 'React Native', tone: 'crisp' },
      { name: 'Angular', tone: 'muted' },
      { name: 'D3.js', tone: 'cyan' },
      { name: 'Tailwind CSS', tone: 'crisp' },
      { name: 'Flutter / Ionic', tone: 'muted' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend & Distributed',
    skills: [
      { name: 'Node.js', tone: 'cyan' },
      { name: 'Python (FastAPI / Django)', tone: 'indigo' },
      { name: 'Java / Spring Boot', tone: 'crisp' },
      { name: 'NestJS', tone: 'crisp' },
      { name: 'Express.js', tone: 'muted' },
      { name: 'Redis', tone: 'cyan' },
      { name: 'Celery', tone: 'muted' },
      { name: 'Go / C++', tone: 'muted' },
    ],
  },
  {
    id: 'cloud',
    title: 'Cloud & DevOps',
    skills: [
      { name: 'GCP (GKE, Cloud Run)', tone: 'cyan' },
      { name: 'AWS (EC2, S3, RDS, Lambda)', tone: 'indigo' },
      { name: 'Docker', tone: 'crisp' },
      { name: 'Kubernetes', tone: 'crisp' },
      { name: 'Terraform', tone: 'muted' },
      { name: 'Jenkins & GitHub Actions', tone: 'muted' },
    ],
  },
  {
    id: 'databases',
    title: 'Databases, Search & Vector Stores',
    spanWide: true,
    skills: [
      { name: 'PostgreSQL (with pgvector)', tone: 'indigo' },
      { name: 'Elasticsearch', tone: 'cyan' },
      { name: 'MongoDB', tone: 'crisp' },
      { name: 'MySQL', tone: 'crisp' },
      { name: 'SQLite3', tone: 'muted' },
      { name: 'DynamoDB', tone: 'cyan' },
    ],
  },
];

export interface OpenSourceTool {
  id: string;
  name: string;
  description: string;
  techLabel: string;
  badgeLabel: string;
  url: string;
  accent: 'cyan' | 'indigo' | 'bright-cyan';
  installCmd: string;
  snippet: string;
}

export const OPEN_SOURCE_TOOLS: OpenSourceTool[] = [
  {
    id: 'create-pagin',
    name: 'create-pagin',
    description:
      'Ultra-lightweight zero-dependency JS library for client/server JSON pagination, multi-field filtering, and dynamic key sorting.',
    techLabel: 'JavaScript / NPM',
    badgeLabel: 'NPM PACKAGE',
    url: 'https://github.com/venkatasaikatepalli/create-pagin',
    accent: 'cyan',
    installCmd: 'npm install create-pagin',
    snippet: `import { paginate } from 'create-pagin';

const result = paginate(records, {
  page: 1,
  limit: 20,
  sortBy: 'createdAt:desc',
  filter: { status: 'active' }
});`,
  },
  {
    id: 'ignitorcss',
    name: 'ignitorcss',
    description:
      'Stylus-based modular responsive grid and utility CSS framework engineered for scalable design systems and minimal layout shifts.',
    techLabel: 'Stylus / CSS',
    badgeLabel: 'FRAMEWORK',
    url: 'https://github.com/ignitorcss/ignitorcss.github.io',
    accent: 'indigo',
    installCmd: 'npm install ignitorcss',
    snippet: `<div class="ig-grid ig-cols-12 ig-gap-6">
  <aside class="ig-col-4 ig-surface">Sidebar</aside>
  <main class="ig-col-8 ig-surface">Workspace</main>
</div>`,
  },
  {
    id: 'ignitorfonts',
    name: 'ignitorfonts',
    description:
      'Curated, performance-optimized web font icon collection designed with minimal DOM footprint and high rendering crispness across Retina displays.',
    techLabel: 'WebFonts / SVG',
    badgeLabel: 'ICON SUITE',
    url: 'https://github.com/ignitorcss/ignitorfonts',
    accent: 'bright-cyan',
    installCmd: 'npm install ignitorfonts',
    snippet: `<link rel="stylesheet" href="ignitorfonts.min.css" />
<i class="ig-icon ig-icon-terminal" aria-hidden="true"></i>`,
  },
];

export interface HonorItem {
  title: string;
  description: string;
  colorClass: string;
}

export const HONORS: HonorItem[] = [
  {
    title: 'Orotron MD Award',
    description:
      'Technical Excellence recognition for system architecture and developer mentorship.',
    colorClass: 'text-[#06b6d4]',
  },
  {
    title: '4-Month Elevation',
    description:
      'Promoted from Jr. Engineer to Tech Lead at Inmar for scaling the INmail engine.',
    colorClass: 'text-[#818cf8]',
  },
  {
    title: '5+ Scaled Platforms',
    description:
      'Architected and deployed enterprise commercial e-commerce systems into production.',
    colorClass: 'text-[#22d3ee]',
  },
  {
    title: '10+ Published Tools',
    description: 'Authored public NPM packages and open-source frontend toolchains.',
    colorClass: 'text-[#06b6d4]',
  },
  {
    title: 'BITS Pilani M.Tech',
    description:
      "Software Engineering master's degree through prestigious WILP curriculum.",
    colorClass: 'text-[#818cf8]',
  },
];
