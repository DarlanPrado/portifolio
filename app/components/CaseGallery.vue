<script setup lang="ts">
import {
  caseGalleryModalImageSizes,
  caseGalleryThumbnailSizes,
  projectScreenshotDensities
} from '~/utils/nuxtImageSizes'

export interface CaseGalleryImage {
  src: string
  width: number
  height: number
  alt: string
}

const props = defineProps<{
  images: CaseGalleryImage[]
}>()

const { t } = useI18n({
  useScope: 'local'
})

const isOpen = ref(false)
const activeIndex = ref(0)

const activeImage = computed(() => props.images[activeIndex.value])

const hasMultiple = computed(() => props.images.length > 1)

function openAt(index: number) {
  activeIndex.value = index
  isOpen.value = true
}

function goPrev() {
  if (!props.images.length) {
    return
  }
  activeIndex.value
    = (activeIndex.value - 1 + props.images.length) % props.images.length
}

function goNext() {
  if (!props.images.length) {
    return
  }
  activeIndex.value = (activeIndex.value + 1) % props.images.length
}

function onKeydown(event: KeyboardEvent) {
  if (!isOpen.value || !hasMultiple.value) {
    return
  }
  if (event.key === 'ArrowLeft') {
    event.preventDefault()
    goPrev()
  }
  if (event.key === 'ArrowRight') {
    event.preventDefault()
    goNext()
  }
}

watch(isOpen, (open) => {
  if (!import.meta.client) {
    return
  }
  if (open) {
    window.addEventListener('keydown', onKeydown)
  } else {
    window.removeEventListener('keydown', onKeydown)
  }
})

onBeforeUnmount(() => {
  if (import.meta.client) {
    window.removeEventListener('keydown', onKeydown)
  }
})
</script>

<template>
  <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
    <button
      v-for="(image, index) in images"
      :key="image.src"
      type="button"
      class="group relative aspect-video cursor-zoom-in overflow-hidden rounded-2xl border border-default bg-elevated/30 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
      :aria-label="image.alt"
      @click="openAt(index)"
    >
      <NuxtImg
        :src="image.src"
        :width="image.width"
        :height="image.height"
        format="webp"
        :densities="projectScreenshotDensities"
        :sizes="caseGalleryThumbnailSizes"
        alt=""
        loading="lazy"
        class="size-full object-cover transition duration-200 group-hover:scale-[1.02]"
      />
    </button>
  </div>

  <UModal
    v-model:open="isOpen"
    :title="activeImage?.alt"
    :ui="{ content: 'sm:max-w-5xl w-[calc(100vw-2rem)]' }"
  >
    <template #body>
      <div
        v-if="activeImage"
        class="flex flex-col gap-4"
      >
        <div class="relative flex min-h-48 items-center justify-center">
          <UButton
            v-if="hasMultiple"
            color="neutral"
            variant="ghost"
            icon="i-lucide-chevron-left"
            class="absolute start-0 top-1/2 z-10 -translate-y-1/2"
            :aria-label="t('gallery_prev')"
            @click="goPrev"
          />
          <NuxtImg
            :key="activeImage.src"
            class="max-h-[min(70vh,900px)] w-full object-contain"
            :src="activeImage.src"
            :width="activeImage.width"
            :height="activeImage.height"
            format="webp"
            :densities="projectScreenshotDensities"
            :sizes="caseGalleryModalImageSizes"
            :alt="activeImage.alt"
            loading="eager"
          />
          <UButton
            v-if="hasMultiple"
            color="neutral"
            variant="ghost"
            icon="i-lucide-chevron-right"
            class="absolute end-0 top-1/2 z-10 -translate-y-1/2"
            :aria-label="t('gallery_next')"
            @click="goNext"
          />
        </div>
        <p class="text-center text-sm text-muted">
          {{ activeImage.alt }}
        </p>
      </div>
    </template>
  </UModal>
</template>

<i18n lang="json">
{
  "us": {
    "gallery_prev": "Previous image",
    "gallery_next": "Next image"
  },
  "br": {
    "gallery_prev": "Imagem anterior",
    "gallery_next": "Próxima imagem"
  }
}
</i18n>
