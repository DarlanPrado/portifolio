<script setup lang="ts">
const { t } = useI18n({
  useScope: 'local'
})

const localePath = useLocalePath()

const CONTACT_EMAIL = 'mailto:darlanprado.contact@gmail.com'
const LINKEDIN_URL = 'https://linkedin.com/in/darlan-prado'
const GITHUB_URL = 'https://github.com/DarlanPrado'

const scrollHintVisible = ref(true)
const prefersReducedMotion = ref(true)

function scrollToNextSection() {
  if (!import.meta.client) {
    return
  }
  const target = document.getElementById('stacks')
  target?.scrollIntoView({
    behavior: prefersReducedMotion.value ? 'auto' : 'smooth',
    block: 'start'
  })
}

function onScroll() {
  if (!import.meta.client) {
    return
  }
  scrollHintVisible.value = window.scrollY < 40
}

let motionMq: MediaQueryList | undefined

onMounted(() => {
  if (!import.meta.client) {
    return
  }
  motionMq = window.matchMedia('(prefers-reduced-motion: reduce)')
  prefersReducedMotion.value = motionMq.matches
  motionMq.addEventListener('change', onMotionChange)
  window.addEventListener('scroll', onScroll, { passive: true })
  onScroll()
})

function onMotionChange(event: MediaQueryListEvent) {
  prefersReducedMotion.value = event.matches
}

onBeforeUnmount(() => {
  if (!import.meta.client) {
    return
  }
  motionMq?.removeEventListener('change', onMotionChange)
  window.removeEventListener('scroll', onScroll)
})
</script>

<template>
  <section
    class="relative -mx-4 flex min-h-[calc(100dvh-3.75rem)] flex-col overflow-x-hidden px-4 pb-10 sm:-mx-6 sm:min-h-[calc(100dvh-4rem)] sm:px-6 lg:pb-16"
  >
    <HomeHeroParallax />
    <div
      class="relative z-10 mx-auto w-full max-w-3xl pt-14 text-center sm:pt-20 md:pt-24 lg:pt-32"
    >
      <h1
        class="text-4xl font-bold tracking-tight text-default text-balance sm:text-5xl md:text-6xl"
      >
        Darlan Prado
      </h1>
      <p class="mt-3 text-lg text-muted sm:text-xl">
        {{ t('title_page') }}
      </p>
      <p class="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-muted text-pretty sm:text-lg">
        {{ t('hero_intro') }}
      </p>
      <div class="mt-8 flex flex-wrap items-center justify-center gap-3">
        <UButton
          class="basis-full sm:basis-auto"
          :to="localePath('projetos')"
          :label="t('hero_cta_projects')"
          color="neutral"
          size="lg"
          trailing-icon="i-lucide-arrow-right"
        />
        <UButton
          :to="CONTACT_EMAIL"
          :label="t('hero_cta_email')"
          :aria-label="t('hero_aria_email')"
          color="neutral"
          variant="outline"
          size="lg"
          icon="i-lucide-mail"
        />
        <UButton
          :to="LINKEDIN_URL"
          :label="t('hero_cta_linkedin')"
          :aria-label="t('hero_aria_linkedin')"
          target="_blank"
          rel="noopener noreferrer"
          color="neutral"
          variant="outline"
          size="lg"
          icon="i-simple-icons-linkedin"
        />
        <UButton
          :to="GITHUB_URL"
          :label="t('hero_cta_github')"
          :aria-label="t('hero_aria_github')"
          target="_blank"
          rel="noopener noreferrer"
          color="neutral"
          variant="outline"
          size="lg"
          icon="i-simple-icons-github"
        />
      </div>
    </div>
    <div
      class="pointer-events-none relative z-10 mx-auto mt-14 w-full max-w-6xl flex-1 sm:mt-16 md:mt-20 lg:mt-24 min-h-[8rem] sm:min-h-[10rem] md:min-h-[12rem]"
      aria-hidden="true"
    />
    <button
      type="button"
      class="absolute bottom-5 left-1/2 z-20 -translate-x-1/2 rounded-full border border-default/50 bg-default/5 p-2.5 text-muted backdrop-blur-sm transition-opacity duration-300 hover:border-primary/30 hover:text-default focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary sm:bottom-6"
      :class="scrollHintVisible ? 'opacity-100' : 'pointer-events-none opacity-0'"
      :aria-label="t('hero_scroll_hint')"
      @click="scrollToNextSection"
    >
      <UIcon
        name="i-lucide-chevron-down"
        class="size-5 sm:size-6"
        :class="prefersReducedMotion ? '' : 'home-hero-scroll-bounce'"
      />
    </button>
  </section>
</template>

<style scoped>
.home-hero-scroll-bounce {
  animation: home-hero-scroll-bounce 1.6s ease-in-out infinite;
}

@media (prefers-reduced-motion: reduce) {
  .home-hero-scroll-bounce {
    animation: none;
  }
}

@keyframes home-hero-scroll-bounce {
  0%,
  100% {
    transform: translateY(0);
  }

  50% {
    transform: translateY(6px);
  }
}
</style>

<i18n lang="json">
{
  "us": {
    "title_page": "Fullstack Developer",
    "hero_intro": "I build web applications with Vue 3, Nuxt and TypeScript, from architecture to interface, and also work on the backend with Node, Go and Laravel.",
    "hero_cta_projects": "View Projects",
    "hero_cta_email": "Email",
    "hero_cta_linkedin": "LinkedIn",
    "hero_cta_github": "GitHub",
    "hero_aria_email": "Send email to Darlan Prado",
    "hero_aria_linkedin": "Open LinkedIn profile in a new tab",
    "hero_aria_github": "Open GitHub profile in a new tab",
    "hero_scroll_hint": "Scroll to main stacks section"
  },
  "br": {
    "title_page": "Desenvolvedor Fullstack",
    "hero_intro": "Construo aplicações web com Vue 3, Nuxt e TypeScript, da arquitetura à interface, e também trabalho no backend com Node, Go e Laravel.",
    "hero_cta_projects": "Ver projetos",
    "hero_cta_email": "E-mail",
    "hero_cta_linkedin": "LinkedIn",
    "hero_cta_github": "GitHub",
    "hero_aria_email": "Enviar e-mail para Darlan Prado",
    "hero_aria_linkedin": "Abrir perfil no LinkedIn em nova aba",
    "hero_aria_github": "Abrir perfil no GitHub em nova aba",
    "hero_scroll_hint": "Rolar até a seção de stacks"
  }
}
</i18n>
