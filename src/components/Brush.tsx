import type { CSSProperties, Ref } from 'react'

/**
 * A small paintbrush, tip at the bottom left. The bristles take the current text colour,
 * so a brush painting crimson letters carries crimson paint.
 */
export function Brush({ className, style, ref }: { className?: string; style?: CSSProperties; ref?: Ref<SVGSVGElement> }) {
  return (
    <svg ref={ref} viewBox="0 0 24 24" className={className} style={style} aria-hidden focusable="false">
      {/* handle */}
      <path d="M22.4 1.6 13.6 10.4" stroke="#7a5233" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M22.4 1.6 18.6 5.4" stroke="#9a6c45" strokeWidth="2.6" strokeLinecap="round" />
      {/* ferrule */}
      <path d="M15.2 8.8 11.9 8.4 9.9 10.4l3.7 3.7 2-2z" fill="#b8b0a3" />
      {/* bristles, dipped in paint */}
      <path d="M10.1 10.6c-3.6.7-6 3.4-8.4 10.9 7-2.1 10-4.8 11.2-8.3z" fill="currentColor" />
    </svg>
  )
}
