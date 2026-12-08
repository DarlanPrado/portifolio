import {
  THEME_VIEW_TRANSITION_EASING,
  THEME_VIEW_TRANSITION_MS,
  canUseThemeViewTransition,
  getCircularRevealRadius
} from '~/utils/viewTransitionTheme'

export function useAnimatedColorModeToggle() {
  const colorMode = useColorMode()
  const appConfig = useAppConfig()

  const isDark = computed(() => colorMode.value === 'dark')

  function setColorMode(nextDark: boolean) {
    colorMode.preference = nextDark ? 'dark' : 'light'
  }

  function toggleFromClick(event: MouseEvent) {
    const nextDark = !isDark.value

    if (!canUseThemeViewTransition()) {
      setColorMode(nextDark)
      return
    }

    const x = event.clientX
    const y = event.clientY
    const radius = getCircularRevealRadius(
      x,
      y,
      window.innerWidth,
      window.innerHeight
    )

    const transition = document.startViewTransition!(() => {
      setColorMode(nextDark)
    })

    transition.ready
      .then(() => {
        document.documentElement.animate(
          {
            clipPath: [
              `circle(0px at ${x}px ${y}px)`,
              `circle(${radius}px at ${x}px ${y}px)`
            ]
          },
          {
            duration: THEME_VIEW_TRANSITION_MS,
            easing: THEME_VIEW_TRANSITION_EASING,
            pseudoElement: '::view-transition-new(root)'
          }
        )
      })
      .catch(() => {
        /* View transition skipped or aborted — theme already updated in callback */
      })
  }

  return {
    isDark,
    toggleFromClick,
    lightIcon: computed(() => appConfig.ui.icons.light),
    darkIcon: computed(() => appConfig.ui.icons.dark)
  }
}
