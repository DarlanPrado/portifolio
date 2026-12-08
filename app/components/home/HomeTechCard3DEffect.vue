<script setup lang="ts">
const MAX_TILT = 9
const LIFT_Z = 28

const containerRef = useTemplateRef<HTMLElement>('containerRef')
const tiltEnabled = ref(false)
const rotateX = ref(0)
const rotateY = ref(0)

const innerTransform = computed(() => {
  if (!tiltEnabled.value) {
    return undefined
  }
  return `rotateX(${rotateX.value}deg) rotateY(${rotateY.value}deg)`
})

function refreshEnabled() {
  if (!import.meta.client) {
    tiltEnabled.value = false
    return
  }
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const coarsePointer = window.matchMedia('(pointer: coarse)').matches
  const noHover = window.matchMedia('(hover: none)').matches
  tiltEnabled.value = !reducedMotion && !coarsePointer && !noHover
  if (!tiltEnabled.value) {
    rotateX.value = 0
    rotateY.value = 0
  }
}

function onPointerMove(event: PointerEvent) {
  if (!tiltEnabled.value || !containerRef.value) {
    return
  }
  if (event.pointerType !== 'mouse') {
    return
  }
  const rect = containerRef.value.getBoundingClientRect()
  const x = event.clientX - rect.left
  const y = event.clientY - rect.top
  const halfW = rect.width / 2
  const halfH = rect.height / 2
  rotateY.value = ((x - halfW) / halfW) * MAX_TILT
  rotateX.value = ((halfH - y) / halfH) * MAX_TILT
}

function onPointerLeave() {
  rotateX.value = 0
  rotateY.value = 0
}

let motionMq: MediaQueryList | undefined
let coarseMq: MediaQueryList | undefined
let hoverMq: MediaQueryList | undefined

function onMediaChange() {
  refreshEnabled()
}

onMounted(() => {
  if (!import.meta.client) {
    return
  }
  motionMq = window.matchMedia('(prefers-reduced-motion: reduce)')
  coarseMq = window.matchMedia('(pointer: coarse)')
  hoverMq = window.matchMedia('(hover: none)')
  motionMq.addEventListener('change', onMediaChange)
  coarseMq.addEventListener('change', onMediaChange)
  hoverMq.addEventListener('change', onMediaChange)
  refreshEnabled()
})

onBeforeUnmount(() => {
  motionMq?.removeEventListener('change', onMediaChange)
  coarseMq?.removeEventListener('change', onMediaChange)
  hoverMq?.removeEventListener('change', onMediaChange)
})
</script>

<template>
  <div
    ref="containerRef"
    class="h-full [perspective:1000px]"
    @pointermove="onPointerMove"
    @pointerleave="onPointerLeave"
  >
    <div
      class="h-full transition-transform duration-300 ease-out will-change-transform [transform-style:preserve-3d] motion-reduce:transition-none motion-reduce:will-change-auto"
      :style="{ transform: innerTransform }"
    >
      <div
        class="h-full [transform-style:preserve-3d] tech-card-3d-lift"
        :style="tiltEnabled ? { '--tech-card-lift-z': `${LIFT_Z}px` } : undefined"
      >
        <slot />
      </div>
    </div>
  </div>
</template>

<style scoped>
.tech-card-3d-lift :deep([data-slot='leading']),
.tech-card-3d-lift :deep([data-slot='title']),
.tech-card-3d-lift :deep([data-slot='description']),
.tech-card-3d-lift :deep(svg),
.tech-card-3d-lift :deep(.text-lg),
.tech-card-3d-lift :deep(.text-sm) {
  transform: translateZ(var(--tech-card-lift-z, 0));
  transform-style: preserve-3d;
}

@media (prefers-reduced-motion: reduce) {
  .tech-card-3d-lift :deep([data-slot='leading']),
  .tech-card-3d-lift :deep([data-slot='title']),
  .tech-card-3d-lift :deep([data-slot='description']),
  .tech-card-3d-lift :deep(svg),
  .tech-card-3d-lift :deep(.text-lg),
  .tech-card-3d-lift :deep(.text-sm) {
    transform: none;
  }
}
</style>
