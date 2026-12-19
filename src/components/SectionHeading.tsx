import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'
import { PaintedText } from './PaintedText'
import { Reveal } from './Reveal'

interface SectionHeadingProps {
  /** Short section name, shown as a small label above the title */
  eyebrow: string
  /** A string title is painted in letter by letter when it scrolls into view. */
  title: ReactNode
  description?: ReactNode
  align?: 'left' | 'center'
  /** `inverse` is for the crimson section: paper-coloured type. */
  tone?: 'default' | 'inverse'
  className?: string
}

export function SectionHeading({ eyebrow, title, description, align = 'left', tone = 'default', className }: SectionHeadingProps) {
  const inverse = tone === 'inverse'
  return (
    <div className={cn('max-w-4xl', align === 'center' && 'mx-auto text-center', className)}>
      <Reveal>
        <SectionPrompt label={eyebrow} tone={tone} className={align === 'center' ? 'justify-center' : undefined} />
      </Reveal>
      <h2
        className={cn(
          'display mt-5 text-[2.75rem] sm:text-6xl md:text-7xl',
          inverse ? 'text-paper' : 'text-fg',
        )}
      >
        {typeof title === 'string' ? <PaintedText text={title} step={32} duration={220} /> : title}
      </h2>
      {description && (
        <Reveal delay={0.15}>
          <p
            className={cn(
              'mt-6 max-w-2xl text-base leading-relaxed sm:text-lg',
              align === 'center' && 'mx-auto',
              inverse ? 'text-paper/80' : 'text-muted',
            )}
          >
            {description}
          </p>
        </Reveal>
      )}
    </div>
  )
}

/** Small label with a crimson rule in front of it — the site's section marker. */
export function SectionPrompt({
  label,
  tone = 'default',
  className,
}: {
  label: string
  tone?: 'default' | 'inverse'
  className?: string
}) {
  const inverse = tone === 'inverse'
  return (
    <p
      className={cn(
        'flex items-center gap-3 font-mono text-xs uppercase tracking-[0.18em]',
        inverse ? 'text-paper/75' : 'text-muted',
        className,
      )}
    >
      <span className={cn('h-px w-8', inverse ? 'bg-paper/70' : 'bg-ember')} aria-hidden />
      {label}
    </p>
  )
}
