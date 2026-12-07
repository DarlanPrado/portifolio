<script setup lang="ts">
import {
  projectDetailHeroImageSizes,
  projectScreenshotDensities
} from '~/utils/nuxtImageSizes'

const { coverImage, openAt } = useCaseGallery()
</script>

<template>
  <div
    v-if="coverImage"
    class="mb-8"
  >
    <button
      type="button"
      class="group block w-full cursor-zoom-in overflow-hidden rounded-2xl border border-default bg-elevated/30 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
      :aria-label="coverImage.alt"
      @click="openAt(0)"
    >
      <NuxtImg
        :src="coverImage.src"
        :width="coverImage.width"
        :height="coverImage.height"
        format="webp"
        :densities="projectScreenshotDensities"
        :sizes="projectDetailHeroImageSizes"
        :alt="coverImage.alt"
        loading="eager"
        fetchpriority="high"
        class="w-full h-auto transition duration-200 group-hover:scale-[1.01]"
      />
    </button>
  </div>
</template>
