import type { Skill, SkillGroup } from '@/types'

/**
 * Only technologies that appear in the public repositories are listed, and each
 * one names the repositories that prove it (`usedIn` holds repo names).
 */
export const skills: Skill[] = [
  // Languages
  { name: 'TypeScript', group: 'Languages', usedIn: ['Nasa_App', 'Jutsu-Arena-', 'Portfolio'] },
  { name: 'Python', group: 'Languages', usedIn: ['Jutsu-Arena-', 'Dataset-Silent-Failure-', 'MemoryMateBot', 'Nasa_App'] },
  { name: 'JavaScript', group: 'Languages', usedIn: ['LearnSphere', 'cse-3100', 'amaterasu0001'] },
  { name: 'C / C++', group: 'Languages', usedIn: ['DarkSiders'] },
  { name: 'Dart', group: 'Languages', usedIn: ['ShoeSphere'] },
  { name: 'SQL', group: 'Languages', usedIn: ['Nasa_App', 'MemoryMateBot', 'Jutsu-Arena-'] },
  { name: 'HTML & CSS', group: 'Languages', usedIn: ['LearnSphere', 'cse-3100', 'Portfolio'] },

  // Frontend
  { name: 'React', group: 'Frontend', usedIn: ['Nasa_App', 'Jutsu-Arena-', 'LearnSphere', 'cse-3100', 'Portfolio'] },
  { name: 'Vite', group: 'Frontend', usedIn: ['Nasa_App', 'Jutsu-Arena-', 'LearnSphere', 'cse-3100', 'Portfolio'] },
  { name: 'Tailwind CSS', group: 'Frontend', usedIn: ['Jutsu-Arena-', 'Portfolio'] },
  { name: 'Motion / Framer Motion', group: 'Frontend', usedIn: ['Jutsu-Arena-', 'Portfolio'] },
  { name: 'Three.js', group: 'Frontend', usedIn: ['Jutsu-Arena-'] },
  { name: 'React Three Fiber', group: 'Frontend', usedIn: ['Nasa_App'] },
  { name: 'React Router', group: 'Frontend', usedIn: ['LearnSphere', 'cse-3100'] },
  { name: 'Bootstrap', group: 'Frontend', usedIn: ['LearnSphere', 'cse-3100'] },
  { name: 'Flutter', group: 'Frontend', usedIn: ['ShoeSphere'] },

  // Backend
  { name: 'FastAPI', group: 'Backend', usedIn: ['Jutsu-Arena-', 'Nasa_App'] },
  { name: 'Node.js', group: 'Backend', usedIn: ['Nasa_App', 'LearnSphere', 'amaterasu0001'] },
  { name: 'Fastify', group: 'Backend', usedIn: ['Nasa_App'] },
  { name: 'Express', group: 'Backend', usedIn: ['LearnSphere'] },
  { name: 'Socket.IO', group: 'Backend', usedIn: ['LearnSphere'] },
  { name: 'JWT auth', group: 'Backend', usedIn: ['LearnSphere'] },
  { name: 'Flask', group: 'Backend', usedIn: ['MemoryMateBot'] },

  // Data
  { name: 'PostgreSQL', group: 'Data', usedIn: ['Nasa_App'] },
  { name: 'SQLite', group: 'Data', usedIn: ['MemoryMateBot', 'Jutsu-Arena-'] },
  { name: 'Redis', group: 'Data', usedIn: ['Nasa_App'] },
  { name: 'MongoDB', group: 'Data', usedIn: ['LearnSphere'] },
  { name: 'pandas & NumPy', group: 'Data', usedIn: ['Dataset-Silent-Failure-', 'Jutsu-Arena-'] },

  // Tools & infra
  {
    name: 'Git & GitHub',
    group: 'Tools & Infra',
    usedIn: ['Nasa_App', 'LearnSphere', 'cse-3100', 'ShoeSphere'],
  },
  { name: 'Testing (pytest, Vitest, unittest)', group: 'Tools & Infra', usedIn: ['Jutsu-Arena-', 'MemoryMateBot', 'Nasa_App'] },
  { name: 'Docker Compose', group: 'Tools & Infra', usedIn: ['Nasa_App'] },
  { name: 'GitHub Actions', group: 'Tools & Infra', usedIn: ['amaterasu0001'] },
  { name: 'Nginx', group: 'Tools & Infra', usedIn: ['Nasa_App'] },
  { name: 'Jupyter / Colab', group: 'Tools & Infra', usedIn: ['Dataset-Silent-Failure-'] },
  { name: 'OpenGL / GLUT', group: 'Tools & Infra', usedIn: ['DarkSiders'] },

  // AI & integrations
  { name: 'MediaPipe (hand tracking)', group: 'AI & Integrations', usedIn: ['Jutsu-Arena-'] },
  { name: 'scikit-learn', group: 'AI & Integrations', usedIn: ['Dataset-Silent-Failure-', 'Jutsu-Arena-'] },
  { name: 'SWE-bench evaluation', group: 'AI & Integrations', usedIn: ['Dataset-Silent-Failure-'] },
  { name: 'PyTorch inference', group: 'AI & Integrations', usedIn: ['Nasa_App'] },
  { name: 'OpenRouter (LLM)', group: 'AI & Integrations', usedIn: ['MemoryMateBot'] },
  { name: 'Telegram Bot API', group: 'AI & Integrations', usedIn: ['MemoryMateBot'] },
  { name: 'REST APIs', group: 'AI & Integrations', usedIn: ['Nasa_App', 'Jutsu-Arena-', 'LearnSphere', 'cse-3100'] },
  { name: 'Nodemailer', group: 'AI & Integrations', usedIn: ['LearnSphere'] },
]

export const skillGroups: { group: SkillGroup; blurb: string }[] = [
  { group: 'Languages', blurb: 'What the repositories are written in' },
  { group: 'Frontend', blurb: 'Interfaces for web and mobile' },
  { group: 'Backend', blurb: 'APIs, auth and real-time' },
  { group: 'Data', blurb: 'Where state lives' },
  { group: 'Tools & Infra', blurb: 'Shipping and collaboration' },
  { group: 'AI & Integrations', blurb: 'Models, evaluation and third-party services' },
]

/**
 * Listed on the GitHub profile README but not yet backed by a public repository.
 * Shown separately so the skills grid stays evidence-only.
 */
export const selfReported = ['Java']
