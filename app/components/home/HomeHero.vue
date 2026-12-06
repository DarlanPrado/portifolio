<script setup lang="ts">
const { t } = useI18n({
  useScope: 'local'
})

const localePath = useLocalePath()

const CONTACT_EMAIL = 'mailto:darlanprado.contact@gmail.com'

const flipWords = computed((): string[] =>
  t('hero_flip_words_csv').split('|').map(word => word.trim())
)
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
      <p class="mt-6 text-base text-muted sm:text-lg">
        {{ t('hero_flip_prefix') }}
        <HomeFlipWords :words="flipWords" />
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
    "hero_flip_prefix": "I build web apps with",
    "hero_flip_words_csv": "Vue 3|Nuxt|TypeScript|Node",
    "hero_cta_projects": "View Projects",
    "hero_cta_contact": "Contact"
  },
  "br": {
    "title_page": "Desenvolvedor Fullstack",
    "hero_flip_prefix": "Crio aplicações web com",
    "hero_flip_words_csv": "Vue 3|Nuxt|TypeScript|Node",
    "hero_cta_projects": "Ver projetos",
    "hero_cta_contact": "Contato"
  }
}
</i18n>
