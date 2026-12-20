export type Link = { label: string; href: string };

export type Commit = {
  lane: 0 | 1;
  ref?: string;
  title: string;
  org: string;
  when: string;
  where?: string;
  points?: string[];
  anchor?: string;
};

export type GraphRow = Commit | 'fork' | 'merge';

export type Project = {
  id: string;
  name: string;
  summary: string;
  points?: string[];
  stack: string[];
  arch: string;
  repo: string;
  featured?: boolean;
  wide?: boolean;
};

export const profile = {
  name: 'Suyash Agarwal',
  role: 'Backend Engineer',
  location: 'India',
  greeting: "Hey there, I'm",
  summary: [
    'I build the parts of software you never see but always feel: fast search, services that talk to each other reliably, and the odd AI feature. Mostly in Go and TypeScript.',
    "When I'm not chasing a bug through logs, I'm probably on a football pitch. Glad you stopped by, have a look around.",
  ],
  resume: 'https://drive.google.com/file/d/1dV6p8YM20zlI8AO7aM4jW4Fsn3Is3Tka/view?usp=sharing',
};

export const contact = {
  email: 'suyashagarwal132@gmail.com',
  links: [
    { label: 'GitHub', href: 'https://github.com/Suyash-ag' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/suyash-agarwal-9b08b924b' },
    { label: 'Codolio', href: 'https://codolio.com/profile/suyash_ag' },
  ] satisfies Link[],
};

export const sections = [
  { id: 'top', label: 'Home' },
  { id: 'work', label: 'Work' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
] as const;

export const history: GraphRow[] = [
  {
    lane: 0,
    ref: 'HEAD → main',
    title: 'Software Engineering Intern',
    org: 'MindTickle',
    when: '2026-01 → HEAD',
    where: 'On-site',
    points: [
      'Cut global-search tail latency: module search p99 11.08s → 3.43s (−69%), end-to-end p99 10.94s → 5.17s (−53%), by running per-result calls in parallel with timeouts, skipping embeddings when NER finds an entity, and batching lookups.',
      'Shipped grouped (de-duplicated) global search from proto to UI, with a new gRPC RPC and 5 grouping buckets, and integrated an ML reranker behind a Redis-driven feature flag.',
      'Owned an automated user-replacement feature end to end for an enterprise automotive customer: wrote the TRD, caught 3 spec errors, redesigned it as one atomic transaction, and shipped ~60 MRs across 7 Go/Java/React repos (live Oct 2026).',
      '9 on-call shifts (113 incidents, 30+ RCAs): traced a SQL-store OOM hitting 11 services to a missing GOMEMLIMIT (CPU 12.2 → 4.5 cores), and guarded ~40 open GraphQL fields across 3 services with a Claude Code skill other teams adopted.',
    ],
  },
  'merge',
  { lane: 1, ref: 'side-projects', title: 'Agent harness', org: 'Run, trace and evaluate LLM agents', when: '2026', anchor: 'agent-harness' },
  { lane: 1, title: 'PeerVault', org: 'P2P file storage in Go', when: '2026', anchor: 'peervault' },
  { lane: 1, title: 'Pursuit', org: 'AI career intelligence platform', when: '2026', anchor: 'pursuit' },
  'fork',
  {
    lane: 0,
    title: 'Backend Development Intern',
    org: 'KoinX',
    when: '2025-05 → 2025-07',
    where: 'Remote',
    points: [
      'Redesigned invoice generation to fix reconciliation discrepancies, handling 1,000+ transactions a day with discount codes across 10+ pricing tiers.',
      'Built an admin API that creates affiliate users and issues referral links in one authenticated call, replacing a manual multi-step signup.',
    ],
  },
  'merge',
  { lane: 1, ref: 'college-projects', title: 'Traffic tracking', org: 'Drone-footage detection and tracking', when: 'B.Tech', anchor: 'traffic' },
  { lane: 1, title: 'ChatMe', org: 'Horizontally scaled real-time chat', when: 'B.Tech', anchor: 'chatme' },
  { lane: 1, title: 'DocuGenie', org: 'Chat with your PDFs', when: 'B.Tech', anchor: 'docugenie' },
  'fork',
  {
    lane: 0,
    ref: 'initial commit',
    title: 'B.Tech, Information Technology',
    org: 'IIITM Gwalior',
    when: '2022-11 → 2026-05',
    where: 'CGPA 8.1',
  },
];

export const projects: Project[] = [
  {
    id: 'agent-harness',
    name: 'Agent harness',
    featured: true,
    wide: true,
    summary: 'Run, trace and evaluate LLM agents, and see exactly which turn failed and why. Runs locally on Ollama and Postgres.',
    points: [
      'Every model reply and tool call is committed to Postgres before the next step, so a killed run resumes where it stopped; dangerous tool calls pause for human approval.',
      'Eval and benchmark runs on a Postgres job queue with parallel workers. Each failed case is labelled by cause and the turn that caused it; 4 agent configs compared on 24 cases (best 79%), with replay tests that need no model.',
    ],
    stack: ['Python', 'FastAPI', 'PostgreSQL', 'LangGraph', 'Ollama', 'React', 'Docker'],
    arch: 'CLI / UI → API → Postgres queue → Workers → Agent loop ⇄ Ollama',
    repo: 'https://github.com/Suyash-ag/agent-harness',
  },
  {
    id: 'pursuit',
    name: 'Pursuit',
    featured: true,
    summary: 'An AI-assisted command center for a job search: tracks applications, ingests job descriptions, and tailors a resume to each one.',
    points: [
      'Redis + BullMQ pipeline that pulls postings from a URL, matches them against your resume with schema-validated LLM output, and versions the tailored result.',
      'Response caching, SSE streaming, validation with retries, and a CI evaluation suite that tests accuracy and prompt-injection resistance.',
    ],
    stack: ['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'pgvector', 'Redis', 'BullMQ'],
    arch: 'React client → Express API → BullMQ → Worker → LLM → Postgres + pgvector',
    repo: 'https://github.com/Suyash-ag/Pursuit',
  },
  {
    id: 'peervault',
    name: 'PeerVault',
    featured: true,
    summary: 'Decentralized peer-to-peer file storage in Go. Files are content-addressed, encrypted while they stream, and replicated across peers.',
    points: [
      'SHA-256 content addressing gives deterministic indexing, de-duplication and tamper-evident reads.',
      'Streaming AES-256 (CTR) with a per-file IV in 32 KB of memory, plus peer discovery over mDNS, bootstrap nodes and peer exchange.',
    ],
    stack: ['Go', 'AES-256 CTR', 'SHA-256', 'TCP', 'mDNS'],
    arch: 'CLI → File server → AES-256 → CAS store ⇄ TCP transport ⇄ Peers',
    repo: 'https://github.com/Suyash-ag/PeerVault',
  },
  {
    id: 'chatme',
    name: 'ChatMe',
    summary: 'Real-time chat split into auth and chat services, scaled horizontally with Redis pub/sub on Kubernetes.',
    stack: ['Node.js', 'Socket.io', 'Redis', 'MongoDB', 'Kubernetes'],
    arch: 'React → Auth svc / Chat svc ⇄ Redis pub/sub → MongoDB',
    repo: 'https://github.com/Suyash-ag/ChatMe',
  },
  {
    id: 'traffic',
    name: 'Traffic tracking',
    summary: 'Detects and tracks every road user in dense drone footage of Indian intersections, then flags near-miss conflicts.',
    stack: ['Python', 'YOLO', 'BoT-SORT', 'OpenCV'],
    arch: 'Drone video → Tiled YOLO → BoT-SORT → Homography → Conflict detector',
    repo: 'https://github.com/Suyash-ag/traffic_tracking',
  },
  {
    id: 'docugenie',
    name: 'DocuGenie',
    summary: 'Upload a PDF and have a conversation with it. Gemini answers from the document, with chats saved per user.',
    stack: ['React', 'Express', 'MongoDB', 'Gemini'],
    arch: 'React → Express → Gemini, with MongoDB + Cloudinary',
    repo: 'https://github.com/Suyash-ag/DocuGenie',
  },
];

export const skills: [string, string[]][] = [
  ['Languages', ['Go', 'TypeScript', 'JavaScript', 'C++', 'Python', 'SQL']],
  ['Backend', ['gRPC', 'Protobuf', 'Node.js', 'Express', 'FastAPI', 'REST', 'Server-Sent Events', 'WebSockets', 'Microservices']],
  ['Data & search', ['PostgreSQL', 'pgvector', 'MySQL', 'MongoDB', 'Mongoose', 'Prisma', 'Redis', 'OpenSearch']],
  ['Queues & messaging', ['BullMQ', 'Redis pub/sub', 'Kafka']],
  ['AI & LLM', ['LLM APIs (Gemini)', 'LangGraph', 'Ollama', 'Agent evals', 'Embeddings & vector search', 'Rerankers', 'Prompt evals']],
  ['Infra', ['Docker', 'Docker Compose', 'Kubernetes', 'GitHub Actions', 'CI/CD', 'NGINX']],
  ['Observability', ['Datadog', 'Grafana']],
  ['Frontend', ['React', 'Vite', 'TanStack Query', 'Zustand', 'TailwindCSS', 'HTML']],
  ['Tools', ['Git', 'Postman', 'JWT', 'Firebase', 'Cloudinary']],
  ['Core CS', ['Data structures & algorithms', 'Operating systems', 'DBMS', 'Computer networks', 'OOP']],
];

export const achievements = [
  'Knight on LeetCode, 800+ problems solved',
  'Rank 447 of 25,000+ in LeetCode Weekly Contest 445',
  '2nd place, IIITM Winter Projects',
];

export const roles = [
  'Technical Coordinator, Infotsav',
  'Technical Executive, AASF: 20+ workshops for 400+ students',
  'Co-editor, Abhishar v14.0',
];
