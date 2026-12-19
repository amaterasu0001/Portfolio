import { useMemo, type ReactNode } from 'react'
import { motion } from 'motion/react'
import { ArrowDown, ArrowRight, FileText, FolderGit2, GitCommitHorizontal, MapPin, Sparkles, Activity } from 'lucide-react'
import { Brush } from '@/components/Brush'
import { PaintedText } from '@/components/PaintedText'
import { PortraitPaint } from '@/components/PortraitPaint'
import { SocialLink } from '@/components/SocialLink'
import { featuredProjects, projectByRepo } from '@/data/projects'
import { profile, socials } from '@/data/profile'
import { useGitHub } from '@/hooks/useGitHub'
import { timeAgo } from '@/lib/format'
import type { SocialLink as SocialLinkData } from '@/types'

const ease = [0.16, 1, 0.3, 1] as const
const rise = (delay: number) => ({
  initial: { opacity: 0, y: 14 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay, ease },
})

/*
  Paint order on load: the big word first, then the name, then the brush
  turns the pencil sketch into the photo.
*/
const WORD_START = 250
const NAME_START = 900
const PORTRAIT_START = 1500

export function Hero() {
  const { data, calendar } = useGitHub()

  const latest = useMemo(
    () => [...data.repos].sort((a, b) => b.pushed_at.localeCompare(a.pushed_at))[0],
    [data.repos],
  )
  const latestName = latest ? (projectByRepo.get(latest.name)?.name ?? latest.name) : null

  const contactLinks: SocialLinkData[] = [
    ...socials.filter((link) => link.primary),
    ...(profile.email
      ? [{ label: 'Email', href: `mailto:${profile.email}`, handle: profile.email, icon: 'mail' as const, primary: true }]
      : []),
  ]

  const [first, ...rest] = profile.fullName.split(' ')

  return (
    <section id="home" className="relative overflow-hidden pb-28 pt-24 sm:pt-28 lg:pb-32">
      {/* Loose brushes lying on the page, as in a studio */}
      <Brush className="absolute left-[6%] top-[22%] hidden size-7 rotate-[200deg] text-ember/80 animate-wobble lg:block" />
      <Brush className="absolute right-[9%] top-[14%] hidden size-6 rotate-[30deg] text-fg/70 animate-wobble [animation-delay:-1.2s] md:block" />
      <Brush className="absolute bottom-[14%] left-[44%] hidden size-6 -rotate-[60deg] text-ember/70 animate-wobble [animation-delay:-2s] lg:block" />

      <div className="container-page relative">
        {/* The poster word, painted letter by letter */}
        <p
          aria-hidden
          className="display select-none text-center text-[clamp(4.25rem,19vw,15.5rem)] leading-[0.82] text-ember"
        >
          <PaintedText text="Portfolio" immediate start={WORD_START} step={90} duration={320} />
        </p>

        <div className="relative grid items-start gap-10 lg:-mt-[4.5vw] lg:grid-cols-[1fr_minmax(0,22rem)_1fr] lg:gap-8 xl:-mt-16">
          {/* Left — who */}
          <div className="order-2 text-center lg:order-1 lg:pt-28 lg:text-left">
            <motion.p
              {...rise(0.5)}
              className="flex items-center justify-center gap-3 font-mono text-xs uppercase tracking-[0.18em] text-muted lg:justify-start"
            >
              <span className="hidden h-px w-8 bg-ember lg:block" aria-hidden />
              {profile.title}
            </motion.p>

            <h1 className="display mt-4 text-[clamp(3.5rem,9vw,6.75rem)] text-fg">
              <PaintedText text={first} immediate start={NAME_START} step={80} />
              {rest.length > 0 && (
                <>
                  {' '}
                  <br />
                  <PaintedText text={rest.join(' ')} immediate start={NAME_START + first.length * 80} step={80} />
                  <span className="text-ember">.</span>
                </>
              )}
            </h1>

            <motion.p
              {...rise(0.9)}
              className="mx-auto mt-6 max-w-md text-[1.0625rem] leading-relaxed text-muted lg:mx-0"
            >
              {profile.headline}
            </motion.p>

            <motion.div {...rise(1)} className="mt-8 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
              <a
                href="#projects"
                className="group inline-flex h-12 items-center gap-3 rounded-full bg-ember pl-6 pr-1.5 text-[0.9375rem] font-medium text-paper shadow-[0_12px_28px_-14px_rgb(124_16_32/0.9)] transition-colors duration-150 hover:bg-crimson-deep"
              >
                See projects
                <span className="inline-flex size-9 items-center justify-center rounded-full bg-paper text-ember transition-transform duration-200 group-hover:translate-y-0.5">
                  <ArrowDown className="size-4" aria-hidden />
                </span>
              </a>
              <a
                href="#contact"
                className="inline-flex h-12 items-center gap-2 rounded-full border border-line-strong px-6 text-[0.9375rem] font-medium text-fg transition-colors duration-150 hover:border-fg"
              >
                Contact me
                <ArrowRight className="size-4" aria-hidden />
              </a>
              {profile.resumeUrl && (
                <a
                  href={profile.resumeUrl}
                  download
                  className="inline-flex h-12 items-center gap-2 rounded-full px-4 text-[0.9375rem] text-muted transition-colors hover:text-fg"
                >
                  <FileText className="size-4" aria-hidden />
                  Résumé
                </a>
              )}
            </motion.div>
          </div>

          {/* Centre — the polaroid */}
          <motion.figure
            initial={{ opacity: 0, y: 30, rotate: -6 }}
            animate={{ opacity: 1, y: 0, rotate: -2.5 }}
            transition={{ duration: 0.9, delay: 0.6, ease }}
            className="relative order-1 mx-auto w-[min(78vw,20rem)] lg:order-2 lg:w-full"
          >
            {/* tape */}
            <span className="absolute -top-3 left-1/2 z-10 h-7 w-28 -translate-x-1/2 rotate-[3deg] bg-[#e9dcc3]/80 shadow-sm" aria-hidden />
            <div className="bg-[#fdfaf4] p-3 pb-14 shadow-[0_30px_60px_-28px_rgb(60_30_20/0.55),0_2px_6px_rgb(60_30_20/0.12)] sm:p-3.5 sm:pb-16">
              <PortraitPaint delay={PORTRAIT_START} />
              <figcaption className="absolute inset-x-0 bottom-4 flex items-center justify-between px-5 font-mono text-[0.6875rem] text-faint sm:bottom-5">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="size-3.5" aria-hidden />
                  {profile.location}
                </span>
                <span>sketch → live</span>
              </figcaption>
            </div>
          </motion.figure>

          {/* Right — numbers, all from GitHub */}
          <motion.div {...rise(1.1)} className="order-3 lg:pt-32">
            <dl className="mx-auto grid max-w-md grid-cols-2 gap-x-6 gap-y-6 lg:mx-0 lg:ml-auto lg:max-w-[15rem] lg:grid-cols-1">
              <Stat icon={<FolderGit2 className="size-4" />} value={String(data.user.public_repos)} label="public repositories" />
              {calendar && (
                <Stat icon={<Activity className="size-4" />} value={String(calendar.total)} label="contributions, last year" />
              )}
              <Stat icon={<Sparkles className="size-4" />} value={String(featuredProjects.length)} label="featured case studies" />
              {latest && latestName && (
                <Stat
                  icon={<GitCommitHorizontal className="size-4" />}
                  value={latestName}
                  label={`latest push · ${timeAgo(latest.pushed_at)}`}
                  small
                />
              )}
            </dl>

            <ul className="mt-8 flex items-center justify-center gap-2 lg:justify-end" aria-label="Profiles">
              {contactLinks.map((link) => (
                <li key={link.label}>
                  <SocialLink link={link} />
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

function Stat({ icon, value, label, small }: { icon: ReactNode; value: string; label: string; small?: boolean }) {
  return (
    <div className="flex min-w-0 items-center gap-3">
      <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-full border border-line-strong text-ember" aria-hidden>
        {icon}
      </span>
      {/* dt comes first in the markup, as <dl> requires; column-reverse puts the number on top. */}
      <div className="flex min-w-0 flex-col-reverse">
        <dt className="mt-1 font-mono text-[0.6875rem] leading-tight text-muted">{label}</dt>
        <dd className={small ? 'truncate text-base font-medium text-fg' : 'display text-[1.75rem] leading-none text-fg'} title={value}>
          {value}
        </dd>
      </div>
    </div>
  )
}
