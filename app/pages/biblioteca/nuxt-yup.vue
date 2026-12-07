<script setup lang="ts">
import type { TechStackSlug } from '~/utils/techStack'

const { t } = useI18n({
  useScope: 'local'
})

useSocialSeo({
  title: () => t('seo_title'),
  description: () => t('seo_description'),
  ogImageAlt: () => t('og_image_alt')
})

const technologies = [
  'nuxt',
  'typescript',
  'yup'
] as const satisfies readonly TechStackSlug[]

const resourceLinks = computed(() => [
  {
    label: t('link_repository'),
    to: 'https://github.com/DarlanPrado/nuxt-yup',
    target: '_blank',
    icon: 'i-simple-icons-github'
  },
  {
    label: t('link_nuxt_module'),
    to: 'https://nuxt.com/modules/nuxt-yup',
    target: '_blank',
    icon: 'i-logos-nuxt-icon'
  }
])
</script>

<template>
  <UPage class="flex flex-col">
    <UContainer>
      <LibrariesModuleDetailsHeader title="nuxt-yup" />

      <UContainer>
        <UPageBody>
          <div class="mx-4 space-y-8">
            <section>
              <h3 class="mb-3 text-2xl font-semibold text-default">
                {{ t('about_title') }}
              </h3>
              <div class="space-y-3 text-muted">
                <p>{{ t('about_p1') }}</p>
              </div>
            </section>
            <section>
              <h3 class="mb-3 text-2xl font-semibold text-default">
                {{ t('features_title') }}
              </h3>
              <div class="space-y-3 text-muted">
                <p>{{ t('features_p1') }}</p>
              </div>
            </section>
            <section>
              <h3 class="mb-3 text-2xl font-semibold text-default">
                {{ t('links_title') }}
              </h3>
              <div class="flex flex-wrap gap-3">
                <UButton
                  v-for="(link, index) in resourceLinks"
                  :key="index"
                  v-bind="link"
                  color="neutral"
                  variant="outline"
                />
              </div>
              <LibrariesNpmPackageDownloads
                package-name="nuxt-yup"
                class="mt-4"
              />
              <p class="mt-3 font-mono text-sm text-muted">
                npx nuxi@latest module add nuxt-yup
              </p>
            </section>
          </div>
          <ProjectsProjectTechBadges :technologies="[...technologies]" />
        </UPageBody>
      </UContainer>
    </UContainer>
  </UPage>
</template>

<i18n lang="json">
{
  "us": {
    "seo_title": "nuxt-yup — Darlan Prado",
    "seo_description": "Official Nuxt module that brings Yup in with auto-imported useYup(), global messages, and typed extensions.",
    "og_image_alt": "Darlan Prado, web developer",
    "about_title": "About the module",
    "about_p1": "Official Nuxt module that brings Yup into the app with first-class Nuxt integration, global access, and typed extension support.",
    "features_title": "What it solves",
    "features_p1": "It makes Yup available anywhere in the app through the auto-imported useYup() composable and the $yup instance. Validation messages are configured globally in app.config.ts. Custom methods live in a yup.methods.ts file, with TypeScript types generated automatically in the recommended mode.",
    "links_title": "Links",
    "link_repository": "Repository",
    "link_nuxt_module": "Nuxt module"
  },
  "br": {
    "seo_title": "nuxt-yup — Darlan Prado",
    "seo_description": "Módulo oficial do Nuxt que integra o Yup com useYup() autoimportado, mensagens globais e extensões tipadas.",
    "og_image_alt": "Darlan Prado, desenvolvedor web",
    "about_title": "Sobre o módulo",
    "about_p1": "Módulo oficial do Nuxt que traz o Yup para a aplicação, com integração nativa, acesso global e suporte a extensões tipadas.",
    "features_title": "O que resolve",
    "features_p1": "Disponibiliza o Yup em qualquer ponto da aplicação com o composable autoimportado useYup() e a instância $yup. As mensagens de validação se configuram de forma global no app.config.ts. Métodos customizados entram em um arquivo yup.methods.ts, com geração automática dos tipos TypeScript no modo recomendado.",
    "links_title": "Links",
    "link_repository": "Repositório",
    "link_nuxt_module": "Módulo no Nuxt"
  }
}
</i18n>
