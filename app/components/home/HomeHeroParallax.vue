<script setup lang="ts">
import {
  homeHeroParallaxCardSizes,
  projectScreenshotDensities
} from '~/utils/nuxtImageSizes'
import {
  homeHeroParallaxRows,
  type HomeHeroParallaxItem
} from '~/utils/homeHeroParallax'

const localePath = useLocalePath()

const sectionRef = useTemplateRef<HTMLElement>('sectionRef')
const scrollProgress = ref(0)
const prefersReducedMotion = ref(true)
const isCompact = ref(false)

let rafId = 0

function updateScrollProgress() {
  const el = sectionRef.value
  if (!el || prefersReducedMotion.value) {
    scrollProgress.value = 0
    return
  }
  const rect = el.getBoundingClientRect()
  const viewport = window.innerHeight
  const total = rect.height + viewport * 0.35
  const travelled = viewport * 0.15 - rect.top
  scrollProgress.value = Math.min(1, Math.max(0, travelled / total))
}

function onScroll() {
  if (rafId) {
    return
  }
  rafId = requestAnimationFrame(() => {
    rafId = 0
    updateScrollProgress()
  })
}

const rows = computed(() => homeHeroParallaxRows(isCompact.value))

const lcpSrc = computed(() => rows.value[0]?.[0]?.src)

useHead(() => {
  const href = lcpSrc.value
  if (!href) {
    return {}
  }
  return {
    link: [
      {
        rel: 'preload',
        as: 'image',
        href,
        fetchpriority: 'high'
      }
    ]
  }
})

function rowTranslate(rowIndex: number) {
  if (prefersReducedMotion.value) {
    return 'translate3d(0,0,0)'
  }
  const base = (scrollProgress.value - 0.5) * (isCompact.value ? 120 : 220)
  const direction = rowIndex % 2 === 0 ? 1 : -1
  const offset = base * direction
  return `translate3d(${offset}px, 0, 0)`
}

function rowTilt(rowIndex: number) {
  if (prefersReducedMotion.value || isCompact.value) {
    return 'rotate(-6deg)'
  }
  const tilt = -8 + rowIndex * 2 + scrollProgress.value * 4
  return `rotate(${tilt}deg)`
}

function cardTo(item: HomeHeroParallaxItem) {
  return localePath(item.route)
}

function imageLoading(rowIndex: number, cardIndex: number): 'eager' | 'lazy' {
  return rowIndex === 0 && cardIndex === 0 ? 'eager' : 'lazy'
}

let motionMq: MediaQueryList | undefined
let compactMq: MediaQueryList | undefined

function onMotionChange(event: MediaQueryListEvent) {
  prefersReducedMotion.value = event.matches
  updateScrollProgress()
}

function onCompactChange(event: MediaQueryListEvent) {
  isCompact.value = event.matches
}

onMounted(() => {
  if (!import.meta.client) {
    return
  }
  motionMq = window.matchMedia('(prefers-reduced-motion: reduce)')
  compactMq = window.matchMedia('(max-width: 640px)')
  prefersReducedMotion.value = motionMq.matches
  isCompact.value = compactMq.matches
  motionMq.addEventListener('change', onMotionChange)
  compactMq.addEventListener('change', onCompactChange)
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('resize', onScroll, { passive: true })
  updateScrollProgress()
})

onBeforeUnmount(() => {
  if (!import.meta.client) {
    return
  }
  motionMq?.removeEventListener('change', onMotionChange)
  compactMq?.removeEventListener('change', onCompactChange)
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('resize', onScroll)
  if (rafId) {
    cancelAnimationFrame(rafId)
  }
})
</script>

<template>
  <div
    ref="sectionRef"
    class="home-hero-parallax-mask pointer-events-none absolute inset-x-0 bottom-0 top-[min(42%,16rem)] overflow-hidden sm:top-36"
    aria-hidden="true"
  >
    <div
      class="flex h-full flex-col justify-center gap-6 sm:gap-10"
      :class="
        prefersReducedMotion
          ? '[transform:rotateX(0deg)] opacity-60'
          : 'opacity-50 sm:opacity-55 [perspective:1200px] [transform-style:preserve-3d]'
      "
      :style="
        prefersReducedMotion
          ? undefined
          : {
            transform: `rotateX(${8 - scrollProgress * 8}deg)`,
            opacity: `${0.35 + scrollProgress * 0.35}`
          }
      "
    >
      <div
        v-for="(row, rowIndex) in rows"
        :key="rowIndex"
        class="flex w-max gap-4 px-4 will-change-transform sm:gap-6 sm:px-8"
        :class="rowIndex % 2 === 0 ? 'flex-row' : 'flex-row-reverse'"
        :style="{
          transform: `${rowTilt(rowIndex)} ${rowTranslate(rowIndex)}`
        }"
      >
        <NuxtLink
          v-for="(item, cardIndex) in row"
          :key="`${item.route}-${item.src}-${cardIndex}`"
          :to="cardTo(item)"
          class="pointer-events-auto group relative block w-[9.5rem] shrink-0 overflow-hidden rounded-xl border border-default/70 bg-elevated/90 shadow-lg ring-1 ring-white/10 transition duration-200 hover:border-primary/40 hover:ring-primary/30 dark:ring-white/15 sm:w-[13.5rem] md:w-[15rem]"
          tabindex="-1"
        >
          <div
            class="relative aspect-[16/10] bg-default/40 ring-1 ring-inset ring-white/10"
          >
            <NuxtImg
              :src="item.src"
              :width="item.width"
              :height="item.height"
              :alt="item.alt"
              format="webp"
              :densities="projectScreenshotDensities"
              :sizes="homeHeroParallaxCardSizes"
              :loading="imageLoading(rowIndex, cardIndex)"
              :fetchpriority="rowIndex === 0 && cardIndex === 0 ? 'high' : 'auto'"
              class="size-full object-cover object-top transition duration-300 group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
              :class="item.boost ? 'brightness-[1.14] contrast-[1.05] saturate-[1.05]' : 'brightness-[1.03]'"
            />
          </div>
          <span
            class="absolute inset-0 flex items-end justify-center bg-gradient-to-t from-black/70 via-black/20 to-transparent p-3 text-sm font-medium text-white opacity-0 transition group-hover:opacity-100 group-focus-visible:opacity-100"
          >
            {{ item.title }}
          </span>
        </NuxtLink>
      </div>
    </div>
  </div>
</template>

<style scoped>
.home-hero-parallax-mask {
  -webkit-mask-image:
    linear-gradient(to bottom, transparent 0%, #000 10%, #000 90%, transparent 100%),
    linear-gradient(to right, transparent 0%, #000 14%, #000 86%, transparent 100%);
  mask-image:
    linear-gradient(to bottom, transparent 0%, #000 10%, #000 90%, transparent 100%),
    linear-gradient(to right, transparent 0%, #000 14%, #000 86%, transparent 100%);
  -webkit-mask-composite: source-in;
  mask-composite: intersect;
  -webkit-mask-size: 100% 100%;
  mask-size: 100% 100%;
  -webkit-mask-repeat: no-repeat;
  mask-repeat: no-repeat;
}

@media (prefers-reduced-motion: reduce) {
  .home-hero-parallax-mask :deep(img) {
    transition: none !important;
  }
}

@media (max-width: 640px) {
  .home-hero-parallax-mask {
    -webkit-mask-image:
      linear-gradient(to bottom, transparent 0%, #000 8%, #000 92%, transparent 100%),
      linear-gradient(to right, transparent 0%, #000 8%, #000 92%, transparent 100%);
    mask-image:
      linear-gradient(to bottom, transparent 0%, #000 8%, #000 92%, transparent 100%),
      linear-gradient(to right, transparent 0%, #000 8%, #000 92%, transparent 100%);
  }
}
</style>
