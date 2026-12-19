import { useEffect, useRef, type CSSProperties } from 'react'
import { useInView, useReducedMotion } from 'motion/react'
import { cn } from '@/lib/cn'
import { Brush } from './Brush'

interface PaintedTextProps {
  text: string
  /** Trailing characters painted last in crimson and kept on the last word's line, e.g. "?" or "." */
  accent?: string
  className?: string
  /** ms before the first letter starts */
  start?: number
  /** ms between letters — the brush's pace */
  step?: number
  /** ms each letter takes to dry in; longer than `step`, so neighbours overlap into one stroke */
  duration?: number
  /** Paint as soon as it mounts instead of when it scrolls into view (the hero). */
  immediate?: boolean
}

/** Pause while the brush lifts off one line and is set down at the start of the next. */
const LINE_GAP = 280
/** Where the bristle tip sits inside the brush icon, as a fraction of its box. */
const TIP_X = 0.08
const TIP_Y = 0.9

/**
 * Text that one brush paints in, letter by letter, the first time it is seen.
 *
 * The letters are laid out first, then measured, so the single brush can glide
 * along each line at an even pace and arc down to the next line when the text
 * wraps. Each letter is uncovered by a soft-edged mask a moment after the brush
 * passes, and neighbouring letters overlap, so it reads as one continuous stroke.
 *
 * Screen readers get the plain string. Reduced motion shows the finished text.
 */
export function PaintedText({ text, accent = '', className, start = 0, step = 45, duration = 340, immediate = false }: PaintedTextProps) {
  const rootRef = useRef<HTMLSpanElement>(null)
  const brushRef = useRef<SVGSVGElement>(null)
  const inView = useInView(rootRef, { once: true, margin: '0px 0px -12% 0px' })
  const reduce = useReducedMotion()
  const go = immediate || inView

  useEffect(() => {
    const root = rootRef.current
    const brush = brushRef.current
    if (!root || !brush) return
    if (reduce) {
      root.classList.add('is-painted')
      return
    }
    if (!go) return

    const rootBox = root.getBoundingClientRect()
    const cells = [...root.querySelectorAll<HTMLElement>('.paint-cell')]
    const size = brush.getBoundingClientRect().width

    // Time each letter, adding a pause wherever the text wraps to a new line.
    type Mark = { x: number; right: number; y: number; t: number; lineStart: boolean }
    const marks: Mark[] = []
    let t = 0
    let lastTop: number | null = null
    cells.forEach((cell, index) => {
      const box = cell.getBoundingClientRect()
      const top = Math.round(box.top - rootBox.top)
      const lineStart = lastTop !== null && Math.abs(top - lastTop) > box.height * 0.4
      if (index > 0) t += lineStart ? LINE_GAP : step
      lastTop = top
      cell.style.setProperty('--d', `${start + t}ms`)
      const y = box.top - rootBox.top + box.height * 0.62
      marks.push({ x: box.left - rootBox.left, right: box.right - rootBox.left, y, t, lineStart })
      // The stroke leaves the last letter at its right edge
      if (index === cells.length - 1) {
        marks.push({ x: box.right - rootBox.left, right: box.right - rootBox.left, y, t: t + step * 1.6, lineStart: false })
      }
    })

    root.classList.add('is-painting')
    if (marks.length < 2) return

    // One continuous path for the brush, with a gentle rock as it moves.
    const total = marks[marks.length - 1]!.t + 260
    const place = (m: Mark, i: number, lift = 0) => {
      const tilt = i % 2 === 0 ? -14 : -6
      return `translate(${m.x - size * TIP_X}px, ${m.y - size * TIP_Y - lift}px) rotate(${tilt}deg)`
    }
    const frames: Keyframe[] = [
      { offset: 0, opacity: 0, transform: place(marks[0]!, 0, size * 0.5), easing: 'cubic-bezier(.3,0,.2,1)' },
    ]
    marks.forEach((m, i) => {
      if (m.lineStart) {
        // Lift off past the end of the line and fade, then come down at the start
        // of the next one — never dragged back across paint that is already down.
        const prev = marks[i - 1]!
        const at = (x: number, y: number) =>
          `translate(${x - size * TIP_X}px, ${y - size * TIP_Y - size * 0.55}px) rotate(-26deg)`
        frames.push({ offset: (prev.t + 190) / total, opacity: 0, transform: at(prev.right + size * 0.35, prev.y), easing: 'step-end' })
        frames.push({ offset: (m.t + 5) / total, opacity: 0, transform: at(m.x - size * 0.45, m.y), easing: 'cubic-bezier(.2,.7,.3,1)' })
      }
      frames.push({
        offset: Math.min(1, (m.t + 90) / total),
        opacity: 1,
        transform: place(m, i),
        easing: m.lineStart || marks[i + 1]?.lineStart ? 'cubic-bezier(.4,0,.2,1)' : 'linear',
      })
    })
    frames.push({ offset: 1, opacity: 0, transform: place(marks[marks.length - 1]!, 0, size * 0.6) })

    // Keyframe offsets must never go backwards.
    for (let i = 1; i < frames.length; i++) {
      frames[i]!.offset = Math.max(frames[i]!.offset as number, frames[i - 1]!.offset as number)
    }

    const anim = brush.animate(frames, { duration: total, delay: start, fill: 'both' })
    return () => anim.cancel()
  }, [go, reduce, start, step])

  let index = 0
  const words = text.split(' ')

  return (
    <span ref={rootRef} className={cn('relative inline-block', className)} style={{ '--dur': `${duration}ms` } as CSSProperties}>
      <span className="sr-only">{text + accent}</span>
      <span aria-hidden>
        {words.map((word, w) => (
          <span key={w}>
            <span className="inline-block whitespace-nowrap">
              {[...word].map((letter) => {
                const i = index++
                return (
                  <span key={i} className="paint-cell" style={{ '--d': `${start + i * step}ms` } as CSSProperties}>
                    <span className="paint-letter">{letter}</span>
                  </span>
                )
              })}
              {w === words.length - 1 &&
                [...accent].map((letter) => {
                  const i = index++
                  return (
                    <span key={i} className="paint-cell text-ember" style={{ '--d': `${start + i * step}ms` } as CSSProperties}>
                      <span className="paint-letter">{letter}</span>
                    </span>
                  )
                })}
            </span>
            {w < words.length - 1 && ' '}
          </span>
        ))}
      </span>
      <Brush ref={brushRef} className="paint-brush" />
    </span>
  )
}
