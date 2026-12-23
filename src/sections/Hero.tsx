import { useMemo, useRef, type PointerEvent, type ReactNode } from 'react'
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react'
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
// Entrance: a soft rise that comes into focus.
const rise = (delay: number) => ({
  initial: { opacity: 0, y: 18, filter: 'blur(6px)' },
  animate: { opacity: 1, y: 0, filter: 'blur(0px)' },
  transition: { duration: 0.9, delay, ease },
})

/*
  Paint order on load: the big word first, then the name, then the brush
  turns the pencil sketch into the photo.
*/
const WORD_START = 250
const WORD_STEP = 85
const NAME_START = 1000
const NAME_STEP = 65
const PORTRAIT_START = 1600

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

  // Gentle depth on scroll: the poster word drifts down, the polaroid lifts.
  const sectionRef = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end start'] })
  const wordY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 160])
  const wordOpacity = useTransform(scrollYProgress, [0, 0.8], [1, reduce ? 1 : 0.25])
  const photoY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -70])

  return (
    <section ref={sectionRef} id="home" className="relative overflow-hidden pb-28 pt-24 sm:pt-28 lg:pb-32">
      {/* Loose brushes lying on the page, as in a studio */}
      <Brush className="absolute left-[6%] top-[22%] hidden size-7 rotate-[200deg] text-ember/80 animate-wobble lg:block" />
      <Brush className="absolute right-[9%] top-[14%] hidden size-6 rotate-[30deg] text-fg/70 animate-wobble [animation-delay:-1.2s] md:block" />
      <Brush className="absolute bottom-[14%] left-[44%] hidden size-6 -rotate-[60deg] text-ember/70 animate-wobble [animation-delay:-2s] lg:block" />

      <div className="container-page relative">
        {/* The poster word, painted letter by letter */}
        <motion.p
          aria-hidden
          style={{ y: wordY, opacity: wordOpacity }}
          className="display select-none text-center text-[clamp(4.25rem,19vw,15.5rem)] leading-[0.82] text-ember will-change-transform"
        >
          <PaintedText text="Portfolio" immediate start={WORD_START} step={WORD_STEP} duration={460} />
        </motion.p>

        <div className="relative grid items-start gap-10 lg:-mt-[4.5vw] lg:grid-cols-[1fr_minmax(0,22rem)_1fr] lg:gap-8 xl:-mt-16">
          {/* Left — who */}
          <div className="order-2 text-center lg:order-1 lg:pt-28 lg:text-left">
            <motion.p
              {...rise(0.5)}
              className="flex items-center justify-center gap-3 font-mono text-xs uppercase tracking-[0.18em] text-muted lg:justify-start"
            >
              <span className="hidden h-px w-8 bg-ember lg:block" aria-hidden />
              <span>
                {profile.work.role}, {profile.work.team} at{' '}
                <a
                  href={profile.work.url}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="text-ember underline decoration-ember/30 underline-offset-4 transition-colors duration-300 hover:decoration-ember"
                >
                  {profile.work.company}
                </a>
              </span>
            </motion.p>

            <h1 className="display mt-4 text-[clamp(3.5rem,9vw,6.75rem)] text-fg">
              <PaintedText text={first} immediate start={NAME_START} step={NAME_STEP} duration={400} />
              {rest.length > 0 && (
                <>
                  {' '}
                  <br />
                  <PaintedText
                    text={rest.join(' ')}
                    immediate
                    start={NAME_START + first.length * NAME_STEP + 180}
                    accent="."
                    step={NAME_STEP}
                    duration={400}
                  />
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
                className="group inline-flex h-12 items-center gap-3 rounded-full bg-ember pl-6 pr-1.5 text-[0.9375rem] font-medium text-paper shadow-[0_12px_28px_-14px_rgb(124_16_32/0.9)] transition-[background-color,transform,box-shadow] duration-300 ease-out-expo hover:-translate-y-0.5 hover:bg-crimson-deep hover:shadow-[0_18px_34px_-14px_rgb(124_16_32/0.9)] active:translate-y-0"
              >
                See projects
                <span className="inline-flex size-9 items-center justify-center rounded-full bg-paper text-ember transition-transform duration-300 ease-out-expo group-hover:translate-y-0.5">
                  <ArrowDown className="size-4" aria-hidden />
                </span>
              </a>
              <a
                href="#contact"
                className="group inline-flex h-12 items-center gap-2 rounded-full border border-line-strong px-6 text-[0.9375rem] font-medium text-fg transition-[border-color,background-color] duration-300 ease-out-expo hover:border-fg hover:bg-fg/[0.04]"
              >
                Contact me
                <ArrowRight className="size-4 transition-transform duration-300 ease-out-expo group-hover:translate-x-0.5" aria-hidden />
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
          <motion.div style={{ y: photoY }} className="relative order-1 lg:order-2">
            <Polaroid />
          </motion.div>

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

/**
 * The taped polaroid. It drops onto the page with a little spring, and leans
 * toward the pointer a few degrees, like a print you could pick up.
 */
function Polaroid() {
  const reduce = useReducedMotion()
  const spring = { stiffness: 140, damping: 18, mass: 0.6 }
  const rotateX = useSpring(0, spring)
  const rotateY = useSpring(0, spring)

  const onMove = (event: PointerEvent<HTMLElement>) => {
    if (reduce || event.pointerType !== 'mouse') return
    const box = event.currentTarget.getBoundingClientRect()
    const x = (event.clientX - box.left) / box.width - 0.5
    const y = (event.clientY - box.top) / box.height - 0.5
    rotateY.set(x * 9)
    rotateX.set(-y * 7)
  }
  const onLeave = () => {
    rotateX.set(0)
    rotateY.set(0)
  }

  return (
    <motion.figure
      initial={{ opacity: 0, y: 48, rotate: -9, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, rotate: -2.5, scale: 1 }}
      transition={{
        opacity: { duration: 0.6, delay: 0.55, ease },
        default: { type: 'spring', stiffness: 70, damping: 15, mass: 0.9, delay: 0.55 },
      }}
      style={{ rotateX, rotateY, transformPerspective: 1000 }}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      className="relative mx-auto w-[min(78vw,20rem)] lg:w-full"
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
