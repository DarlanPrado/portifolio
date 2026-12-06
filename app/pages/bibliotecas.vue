<script setup lang="ts">
const { t } = useI18n({ useScope: 'local' })
const localePath = useLocalePath()

const cards = computed(() => [
  {
    title: t('title-nuxt-yup'),
    description: t('description-nuxt-yup'),
    icon: 'i-lucide-shield-check',
    to: localePath('/biblioteca/nuxt-yup')
  },
  {
    title: t('title-nuxt-zod'),
    description: t('description-nuxt-zod'),
    icon: 'i-lucide-shield-check',
    to: localePath('/biblioteca/nuxt-zod')
  }
])
</script>

<template>
  <UPage class="flex flex-col xl:mx-16">
    <UContainer>
      <UPageHeader :title="t('title')" />
      <UPageBody>
        <UPageGrid>
          <UPageCard
            v-for="(card, index) in cards"
            :key="index"
            v-bind="card"
          />
        </UPageGrid>
      </UPageBody>
    </UContainer>
  </UPage>
</template>

<i18n lang="json">
{
  "us": {
    "title": "Libraries",
    "title-nuxt-yup": "nuxt-yup",
    "description-nuxt-yup": "Official Nuxt module that brings Yup in with auto-imported useYup(), global messages, and typed extensions.",
    "title-nuxt-zod": "nuxt-zod",
    "description-nuxt-zod": "Official Nuxt module that brings Zod into the app and Nitro, with useZod(), shared schemas, and request validation."
  },
  "br": {
    "title": "Bibliotecas",
    "title-nuxt-yup": "nuxt-yup",
    "description-nuxt-yup": "Módulo oficial do Nuxt que integra o Yup com useYup() autoimportado, mensagens globais e extensões tipadas.",
    "title-nuxt-zod": "nuxt-zod",
    "description-nuxt-zod": "Módulo oficial do Nuxt que integra o Zod no app e no Nitro, com useZod(), schemas compartilhados e validação de requests."
  }
}
</i18n>
