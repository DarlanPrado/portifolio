<script setup lang="ts">
const { t } = useI18n({
  useScope: 'local'
})

const localePath = useLocalePath()

const CONTACT_EMAIL = 'mailto:darlanprado.contact@gmail.com'
</script>

<template>
  <section class="relative -mx-4 overflow-x-hidden px-4 pb-10 sm:-mx-6 sm:px-6 lg:pb-14">
    <HomeHeroParallax />
    <div
      class="relative z-10 mx-auto max-w-3xl pt-2 text-center sm:pt-4"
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
          :to="localePath('projetos')"
          :label="t('hero_cta_projects')"
          color="neutral"
          size="lg"
          trailing-icon="i-lucide-arrow-right"
        />
        <UButton
          :to="CONTACT_EMAIL"
          :label="t('hero_cta_contact')"
          color="neutral"
          variant="outline"
          size="lg"
          trailing-icon="i-lucide-mail"
        />
      </div>
    </div>
    <div
      class="pointer-events-none relative z-10 mx-auto mt-10 h-[min(42vh,22rem)] max-w-6xl sm:mt-12 sm:h-[min(48vh,26rem)]"
      aria-hidden="true"
    />
  </section>
</template>

<i18n lang="json">
{
  "us": {
    "title_page": "Fullstack Developer",
    "hero_intro": "I build web applications with Vue 3, Nuxt and TypeScript, from architecture to interface, and also work on the backend with Node, Go and Laravel.",
    "hero_cta_projects": "View Projects",
    "hero_cta_contact": "Contact"
  },
  "br": {
    "title_page": "Desenvolvedor Fullstack",
    "hero_intro": "Construo aplicações web com Vue 3, Nuxt e TypeScript, da arquitetura à interface, e também trabalho no backend com Node, Go e Laravel.",
    "hero_cta_projects": "Ver projetos",
    "hero_cta_contact": "Contato"
  }
}
</i18n>
