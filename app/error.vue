<script setup lang="ts">
import type { NuxtError } from '#app'

const props = defineProps<{
  error: NuxtError
}>()

const { t } = useI18n({ useScope: 'local' })
const localePath = useLocalePath()

const isNotFound = computed(() => props.error.statusCode === 404)

const seoTitle = computed(() =>
  isNotFound.value ? t('notFoundTitle') : t('errorTitle')
)
const seoDescription = computed(() =>
  isNotFound.value ? t('notFoundDescription') : t('errorDescription')
)

useSocialSeo({
  title: () => seoTitle.value,
  description: () => seoDescription.value,
  ogImageAlt: () => t('ogImageAlt')
})

const backHomeLink = computed(() => [
  {
    label: t('backHome'),
    color: 'neutral' as const,
    to: localePath('/')
  }
])
</script>

<template>
  <UApp>
    <UMain>
      <UContainer class="py-24">
        <UPageHero
          :title="isNotFound ? t('notFoundTitle') : t('errorTitle')"
          :description="isNotFound ? t('notFoundDescription') : t('errorDescription')"
          :links="backHomeLink"
        />
      </UContainer>
    </UMain>
  </UApp>
</template>

<i18n lang="json">
{
  "us": {
    "notFoundTitle": "Page not found",
    "notFoundDescription": "The page you are looking for does not exist or was moved.",
    "errorTitle": "Something went wrong",
    "errorDescription": "An unexpected error occurred. Please try again or return to the home page.",
    "backHome": "Back to home",
    "ogImageAlt": "Darlan Prado, web developer"
  },
  "br": {
    "notFoundTitle": "Página não encontrada",
    "notFoundDescription": "A página que você procura não existe ou foi movida.",
    "errorTitle": "Algo deu errado",
    "errorDescription": "Ocorreu um erro inesperado. Tente novamente ou volte para a página inicial.",
    "backHome": "Voltar para o início",
    "ogImageAlt": "Darlan Prado, desenvolvedor web"
  }
}
</i18n>
