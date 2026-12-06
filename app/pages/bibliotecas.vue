<script setup lang="ts">
const { t } = useI18n({ useScope: 'local' })
const localePath = useLocalePath()

const cards = computed(() => [
  {
    title: t('title-nuxt-yup'),
    description: t('description-nuxt-yup'),
    icon: 'i-lucide-shield-check',
    to: localePath('/biblioteca/nuxt-yup')
  }
])
</script>

<template>
  <UPage class="flex flex-col xl:mx-16">
    <UContainer>
      <UPageHeader :title="t('title')" />
      <UPageBody>
        <!-- <uPageCTA  title="nuxt-yup" /> -->
        <!-- <librariesItemCard
          title="nuxt-yup"
          description="Validação de formulários no Nuxt.js com Yup"
          nuxtModule
        /> -->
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
    "description-nuxt-yup": "Nuxt module for implementing yup in Nuxt.js for form validation, filters, and data validation."
  },
  "br": {
    "title": "Bibliotecas",
    "title-nuxt-yup": "nuxt-yup",
    "description-nuxt-yup": "Módulo Nuxt para implementação do yup no Nuxt.js para validação de formulários, filtros e validação de dados."
  }
}
</i18n>
