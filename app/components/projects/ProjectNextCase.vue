<script setup lang="ts">
import type { ProjectCaseSlug } from '~/utils/projectCases'

const props = defineProps<{
  slug?: ProjectCaseSlug
}>()

const { t } = useI18n({
  useScope: 'local'
})

const { nextCase, nextCaseTo } = useProjectCaseNavigation(props.slug)
</script>

<template>
  <section
    v-if="nextCase && nextCaseTo"
    class="mx-4 mt-10"
    :aria-label="t('section_aria')"
  >
    <p class="mb-3 text-sm font-medium text-muted">
      {{ t('label') }}
    </p>
    <NuxtLink
      :to="nextCaseTo"
      class="group relative block rounded-2xl border border-default bg-elevated/50 p-6 outline-none transition-colors hover:bg-elevated focus-visible:ring-2 focus-visible:ring-primary"
    >
      <div class="flex items-center justify-between gap-4">
        <span class="text-xl font-semibold text-default sm:text-2xl">
          {{ nextCase.title }}
        </span>
        <span
          class="flex size-12 shrink-0 items-center justify-center text-primary"
          aria-hidden="true"
        >
          <UIcon
            name="i-lucide-arrow-right"
            class="size-6 transition-transform group-hover:translate-x-0.5"
          />
        </span>
      </div>
    </NuxtLink>
  </section>
</template>

<i18n lang="json">
{
  "us": {
    "label": "Next project",
    "section_aria": "Next project"
  },
  "br": {
    "label": "Próximo projeto",
    "section_aria": "Próximo projeto"
  }
}
</i18n>
