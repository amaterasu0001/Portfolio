import { useEffect, useId, useRef } from 'react'
import { useInView, useReducedMotion } from 'motion/react'
import colour from '@/assets/portrait-color.jpg'
import sketch from '@/assets/portrait-sketch.jpg'
import { profile } from '@/data/profile'
import { cn } from '@/lib/cn'

/*
  The zig-zag a brush follows across the photo, in the 800 × 1000 image space.
  Its thick, rough-edged stroke is the mask that uncovers the colour photo over the
  pencil sketch; the small brush rides the same path with <animateMotion>, so the
  two stay in step without any measuring.
*/
const STROKE =
  'M-40 80 C300 20 500 140 840 70 C520 200 260 220 -40 300 C300 300 520 420 840 380 ' +
  'C520 520 260 560 -40 640 C300 640 520 760 840 720 C520 860 260 900 -40 980 C300 980 520 1080 860 1040'

const DURATION = '3.2s'
// Eases in as the brush is set down, then settles slowly — no mechanical constant speed.
const SPLINE = { calcMode: 'spline', keyTimes: '0;1', keySplines: '0.42 0 0.22 1' } as const

interface PortraitPaintProps {
  className?: string
  /** ms to wait, once visible, before the brush starts */
  delay?: number
}

/**
 * The portrait starts as a pencil sketch and a brush paints it into colour.
 * Under reduced motion the colour photo is shown as it is.
 */
export function PortraitPaint({ className, delay = 0 }: PortraitPaintProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const svgRef = useRef<SVGSVGElement>(null)
  const inView = useInView(svgRef, { once: true, margin: '0px 0px -10% 0px' })
  const reduce = useReducedMotion()

  useEffect(() => {
    if (!inView || reduce) return
    const timer = window.setTimeout(() => {
      svgRef.current?.querySelectorAll<SVGAnimationElement>('[data-paint]').forEach((anim) => anim.beginElement())
    }, delay)
    return () => window.clearTimeout(timer)
  }, [inView, reduce, delay])

  const maskId = `paint-mask-${uid}`
  const roughId = `paint-rough-${uid}`

  return (
    <svg
      ref={svgRef}
      viewBox="0 0 800 1000"
      className={cn('block h-auto w-full', className)}
      role="img"
      aria-label={`Portrait of ${profile.fullName}`}
    >
      <defs>
        {/* Ragged bristle edges on the painted stroke */}
        <filter id={roughId} x="-20%" y="-20%" width="140%" height="140%">
          <feTurbulence type="fractalNoise" baseFrequency="0.022" numOctaves="3" seed="7" />
          <feDisplacementMap in="SourceGraphic" scale="70" />
          {/* …softened a touch, so the paint edge feathers instead of cutting */}
          <feGaussianBlur stdDeviation="6" />
        </filter>
        <mask id={maskId} maskUnits="userSpaceOnUse" x="0" y="0" width="800" height="1000">
          {reduce ? (
            <rect width="800" height="1000" fill="#fff" />
          ) : (
            <>
              <g filter={`url(#${roughId})`}>
                <path
                  d={STROKE}
                  pathLength={1}
                  fill="none"
                  stroke="#fff"
                  strokeWidth="300"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeDasharray="1 1"
                  strokeDashoffset="1"
                >
                  <animate data-paint attributeName="stroke-dashoffset" from="1" to="0" dur={DURATION} begin="indefinite" fill="freeze" {...SPLINE} />
                </path>
              </g>
              {/* Close any gaps the ragged edge left once the stroke is done */}
              <rect width="800" height="1000" fill="#fff" opacity="0">
                <animate
                  data-paint
                  attributeName="opacity"
                  values="0;0;1"
                  keyTimes="0;0.7;1"
                  calcMode="spline"
                  keySplines="0 0 1 1;0.4 0 0.2 1"
                  dur={`${parseFloat(DURATION) + 0.9}s`}
                  begin="indefinite"
                  fill="freeze"
                />
              </rect>
            </>
          )}
        </mask>
      </defs>

      <image href={sketch} width="800" height="1000" preserveAspectRatio="xMidYMid slice" />
      <image href={colour} width="800" height="1000" preserveAspectRatio="xMidYMid slice" mask={`url(#${maskId})`} />

      {!reduce && (
        <g opacity="0">
          <animate data-paint attributeName="opacity" values="0;1;1;0" keyTimes="0;0.06;0.9;1" dur={DURATION} begin="indefinite" fill="freeze" />
          <animateMotion data-paint path={STROKE} dur={DURATION} begin="indefinite" fill="freeze" keyPoints="0;1" {...SPLINE} />
          {/* The brush, scaled up and offset so its bristle tip sits on the path */}
          {/* A slow rock around the bristle tip, like a wrist at work */}
          <g>
            <animateTransform attributeName="transform" type="rotate" values="-7;5;-7" dur="0.9s" repeatCount="indefinite" calcMode="spline" keyTimes="0;0.5;1" keySplines="0.45 0 0.55 1;0.45 0 0.55 1" />
            <g transform="translate(-14 -172) scale(8)" className="text-ember" style={{ filter: 'drop-shadow(0 6px 6px rgb(60 30 20 / 0.25))' }}>
              <path d="M22.4 1.6 13.6 10.4" stroke="#7a5233" strokeWidth="2.6" strokeLinecap="round" />
              <path d="M22.4 1.6 18.6 5.4" stroke="#9a6c45" strokeWidth="2.6" strokeLinecap="round" />
              <path d="M15.2 8.8 11.9 8.4 9.9 10.4l3.7 3.7 2-2z" fill="#b8b0a3" />
              <path d="M10.1 10.6c-3.6.7-6 3.4-8.4 10.9 7-2.1 10-4.8 11.2-8.3z" fill="currentColor" />
            </g>
          </g>
        </g>
      )}
    </svg>
  )
}
