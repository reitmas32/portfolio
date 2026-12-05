// English content. Mirrors src/data/site.ts; logos, links, skills and tags come
// from the Spanish file so they stay in one place.
import * as es from './site';
import type { Experience, Project } from './site';

export const site = {
  ...es.site,
  role: 'Software engineer and co-founder',
  tagline:
    'Adapting how software is built to the new era of AI: platforms, CLIs and infrastructure that people and agents can operate safely. Go, Python, Rust and TypeScript.',
  location: 'Mexico City, Mexico',
} as const;

export const about = {
  headline: ['From writing code', 'to building companies'],
  /** Text between **double asterisks** is highlighted. */
  paragraphs: [
    "I'm co-founder and tech lead at **Foundathyon** and tech lead at **Konectus**. A couple of years ago, together with some friends, I also started **UniConHub**, a tech community to learn and build together.",
    'For years my job was solving problems someone else had already defined: APIs in **Go** and **Python**, real-time messaging systems, services at scale at **Mercado Libre**. That is where I learned that good code matters, but real impact is decided before the first line is written: what to build, for whom and why.',
    'Going from developer to founder meant changing the question from “how do I implement it?” to “which problem is worth solving?”. Today I build companies that want to change two things: how software is built, and how people relate to their customers.',
    'I still write code every day, but now I also design teams, processes and culture. And I still believe what I believed at the start: what really matters is built as a team.',
  ],
  stats: [
    { value: '6+', label: 'years building software' },
    { value: '70+', label: 'public repos' },
    { value: '2018', label: 'on GitHub since' },
  ],
};

const projectText: Record<string, Pick<Project, 'description'>> = {
  'agentic-dokploy': {
    description:
      'Security-first CLI that lets AI harnesses operate Dokploy: redacted reads, reviewed plans and multiple instances.',
  },
  keel: {
    description: 'Versioning and deploys to Dokploy gated on GitHub CI. If the tests fail, nothing ships.',
  },
};

export const projects: Project[] = es.projects.map((p) => ({ ...p, ...projectText[p.title] }));

export const skills = es.skills;

type ExperienceText = Pick<Experience, 'period' | 'title' | 'description'> & Partial<Pick<Experience, 'mode' | 'company' | 'details'>>;

const experienceText: Record<string, ExperienceText> = {
  Foundathyon: {
    period: 'Present',
    title: 'Co-founder and tech lead',
    description:
      'Platform to build, deploy and operate apps: deployments, managed databases, authentication (Accounts) and scheduled jobs, ready to be operated by AI agents.',
    details: [
      'Master/runners deployment architecture with builds on GitHub Actions and routing with Traefik.',
      'Managed Postgres and MongoDB databases with backups and per-plan quotas.',
      'Accounts: identity service in Go with OAuth (Apple, Google), magic link, TOTP MFA, RBAC and webhooks.',
      'The fdt CLI and skills so Claude Code and other agents can deploy and diagnose services; MCP Connect.',
      'Payments and subscriptions, admin panel, status page and a security audit.',
    ],
  },
  Konectus: {
    period: 'Feb 2026 — Now',
    title: 'Tech lead',
    mode: 'Full-time · Remote',
    description: 'I lead the technical side of the startup: architecture, software infrastructure and the team that builds it.',
    details: [
      'Multi-connector layer for the CRM with a shared contract: WhatsApp Cloud API, Baileys, Instagram, Messenger, Telegram and Email.',
      'Channel onboarding over RabbitMQ without sharing tokens, HMAC-signed webhooks, deduplication and per-organization isolation.',
      'message-dispatcher in Go: routes messages between connectors, the core and bots.',
      'Resilient AI agent connected to the Konectus API: multi-provider LLMs, RAG with pgvector, workflows and per-contact memory.',
    ],
  },
  'Mercado Libre': {
    period: 'Nov 2025 — Aug 2026',
    title: 'Sr Software Engineer',
    mode: 'Full-time · Mexico City, remote',
    description: "Backend services in Go inside one of Latin America's largest e-commerce ecosystems.",
    details: [
      'High-traffic backend services in Go and Java with MongoDB.',
      'Resilience mechanisms: retries with backoff, timeouts, circuit breakers and graceful degradation.',
      'Shadow testing flows to validate new versions with real traffic.',
      'Internal SDKs and AI tooling for development with Claude Code; automations with n8n.',
      'Monitoring with Datadog: metrics, traces, dashboards and alerts.',
    ],
  },
  Pepper: {
    period: 'Sep 2024 — Dec 2025',
    title: 'Software Engineer',
    mode: 'Temporary contract · Mexico City, remote',
    description:
      'Designed and built a real-time instant messaging system with WebSockets and RabbitMQ, optimizing queue usage and guaranteeing reliable delivery in distributed environments.',
    details: [
      'Microservices with hexagonal architecture and distributed tracing.',
      'Flight booking and card payment integrations, with transaction reconciliation.',
      'Historical search exposed over MCP and airport search with embeddings.',
    ],
  },
  Fairplay: {
    period: 'Aug 2023 — Aug 2024',
    title: 'Backend Developer',
    mode: 'Full-time · Mexico City, remote',
    description: 'Jr Backend Engineer: building technology to support the company’s growth.',
    details: [
      'Core banking for incoming funds and loan payment calculations.',
      'Integrations with bank transfers, digital cards (Pomelo) and the internal monolith.',
      'Started Go and Rust study groups within the team.',
    ],
  },
  'Facultad de Ingeniería, UNAM': {
    period: 'Mar — Apr 2023',
    title: 'Flutter instructor',
    company: 'School of Engineering, UNAM',
    description: 'Intro Flutter course with three projects: a mobile calculator, a personal website and a ChatGPT UI clone.',
  },
};

export const experience: Experience[] = es.experience.map((e) => ({ ...e, ...experienceText[e.company] }));

export const nav = [
  { label: 'Home', href: '#inicio' },
  { label: 'About', href: '#sobre-mi' },
  { label: 'Projects', href: '#proyectos' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experiencia' },
  { label: 'Contact', href: '#contacto' },
];
