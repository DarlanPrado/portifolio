<script setup>
const { t, locale } = useI18n({ useScope: 'local' })

const isPtBr = computed(() => locale.value === 'br')

useHead(() => ({
  meta: [
    { name: 'viewport', content: 'width=device-width, initial-scale=1' }
  ],
  link: [
    { rel: 'icon', href: '/favicon.ico' },
    { rel: 'apple-touch-icon', href: '/apple-touch-icon.png', sizes: '180x180' }
  ],
  htmlAttrs: {
    lang: locale.value === 'br' ? 'pt-BR' : 'en-US'
  }
}))

useSeoMeta({
  title: () => t('seoTitle'),
  description: () => t('seoDescription')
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
        <!-- VLibras: plugin instancia Widget uma vez — v-if quebrava ao remontar; v-show só oculta o markup [vw] -->
        <VLibras
          v-show="isPtBr"
          :aria-hidden="!isPtBr"
        />
      </template>
    </UFooter>
  </UApp>
</template>

<i18n lang="json">
{
  "us": {
    "createdBy": "Made by",
    "seoTitle": "Darlan Prado — Vue 3 and Nuxt frontend developer",
    "seoDescription": "Frontend developer focused on Vue 3, Nuxt, and TypeScript. Author of the official nuxt-yup and nuxt-zod modules, with Node, Nitro, Go, Laravel, and AWS as a plus."
  },
  "br": {
    "createdBy": "Criado por",
    "seoTitle": "Darlan Prado — Desenvolvedor frontend Vue 3 e Nuxt",
    "seoDescription": "Frontend pleno em Vue 3, Nuxt e TypeScript. Autor dos módulos oficiais nuxt-yup e nuxt-zod, com Node, Nitro, Go, Laravel e AWS como diferencial."
  }
}
</i18n>
