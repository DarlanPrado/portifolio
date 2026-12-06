<script setup lang="ts">
const { t } = useI18n({
  useScope: 'local'
})
</script>

<template>
  <UPageSection>
    <div class="grid grid-cols-1 gap-8 md:grid-cols-3">
      <div class="flex flex-col items-center justify-center text-center">
        <h3 class="text-primary-700 dark:text-primary-300 text-3xl font-semibold md:text-4xl">
          {{ t('stat_focus_value') }}
        </h3>
        <span class="mt-2 text-lg text-muted">
          {{ t('stat_focus_label') }}
        </span>
      </div>

      <div class="flex flex-col items-center justify-center text-center">
        <h3 class="text-primary-700 dark:text-primary-300 text-3xl font-semibold md:text-4xl">
          {{ t('stat_modules_value') }}
        </h3>
        <span class="mt-2 text-lg text-muted">
          {{ t('stat_modules_label') }}
        </span>
      </div>

      <div class="flex items-center justify-center">
        <div class="flex items-center">
          <p class="text-primary-700 dark:text-primary-300 text-8xl">
            +
          </p>
        </div>
        <div>
          <h2 class="text-primary-700 dark:text-primary-300 text-6xl text-center">
            4 {{ t('years') }}
          </h2>
          <div class="flex justify-center">
            <span class="text-center text-xl text-muted">
              {{ t('experience') }}
            </span>
          </div>
        </div>
      </div>
    </div>
  </UPageSection>
</template>

<i18n lang="json">
{
  "us": {
    "stat_focus_value": "Vue 3 and Nuxt",
    "stat_focus_label": "Focus",
    "stat_modules_value": "2 official Nuxt modules",
    "stat_modules_label": "nuxt-yup and nuxt-zod",
    "years": "years",
    "experience": "experience"
  },
  "br": {
    "stat_focus_value": "Vue 3 e Nuxt",
    "stat_focus_label": "Foco",
    "stat_modules_value": "2 módulos oficiais do Nuxt",
    "stat_modules_label": "nuxt-yup e nuxt-zod",
    "years": "anos",
    "experience": "experiência"
  }
}
</i18n>
