import Lenis from 'lenis'
import 'lenis/dist/lenis.css'

/**
 * Smooth, eased wheel scrolling for the page (Lenis).
 *
 * Lenis drives the real window scroll position, so IntersectionObserver, Motion's
 * useScroll and the URL hash all keep working. Touch scrolling stays native; visitors
 * who ask for reduced motion get plain 1:1 scrolling (Lenis honours that by default).
 */
let lenis: Lenis | null = null

export function startSmoothScroll() {
  if (lenis) return lenis
  lenis = new Lenis({
    autoRaf: true,
    lerp: 0.09,
    wheelMultiplier: 0.95,
    // In-page links (#projects, #contact …) glide there too, stopping a little
    // below the top edge, as scroll-padding-top did before.
    anchors: { offset: -24, duration: 1.3 },
    stopInertiaOnNavigate: true,
    // The case-study dialog has its own scroll area: let it scroll natively.
    allowNestedScroll: true,
  })
  return lenis
}

/** Freeze the page while a dialog is open. */
export function pauseSmoothScroll() {
  lenis?.stop()
}

export function resumeSmoothScroll() {
  lenis?.start()
}
