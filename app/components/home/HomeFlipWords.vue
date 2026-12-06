<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    words: string[]
    duration?: number
  }>(),
  { duration: 3000 }
)

const index = ref(0)
const leaving = ref(false)
const prefersReducedMotion = ref(true)

let swapTimer: ReturnType<typeof setTimeout> | undefined
let exitTimer: ReturnType<typeof setTimeout> | undefined

const currentWord = computed(() => props.words[index.value] ?? props.words[0] ?? '')

function clearTimers() {
  if (swapTimer) {
    clearTimeout(swapTimer)
    swapTimer = undefined
  }
  if (exitTimer) {
    clearTimeout(exitTimer)
    exitTimer = undefined
  }
}

function scheduleNext() {
  if (prefersReducedMotion.value || props.words.length <= 1) {
    return
  }
  clearTimers()
  swapTimer = setTimeout(() => {
    leaving.value = true
    exitTimer = setTimeout(() => {
      index.value = (index.value + 1) % props.words.length
      leaving.value = false
      scheduleNext()
    }, 450)
  }, props.duration)
}

let motionMq: MediaQueryList | undefined

function onMotionPreferenceChange(event: MediaQueryListEvent) {
  prefersReducedMotion.value = event.matches
  if (event.matches) {
    clearTimers()
    leaving.value = false
  } else {
    scheduleNext()
  }
}

onMounted(() => {
  if (!import.meta.client) {
    return
  }
  motionMq = window.matchMedia('(prefers-reduced-motion: reduce)')
  prefersReducedMotion.value = motionMq.matches
  motionMq.addEventListener('change', onMotionPreferenceChange)
  scheduleNext()
})

onBeforeUnmount(() => {
  motionMq?.removeEventListener('change', onMotionPreferenceChange)
  clearTimers()
})
</script>

<template>
  <span
    class="relative inline-block min-w-[6ch] align-baseline text-primary"
    aria-live="polite"
  >
    <span
      class="inline-block px-1 font-semibold"
      :class="leaving ? 'home-flip-word-exit' : 'home-flip-word-enter'"
    >
      {{ currentWord }}
    </span>
  </span>
</template>

<style scoped>
.home-flip-word-enter {
  animation: home-flip-in 0.45s ease-out forwards;
}

.home-flip-word-exit {
  animation: home-flip-out 0.45s ease-in forwards;
  position: absolute;
  left: 0;
  top: 0;
}

@media (prefers-reduced-motion: reduce) {
  .home-flip-word-enter,
  .home-flip-word-exit {
    animation: none;
    position: static;
  }
}

@keyframes home-flip-in {
  from {
    opacity: 0;
    filter: blur(8px);
    transform: translateY(10px) scale(1.05);
  }
  to {
    opacity: 1;
    filter: blur(0);
    transform: translateY(0) scale(1);
  }
}

@keyframes home-flip-out {
  to {
    opacity: 0;
    filter: blur(8px);
    transform: translateY(-24px) translateX(12px) scale(1.35);
  }
}
</style>
