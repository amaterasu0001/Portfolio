import type { JourneyItem } from '@/types'

/**
 * Project and course dates come from commit history in the public repositories;
 * the Boraq role is dated by the company's own team announcement.
 * Newest first. Add hackathon results, certifications or jobs here as they happen.
 */
export const journey: JourneyItem[] = [
  {
    date: 'Nov 2026 – Present',
    title: 'Software Engineer, R&D — Boraq',
    body: 'Backend-focused engineer on the R&D team at Boraq, a software, AI and design studio working from Dhaka and Dubai. I build the scalable services, APIs and integrations that Boraq’s product ecosystem runs on.',
    kind: 'work',
    href: 'https://boraq.io',
    current: true,
    tags: ['Backend', 'APIs', 'Integrations'],
  },
  {
    date: 'Dec 2026',
    title: 'MemoryMateBot, rebuilt',
    body: 'Rewrote my first Python bot as a proper package: plain-English and repeating times in each user’s timezone, real alarms, open AI chat — and 166 tests behind it.',
    kind: 'project',
    repo: 'MemoryMateBot',
    tags: ['Python', 'APScheduler', 'unittest'],
  },
  {
    date: 'Dec 2026',
    title: 'Silent Failures — research dataset',
    body: 'Measured how often AI coding agents’ patches pass SWE-bench’s tests yet fail stronger ones: 380 of 1,791, or 21.2%. Released the dataset and trained a risk model that flags them with an AUROC of 0.728.',
    kind: 'research',
    repo: 'Dataset-Silent-Failure-',
    tags: ['Python', 'scikit-learn', 'SWE-bench'],
  },
  {
    date: 'Nov 2026',
    title: 'Jutsu Arena',
    body: 'A webcam game that recognises twelve hand signs in real time — MediaPipe in the browser, a FastAPI pose classifier behind it, and a sequence engine that turns signs into jutsu.',
    kind: 'project',
    repo: 'Jutsu-Arena-',
    tags: ['MediaPipe', 'FastAPI', 'React', 'Three.js'],
  },
  {
    date: 'Nov 2026',
    title: 'A.V.I.A. for NASA Space Apps 2026',
    body: 'A crew-health monitoring system: two React clients, a Fastify BFF and core API, PostgreSQL with row-level security, Redis and a PyTorch inference service, all in one Docker Compose stack.',
    kind: 'hackathon',
    repo: 'Nasa_App',
    tags: ['TypeScript', 'Fastify', 'PostgreSQL', 'Docker'],
  },
  {
    date: 'Jun – Jul 2025',
    title: 'CSE 3100 — Web Application Development with DevOps',
    body: 'Coursework at AUST. Built a React character explorer with URL-synced search, filtering and pagination, shipped through eleven pull requests.',
    kind: 'education',
    repo: 'cse-3100',
    tags: ['React', 'Pull requests'],
  },
  {
    date: 'Jun 2025',
    title: 'MemoryMateBot',
    body: 'My first public Python repository: a Telegram bot with persistent, restart-safe reminders and an LLM chat mode.',
    kind: 'project',
    repo: 'MemoryMateBot',
    tags: ['Python', 'SQLite', 'LLM API'],
  },
  {
    date: 'Jan – Mar 2025',
    title: 'LearnSphere',
    body: 'My first full-stack repository — a MERN tutoring platform with JWT auth, email-code password reset and Socket.IO chat. 61 commits with two teammates for Software Development Lab-3.',
    kind: 'project',
    repo: 'LearnSphere',
    tags: ['React', 'Express', 'MongoDB', 'Socket.IO'],
  },
  {
    date: 'Dec 2024',
    title: 'Picked a direction: the web',
    body: 'Set up my GitHub profile README and named the focus: JavaScript and React.',
    kind: 'milestone',
  },
  {
    date: 'Sep 2024',
    title: 'DarkSiders',
    body: 'Published a three-level 2D action game in C/C++, built with two teammates on a thin OpenGL wrapper and no engine.',
    kind: 'project',
    repo: 'DarkSiders',
    tags: ['C / C++', 'OpenGL'],
  },
  {
    date: 'May 2024',
    title: 'ShoeSphere — first shared repository',
    body: 'Started a Flutter storefront with a teammate — my first public repository built through a feature branch and pull requests.',
    kind: 'project',
    repo: 'ShoeSphere',
    tags: ['Flutter', 'Dart', 'Git'],
  },
]

/** What recent commits and the projects pinned on my GitHub profile point to. */
export const currentFocus = [
  {
    title: 'Backend services and APIs',
    body: 'Day to day at Boraq, and in my own work: a Fastify BFF and core API with Postgres row-level security, and a FastAPI pose-classification service.',
    evidence: 'Nasa_App · Jutsu-Arena-',
  },
  {
    title: 'Computer vision in the browser',
    body: 'MediaPipe hand tracking on the client, a Python classifier on the server, and only landmarks — never video — crossing between them.',
    evidence: 'Jutsu-Arena-',
  },
  {
    title: 'Evaluating AI coding agents',
    body: 'When does a patch that passes the tests still fail? A dataset of 2,493 agent patches and a model that predicts the silent failures.',
    evidence: 'Dataset-Silent-Failure-',
  },
  {
    title: 'Testing what I ship',
    body: '166 unittest cases behind MemoryMateBot, pytest and Vitest suites in Jutsu Arena, unit and end-to-end tests in A.V.I.A.',
    evidence: 'MemoryMateBot · Jutsu-Arena- · Nasa_App',
  },
]
