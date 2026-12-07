<script setup lang="ts">
import type { ProjectCaseSlug } from '~/utils/projectCases'

const props = defineProps<{
  slug?: ProjectCaseSlug
}>()

const { t } = useI18n({
  useScope: 'local'
})

const router = useRouter()

const { nextCase, nextCaseTo } = useProjectCaseNavigation(props.slug)

const enabled = computed(() => Boolean(nextCase.value && nextCaseTo.value))

const completing = ref(false)

const { progress, atBottom, reduceMotion, resetProgress } = usePullToAdvanceProject({
  enabled,
  onAdvance: () => {
    void navigateNext()
  }
})

const glowVisible = computed(() => enabled.value && (atBottom.value || completing.value))

async function navigateNext() {
  if (!nextCaseTo.value || completing.value) {
    return
  }

  completing.value = true
  const destination = nextCaseTo.value

  const go = async () => {
    await router.push(destination)
    completing.value = false
    resetProgress()
  }

  const expandMs = reduceMotion.value ? 0 : 180

  if (expandMs > 0) {
    await new Promise<void>((resolve) => {
      setTimeout(resolve, expandMs)
    })
  }

  if (
    !reduceMotion.value
    && typeof document !== 'undefined'
    && 'startViewTransition' in document
  ) {
    document.startViewTransition(() => go())
  } else {
    await go()
  }
}

const ringRadius = 20
const ringCircumference = 2 * Math.PI * ringRadius

const ringOffset = computed(() => {
  return ringCircumference * (1 - progress.value)
})
</script>

<template>
  <ClientOnly>
    <Teleport to="body">
      <ProjectsProjectNextCaseViewportGlow
        :visible="glowVisible"
        :progress="progress"
        :completing="completing"
        :reduce-motion="reduceMotion"
      />
    </Teleport>
  </ClientOnly>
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
          class="relative flex size-12 shrink-0 items-center justify-center text-primary"
          aria-hidden="true"
        >
          <svg
            v-if="!reduceMotion"
            class="absolute inset-0 size-12 -rotate-90"
            viewBox="0 0 48 48"
          >
            <circle
              class="text-default/15"
              cx="24"
              cy="24"
              :r="ringRadius"
              fill="none"
              stroke="currentColor"
              stroke-width="3"
            />
            <circle
              class="text-primary transition-[stroke-dashoffset] duration-150"
              cx="24"
              cy="24"
              :r="ringRadius"
              fill="none"
              stroke="currentColor"
              stroke-width="3"
              stroke-linecap="round"
              :stroke-dasharray="ringCircumference"
              :stroke-dashoffset="ringOffset"
            />
          </svg>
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
