<script setup>
const { t } = useI18n({ useScope: 'local' })
const { locale } = useI18n()

const isPtBr = computed(() => locale.value === 'br')

const i18nHead = useLocaleHead({
  seo: true,
  dir: true,
  lang: true
})

useHead({
  meta: [{ name: 'viewport', content: 'width=device-width, initial-scale=1' }],
  link: [
    { rel: 'icon', href: '/favicon.ico' },
    { rel: 'apple-touch-icon', href: '/apple-touch-icon.png', sizes: '180x180' }
  ]
})

useHead(() => ({
  htmlAttrs: i18nHead.value.htmlAttrs,
  link: i18nHead.value.link,
  meta: i18nHead.value.meta
}))

useSocialSeo({
  title: () => t('seoTitle'),
  description: () => t('seoDescription'),
  ogImageAlt: () => t('ogImageAlt')
})
</script>

<template>
  <UApp>
    <AppSiteHeader />

    <UMain class="pt-14 sm:pt-16">
      <NuxtPage />
    </UMain>

    <USeparator icon="i-material-symbols-brightness-empty-rounded" />

    <UFooter>
      <template #left>
        <p class="text-sm text-muted">
          {{ t('createdBy') }} Darlan Prado • © {{ new Date().getFullYear() }}
        </p>
      </template>

      <template #right>
        <UButton
          to="https://linkedin.com/in/darlan-prado"
          target="_blank"
          icon="i-simple-icons-linkedin"
          aria-label="LinkedIn"
          color="neutral"
          variant="ghost"
        />
        <UButton
          to="https://github.com/DarlanPrado"
          target="_blank"
          icon="i-simple-icons-github"
          aria-label="GitHub"
          color="neutral"
          variant="ghost"
        />
        <!-- VLibras: somente pt-BR; lifecycle no plugin `vlibras.client.ts` (sem script em /us) -->
        <ClientOnly>
          <VLibras
            v-show="isPtBr"
            :aria-hidden="!isPtBr"
          />
        </ClientOnly>
      </template>
    </UFooter>
  </UApp>
</template>

<i18n lang="json">
{
  "us": {
    "createdBy": "Made by",
    "seoTitle": "Darlan Prado — Fullstack developer",
    "seoDescription": "Frontend developer focused on Vue 3, Nuxt, and TypeScript. Author of the official nuxt-yup and nuxt-zod modules, with Node, Nitro, Go, Laravel, and AWS as a plus.",
    "ogImageAlt": "Darlan Prado, web developer"
  },
  "br": {
    "createdBy": "Criado por",
    "seoTitle": "Darlan Prado — Desenvolvedor Fullstack",
    "seoDescription": "Frontend pleno em Vue 3, Nuxt e TypeScript. Autor dos módulos oficiais nuxt-yup e nuxt-zod, com Node, Nitro, Go, Laravel e AWS como diferencial.",
    "ogImageAlt": "Darlan Prado, desenvolvedor web"
  }
}
</i18n>
