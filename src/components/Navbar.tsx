import { useEffect, useState } from 'react'
import { motion, useScroll, useSpring } from 'motion/react'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { navLinks, profile } from '@/data/profile'
import { useActiveSection } from '@/hooks/useActiveSection'
import { cn } from '@/lib/cn'
import { GitHubIcon } from './BrandIcons'
import { Monogram } from './Monogram'

const sectionIds = navLinks.map((link) => link.id)

/**
 * Two pieces: a plain top bar that scrolls away with the hero, and a floating dock
 * at the bottom of the screen with the section links, reading progress and a
 * crimson "Let's talk" button. On small screens the links fold into a sheet
 * that opens upward from the dock.
 */
export function Navbar() {
  const active = useActiveSection(sectionIds)
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.3 })
  const activeLabel = navLinks.find((link) => link.id === active)?.label ?? navLinks[0].label

  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => event.key === 'Escape' && setOpen(false)
    const desktop = window.matchMedia('(min-width: 64rem)')
    const onChange = () => desktop.matches && setOpen(false)
    window.addEventListener('keydown', onKey)
    desktop.addEventListener('change', onChange)
    return () => {
      window.removeEventListener('keydown', onKey)
      desktop.removeEventListener('change', onChange)
    }
  }, [open])

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-fg focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-ink-950"
      >
        Skip to content
      </a>

      {/* Top bar — part of the page, not fixed */}
      <header className="absolute inset-x-0 top-0 z-30">
        <div className="container-page flex h-20 items-center justify-between">
          <a href="#home" className="flex items-center gap-3" aria-label={`${profile.fullName} — home`}>
            <Monogram />
            <span className="text-[0.9375rem] font-medium tracking-tight text-fg">{profile.fullName}</span>
          </a>
          <a
            href={profile.githubUrl}
            target="_blank"
            rel="noreferrer noopener"
            className="hidden h-9 items-center gap-2 rounded-full border border-line-strong px-3.5 text-sm text-fg transition-colors duration-150 hover:border-fg sm:inline-flex"
          >
            <GitHubIcon className="size-4" />
            <span className="font-mono text-xs">{profile.username}</span>
          </a>
        </div>
      </header>

      {/* Bottom dock */}
      <motion.nav
        aria-label="Primary"
        className="fixed inset-x-0 bottom-4 z-40 flex justify-center px-3 sm:bottom-6"
        // Slides up once the hero has started painting
        initial={{ y: 110, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 90, damping: 17, delay: 1.2 }}
      >
        <div className="relative w-full max-w-[26rem] lg:w-auto lg:max-w-none">
          {/* Mobile sheet, opens upward */}
          <div
            id="mobile-menu"
            className={cn(
              'absolute inset-x-0 bottom-full mb-2 origin-bottom rounded-3xl border border-line glass p-2 shadow-[0_20px_50px_-24px_rgb(60_30_20/0.5)] transition-[opacity,transform,visibility] duration-300 ease-out-expo lg:hidden',
              open ? 'visible translate-y-0 scale-100 opacity-100' : 'invisible translate-y-3 scale-[0.97] opacity-0',
            )}
          >
            <ul className="grid gap-0.5">
              {navLinks.map((link, index) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    onClick={close}
                    aria-current={active === link.id ? 'true' : undefined}
                    className={cn(
                      'flex items-center justify-between rounded-2xl px-4 py-3 text-base transition-colors',
                      active === link.id ? 'bg-ember text-paper' : 'text-muted hover:bg-fg/[0.05] hover:text-fg',
                    )}
                  >
                    {link.label}
                    <span className={cn('font-mono text-xs', active === link.id ? 'text-paper/70' : 'text-faint')}>
                      0{index + 1}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="glass relative flex h-14 items-center gap-1 overflow-hidden rounded-full border border-line-strong py-1.5 pl-1.5 pr-1.5 shadow-[0_18px_44px_-20px_rgb(60_30_20/0.55)]">
            <a href="#home" onClick={close} className="shrink-0 rounded-full" aria-label="Back to top">
              <Monogram className="size-10" />
            </a>

            {/* Desktop links */}
            <ul className="hidden items-center lg:flex">
              {navLinks.map((link) => {
                const isActive = active === link.id
                return (
                  <li key={link.id}>
                    <a
                      href={`#${link.id}`}
                      aria-current={isActive ? 'true' : undefined}
                      className={cn(
                        'relative block rounded-full px-3.5 py-2 text-sm transition-colors duration-300',
                        isActive ? 'text-paper' : 'text-muted hover:text-fg',
                      )}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="dock-pill"
                          className="absolute inset-0 rounded-full bg-fg"
                          transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                          aria-hidden
                        />
                      )}
                      <span className="relative">{link.label}</span>
                    </a>
                  </li>
                )
              })}
            </ul>

            {/* Mobile: current section + menu toggle */}
            <button
              type="button"
              className="flex min-w-0 flex-1 items-center justify-between gap-2 rounded-full px-3 text-left lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? 'Close menu' : 'Open menu'}
              onClick={() => setOpen((value) => !value)}
            >
              <span className="truncate text-sm font-medium text-fg">{activeLabel}</span>
              {open ? <X className="size-5 text-fg" aria-hidden /> : <Menu className="size-5 text-fg" aria-hidden />}
            </button>

            <a
              href="#contact"
              onClick={close}
              className="group ml-1 inline-flex h-full shrink-0 items-center gap-1.5 rounded-full bg-ember px-4 text-sm font-medium text-paper transition-colors duration-300 hover:bg-crimson-deep"
            >
              Let’s talk
              <ArrowUpRight className="size-4 transition-transform duration-300 ease-out-expo group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
            </a>

            {/* Reading progress, painted along the bottom edge of the dock */}
            <motion.span
              className="pointer-events-none absolute inset-x-6 bottom-0 h-[2px] origin-left rounded-full bg-ember"
              style={{ scaleX: progress }}
              aria-hidden
            />
          </div>
        </div>
      </motion.nav>
    </>
  )
}
