<script setup>
const { t, locale } = useI18n({ useScope: 'local' })

const appConfig = useAppConfig()

const isPtBr = computed(() => locale.value === 'br')

const localePath = useLocalePath()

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
    <UHeader>
      <template #left>
        <div class="flex gap-6">
          <NuxtLink :to="localePath('/')">
            Darlan Prado
          </NuxtLink>
          <NuxtLink :to="localePath('projetos')">
            {{ t('projects') }}
          </NuxtLink>
          <NuxtLink :to="localePath('bibliotecas')">
            {{ t('libraries') }}
          </NuxtLink>
        </div>
      </template>

      <template #right>
        <UColorModeButton />

        <UButton
          v-if="appConfig.cv?.enabled"
          :to="localePath('/cv/darlan-prado-cv.pdf')"
          target="_blank"
          :label="t('downloadCv')"
          icon="i-lucide-file-down"
          color="neutral"
          variant="ghost"
        />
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
        <LangSwitcher />
      </template>
    </UHeader>

    <UMain>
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
    "projects": "Projects",
    "libraries": "Libraries",
    "downloadCv": "Download CV",
    "createdBy": "Made by",
    "seoTitle": "Darlan Prado — Vue 3 and Nuxt frontend developer",
    "seoDescription": "Frontend developer focused on Vue 3, Nuxt, and TypeScript. Author of the official nuxt-yup and nuxt-zod modules, with Node, Nitro, Go, Laravel, and AWS as a plus.",
    "ogImageAlt": "Darlan Prado, web developer"
  },
  "br": {
    "projects": "Projetos",
    "libraries": "Bibliotecas",
    "downloadCv": "Baixar CV",
    "createdBy": "Criado por",
    "seoTitle": "Darlan Prado — Desenvolvedor frontend Vue 3 e Nuxt",
    "seoDescription": "Frontend pleno em Vue 3, Nuxt e TypeScript. Autor dos módulos oficiais nuxt-yup e nuxt-zod, com Node, Nitro, Go, Laravel e AWS como diferencial.",
    "ogImageAlt": "Darlan Prado, desenvolvedor web"
  }
}
</i18n>
