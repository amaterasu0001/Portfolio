import { useRef, type CSSProperties } from 'react'
import { useInView, useReducedMotion } from 'motion/react'
import { cn } from '@/lib/cn'
import { Brush } from './Brush'

interface PaintedTextProps {
  text: string
  className?: string
  /** ms before the first letter starts */
  start?: number
  /** ms between letters */
  step?: number
  /** ms each letter takes to paint */
  duration?: number
  /** Paint as soon as it mounts instead of when it scrolls into view (the hero). */
  immediate?: boolean
}

/**
 * Text that a small brush paints in, letter by letter, the first time it is seen.
 *
 * Screen readers get the plain string; the per-letter spans are hidden from them.
 * Words are kept whole (no break inside a word) so long titles still wrap normally.
 * Visitors who ask for reduced motion get the finished text straight away.
 */
export function PaintedText({ text, className, start = 0, step = 55, duration = 240, immediate = false }: PaintedTextProps) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: '0px 0px -12% 0px' })
  const reduce = useReducedMotion()
  const state = reduce ? 'is-painted' : immediate || inView ? 'is-painting' : ''

  let index = 0
  const words = text.split(' ')

  return (
    <span
      ref={ref}
      className={cn(state, className)}
      style={{ '--start': `${start}ms`, '--step': `${step}ms`, '--dur': `${duration}ms` } as CSSProperties}
    >
      <span className="sr-only">{text}</span>
      <span aria-hidden>
        {words.map((word, w) => (
          <span key={w}>
            <span className="inline-block whitespace-nowrap">
              {[...word].map((letter) => {
                const i = index++
                return (
                  <span key={i} className="paint-cell" style={{ '--i': i } as CSSProperties}>
                    <span className="paint-letter">{letter}</span>
                    <Brush className="paint-brush" />
                  </span>
                )
              })}
            </span>
            {w < words.length - 1 && ' '}
          </span>
        ))}
      </span>
    </span>
  )
}
