<script setup lang="ts">
const props = defineProps<{
  visible: boolean
  progress: number
  completing: boolean
  reduceMotion: boolean
}>()

const glowHeight = computed(() => {
  if (props.completing) {
    return '100vh'
  }
  const basePx = 96
  const extraPx = 240 * Math.min(1, Math.max(0, props.progress))
  return `${basePx + extraPx}px`
})

const glowOpacity = computed(() => {
  if (props.completing) {
    return 0.92
  }
  if (props.reduceMotion) {
    return 0.2
  }
  const rest = 0.14
  return rest + Math.min(1, Math.max(0, props.progress)) * 0.62
})
</script>

<template>
  <div
    v-if="visible"
    class="project-next-viewport-glow"
    :class="{
      'project-next-viewport-glow--completing': completing,
      'project-next-viewport-glow--reduced': reduceMotion
    }"
    :style="{
      height: reduceMotion ? '7.5rem' : glowHeight,
      opacity: glowOpacity
    }"
    aria-hidden="true"
  />
</template>

<style scoped>
.project-next-viewport-glow {
  pointer-events: none;
  position: fixed;
  inset-inline: 0;
  bottom: 0;
  z-index: 25;
  background:
    radial-gradient(
      ellipse 130% 90% at 50% 100%,
      color-mix(in oklch, var(--ui-primary) 42%, transparent),
      transparent 68%
    ),
    linear-gradient(
      to top,
      color-mix(in oklch, var(--ui-primary) 28%, transparent),
      transparent 85%
    );
  transition:
    height 0.16s ease-out,
    opacity 0.16s ease-out;
}

.project-next-viewport-glow--completing {
  transition:
    height 0.24s ease-in,
    opacity 0.24s ease-in;
}

.project-next-viewport-glow--reduced {
  transition: none;
}
</style>
