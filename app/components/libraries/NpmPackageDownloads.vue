<script setup lang="ts">
const props = defineProps<{
  packageName: 'nuxt-yup' | 'nuxt-zod'
}>()

const { t, locale } = useI18n({
  useScope: 'local'
})

const { data, error } = await useFetch<{ total: number }>(
  () => `/api/npm-downloads/${props.packageName}`,
  {
    key: `npm-downloads-${props.packageName}`
  }
)

const intlLocale = computed(() => (locale.value === 'br' ? 'pt-BR' : 'en-US'))

const npmPackageUrl = computed(
  () => `https://www.npmjs.com/package/${props.packageName}`
)

const compactCount = computed(() => {
  const total = data.value?.total
  if (!total || total <= 0) {
    return ''
  }

  return new Intl.NumberFormat(intlLocale.value, {
    notation: 'compact',
    minimumFractionDigits: 1,
    maximumFractionDigits: 1
  }).format(total)
})

const showDownloads = computed(() => {
  return !error.value && Boolean(compactCount.value)
})
</script>

<template>
  <a
    v-if="showDownloads"
    :href="npmPackageUrl"
    target="_blank"
    rel="noopener noreferrer"
    :aria-label="t('npm_downloads_aria', { count: compactCount, package: packageName })"
    class="mt-2 inline-flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-default"
  >
    <UIcon
      name="i-lucide-download"
      class="size-4 shrink-0"
      aria-hidden="true"
    />
    <span>{{ t('npm_downloads', { count: compactCount }) }}</span>
  </a>
</template>

<i18n lang="json">
{
  "us": {
    "npm_downloads": "{count} npm downloads",
    "npm_downloads_aria": "{count} npm downloads for {package} (opens in a new tab)"
  },
  "br": {
    "npm_downloads": "{count} downloads no npm",
    "npm_downloads_aria": "{count} downloads no npm de {package} (abre em nova aba)"
  }
}
</i18n>
