<script setup lang="ts">
import type { NavigationMenuItem } from '@nuxt/ui'

const { t } = useI18n({ useScope: 'local' })
const localePath = useLocalePath()
const route = useRoute()
const appConfig = useAppConfig()

const isMobileMenuOpen = ref(false)

watch(() => route.path, () => {
  isMobileMenuOpen.value = false
})

const navItems = computed<NavigationMenuItem[]>(() => [
  {
    label: t('home'),
    to: localePath('/'),
    exact: true
  },
  {
    label: t('projects'),
    to: localePath('projetos')
  },
  {
    label: t('libraries'),
    to: localePath('bibliotecas')
  }
])

const pillNavUi = {
  link: 'px-2.5 py-1.5 text-sm font-medium rounded-full transition-colors',
  linkLeadingIcon: 'hidden'
} as const

const desktopNavUi = {
  ...pillNavUi,
  root: 'min-w-0',
  list: 'gap-0.5'
} as const
</script>

<template>
  <header
    class="pointer-events-none fixed inset-x-0 top-3 z-50 flex justify-center px-3 sm:top-4 sm:px-4"
  >
    <nav
      class="pointer-events-auto flex w-full max-w-3xl items-center gap-1 rounded-full border border-default/60 bg-elevated/75 px-2 py-1.5 shadow-lg shadow-neutral-950/5 backdrop-blur-md sm:gap-2 sm:px-3"
      :aria-label="t('primaryNav')"
    >
      <NuxtLink
        :to="localePath('/')"
        class="focus-visible:outline-primary shrink-0 rounded-full px-2 py-1 text-sm font-semibold tracking-tight text-default transition-colors hover:text-highlighted focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
      >
        <span class="hidden sm:inline">Darlan Prado</span>
        <span class="sm:hidden">
          <span class="sr-only">Darlan Prado</span>
          <span
            aria-hidden="true"
            class="font-bold"
          >DP</span>
        </span>
      </NuxtLink>

      <div class="hidden min-w-0 flex-1 justify-center md:flex">
        <UNavigationMenu
          :items="navItems"
          variant="link"
          color="primary"
          highlight
          highlight-color="primary"
          class="max-w-full"
          :ui="desktopNavUi"
        />
      </div>

      <div class="ml-auto flex items-center gap-0.5">
        <div class="hidden items-center gap-0.5 md:flex">
          <UColorModeButton />

          <UButton
            v-if="appConfig.cv?.enabled"
            :to="localePath('/cv/darlan-prado-cv.pdf')"
            target="_blank"
            :label="t('downloadCv')"
            icon="i-lucide-file-down"
            color="neutral"
            variant="ghost"
            size="sm"
          />

          <UButton
            to="https://linkedin.com/in/darlan-prado"
            target="_blank"
            icon="i-simple-icons-linkedin"
            aria-label="LinkedIn"
            color="neutral"
            variant="ghost"
            size="sm"
          />

          <UButton
            to="https://github.com/DarlanPrado"
            target="_blank"
            icon="i-simple-icons-github"
            aria-label="GitHub"
            color="neutral"
            variant="ghost"
            size="sm"
          />

          <LangSwitcher compact />
        </div>

        <LangSwitcher
          compact
          class="md:hidden"
        />

        <UButton
          icon="i-lucide-menu"
          variant="ghost"
          color="neutral"
          size="sm"
          class="md:hidden"
          :aria-label="t('openMenu')"
          :aria-expanded="isMobileMenuOpen"
          @click="isMobileMenuOpen = true"
        />
      </div>
    </nav>
  </header>

  <ClientOnly>
    <USlideover
      v-model:open="isMobileMenuOpen"
      :title="t('menu')"
      side="right"
      class="md:hidden"
    >
      <template #body>
        <UNavigationMenu
          :items="navItems"
          orientation="vertical"
          variant="link"
          color="primary"
          highlight
          highlight-color="primary"
          class="-mx-2.5"
          :ui="pillNavUi"
        />

        <USeparator class="my-4" />

        <div class="flex flex-wrap items-center gap-1">
          <UColorModeButton />

          <UButton
            v-if="appConfig.cv?.enabled"
            :to="localePath('/cv/darlan-prado-cv.pdf')"
            target="_blank"
            :label="t('downloadCv')"
            icon="i-lucide-file-down"
            color="neutral"
            variant="ghost"
            size="sm"
          />

          <UButton
            to="https://linkedin.com/in/darlan-prado"
            target="_blank"
            icon="i-simple-icons-linkedin"
            aria-label="LinkedIn"
            color="neutral"
            variant="ghost"
            size="sm"
          />

          <UButton
            to="https://github.com/DarlanPrado"
            target="_blank"
            icon="i-simple-icons-github"
            aria-label="GitHub"
            color="neutral"
            variant="ghost"
            size="sm"
          />

          <LangSwitcher compact />
        </div>
      </template>
    </USlideover>
  </ClientOnly>
</template>

<i18n lang="json">
{
  "us": {
    "home": "Home",
    "projects": "Projects",
    "libraries": "Libraries",
    "downloadCv": "Download CV",
    "primaryNav": "Main navigation",
    "openMenu": "Open menu",
    "menu": "Menu"
  },
  "br": {
    "home": "Início",
    "projects": "Projetos",
    "libraries": "Bibliotecas",
    "downloadCv": "Baixar CV",
    "primaryNav": "Navegação principal",
    "openMenu": "Abrir menu",
    "menu": "Menu"
  }
}
</i18n>
