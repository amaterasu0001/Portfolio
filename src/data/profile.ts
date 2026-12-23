import type { SocialLink } from '@/types'

/**
 * Single source of truth for identity and contact details.
 * Everything here was taken from the public GitHub profile and repositories;
 * fields marked TODO are things only Mahir can supply.
 */
export const profile = {
  firstName: 'Mahir',
  /** Full name as written on the DarkSiders project slides and the LinkedIn profile. */
  fullName: 'Mahir Faisal',
  username: 'amaterasu0001',
  roles: ['Developer', 'CSE Student', 'Builder'],
  /** Hero title. "Full-stack" is backed by LearnSphere (MERN) and A.V.I.A. (React + Fastify + Postgres). */
  title: 'Full-stack developer & CSE student',

  /**
   * Current role. Taken from Boraq's own team announcement (facebook.com/boraqio,
   * 29 Nov 2026): R&D team, "backend-focused software engineer".
   */
  work: {
    role: 'Software Engineer',
    team: 'R&D',
    company: 'Boraq',
    url: 'https://boraq.io',
    since: 'Nov 2026',
    summary:
      'Backend-focused software engineer on the R&D team, building the scalable services, APIs and integrations behind Boraq’s products.',
  },
  location: 'Dhaka, Bangladesh',
  githubUrl: 'https://github.com/amaterasu0001',

  /**
   * Verified from the course repositories: CSE 3100 (fork of the AUST course repo)
   * and CSE 2200 (LearnSphere README).
   */
  education: {
    school: 'Ahsanullah University of Science and Technology',
    shortName: 'AUST',
    program: 'Computer Science & Engineering',
  },

  headline:
    'I build full-stack web apps, bots and games — and I learn each stack by shipping something with it.',
  /** Hero bio — every project named here is a public repository. */
  intro:
    'I learn a stack by shipping something with it — from a 2D action game in C/C++ to a MERN tutoring platform with real-time chat, a Telegram reminder bot, and A.V.I.A., a crew-health monitoring system built for NASA Space Apps 2026.',
  /** Hero "working with" line. Each entry is used in at least one repository (see skills.ts). */
  stack: ['TypeScript', 'React', 'Node.js', 'Python', 'PostgreSQL'],

  /** TODO: add a public contact email, e.g. 'you@example.com'. The Email button appears automatically. */
  email: null as string | null,

  /**
   * TODO: drop your résumé at public/resume.pdf and set this to './resume.pdf'.
   * The "Résumé" button in the hero only renders when this is set.
   */
  resumeUrl: null as string | null,

  /** Canonical site URL (the Vercel deployment linked from the GitHub profile). */
  siteUrl: 'https://mahirfaisal.vercel.app' as string | null,
} as const

/** GitHub, Facebook and Instagram are listed on the public GitHub profile; the LinkedIn URL was supplied by Mahir. */
export const socials: SocialLink[] = [
  {
    label: 'GitHub',
    href: 'https://github.com/amaterasu0001',
    handle: '@amaterasu0001',
    icon: 'github',
    primary: true,
  },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/mahirfaisal0001/',
    handle: 'in/mahirfaisal0001',
    icon: 'linkedin',
    primary: true,
  },
  {
    label: 'Facebook',
    href: 'https://www.facebook.com/MadaraUchiha00001',
    handle: 'MadaraUchiha00001',
    icon: 'facebook',
    primary: false,
  },
  {
    label: 'Instagram',
    href: 'https://www.instagram.com/madaraa_uchihaaa__/',
    handle: '@madaraa_uchihaaa__',
    icon: 'instagram',
    primary: false,
  },
]

export const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'journey', label: 'Journey' },
  { id: 'github', label: 'GitHub' },
  { id: 'contact', label: 'Contact' },
] as const
