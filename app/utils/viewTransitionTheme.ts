/** Max circle radius (px) to cover the viewport from a click point. */
export function getCircularRevealRadius(
  x: number,
  y: number,
  width: number,
  height: number
): number {
  const right = width - x
  const bottom = height - y

  return Math.max(
    Math.hypot(x, y),
    Math.hypot(right, y),
    Math.hypot(x, bottom),
    Math.hypot(right, bottom)
  )
}

export const THEME_VIEW_TRANSITION_MS = 500

export const THEME_VIEW_TRANSITION_EASING = 'cubic-bezier(0.4, 0, 0.2, 1)'

export function canUseThemeViewTransition(): boolean {
  if (import.meta.server) {
    return false
  }

  if (typeof document === 'undefined' || !document.startViewTransition) {
    return false
  }

  return !window.matchMedia('(prefers-reduced-motion: reduce)').matches
}
