const WHEEL_THRESHOLD_PX = 360
const TOUCH_THRESHOLD_PX = 120
const IDLE_RESET_MS = 600
const BOTTOM_SETTLE_MS = 300
const BOTTOM_TOLERANCE_PX = 4

export function usePullToAdvanceProject(options: {
  enabled: Ref<boolean>
  onAdvance: () => void
}) {
  const progress = ref(0)
  const atBottom = ref(false)
  const reduceMotion = ref(false)

  let accumulatedPx = 0
  let activeThreshold = WHEEL_THRESHOLD_PX
  let atBottomSince: number | null = null
  let armed = false
  let idleTimer: ReturnType<typeof setTimeout> | null = null
  let touchLastY: number | null = null

  function clearIdleTimer() {
    if (idleTimer !== null) {
      clearTimeout(idleTimer)
      idleTimer = null
    }
  }

  function resetAccumulation() {
    accumulatedPx = 0
    progress.value = 0
    clearIdleTimer()
  }

  function isAtPageBottom(): boolean {
    const scrollTop = window.scrollY
    const scrollHeight = document.documentElement.scrollHeight
    const clientHeight = window.innerHeight
    return scrollTop + clientHeight >= scrollHeight - BOTTOM_TOLERANCE_PX
  }

  function updateBottomState() {
    const bottom = isAtPageBottom()
    atBottom.value = bottom

    if (!bottom) {
      atBottomSince = null
      armed = false
      resetAccumulation()
      return
    }

    const now = Date.now()
    if (atBottomSince === null) {
      atBottomSince = now
      armed = false
    } else if (!armed && now - atBottomSince >= BOTTOM_SETTLE_MS) {
      armed = true
    }
  }

  function scheduleIdleReset() {
    clearIdleTimer()
    idleTimer = setTimeout(() => {
      resetAccumulation()
    }, IDLE_RESET_MS)
  }

  function applyDelta(deltaPx: number) {
    if (!options.enabled.value || reduceMotion.value || deltaPx <= 0) {
      return
    }

    updateBottomState()
    if (!isAtPageBottom() || !armed) {
      return
    }

    accumulatedPx += deltaPx
    progress.value = Math.min(1, accumulatedPx / activeThreshold)
    scheduleIdleReset()

    if (accumulatedPx >= activeThreshold) {
      progress.value = 1
      clearIdleTimer()
      accumulatedPx = 0
      options.onAdvance()
    }
  }

  function onWheel(event: WheelEvent) {
    if (!options.enabled.value || reduceMotion.value) {
      return
    }

    updateBottomState()

    if (event.deltaY < 0) {
      resetAccumulation()
      if (!isAtPageBottom()) {
        atBottomSince = null
        armed = false
      }
      return
    }

    if (!isAtPageBottom()) {
      return
    }

    const now = Date.now()
    if (!armed && atBottomSince !== null && now - atBottomSince >= BOTTOM_SETTLE_MS) {
      armed = true
    }
    if (!armed) {
      return
    }

    activeThreshold = WHEEL_THRESHOLD_PX
    applyDelta(event.deltaY)
  }

  function onTouchStart(event: TouchEvent) {
    if (!options.enabled.value || reduceMotion.value) {
      return
    }
    touchLastY = event.touches[0]?.clientY ?? null
    updateBottomState()
    if (isAtPageBottom() && atBottomSince !== null) {
      const now = Date.now()
      if (now - atBottomSince >= BOTTOM_SETTLE_MS) {
        armed = true
      }
    }
  }

  function onTouchMove(event: TouchEvent) {
    if (!options.enabled.value || reduceMotion.value) {
      return
    }

    const y = event.touches[0]?.clientY
    if (y === undefined || touchLastY === null) {
      return
    }

    const delta = touchLastY - y
    touchLastY = y

    updateBottomState()

    if (delta < 0) {
      resetAccumulation()
      return
    }

    if (!isAtPageBottom() || !armed) {
      return
    }

    activeThreshold = TOUCH_THRESHOLD_PX
    applyDelta(delta)
  }

  function onTouchEnd() {
    touchLastY = null
  }

  function onScroll() {
    updateBottomState()
  }

  onMounted(() => {
    reduceMotion.value = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('wheel', onWheel, { passive: true })
    window.addEventListener('touchstart', onTouchStart, { passive: true })
    window.addEventListener('touchmove', onTouchMove, { passive: true })
    window.addEventListener('touchend', onTouchEnd, { passive: true })
    updateBottomState()
  })

  onBeforeUnmount(() => {
    clearIdleTimer()
    window.removeEventListener('scroll', onScroll)
    window.removeEventListener('wheel', onWheel)
    window.removeEventListener('touchstart', onTouchStart)
    window.removeEventListener('touchmove', onTouchMove)
    window.removeEventListener('touchend', onTouchEnd)
  })

  function resetProgress() {
    resetAccumulation()
  }

  return {
    progress,
    atBottom,
    reduceMotion,
    resetProgress
  }
}
