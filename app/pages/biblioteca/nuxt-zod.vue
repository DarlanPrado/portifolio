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
  'zod',
  'nitro'
] as const satisfies readonly TechStackSlug[]

const resourceLinks = computed(() => [
  {
    label: t('link_repository'),
    to: 'https://github.com/DarlanPrado/nuxt-zod',
    target: '_blank',
    icon: 'i-simple-icons-github'
  },
  {
    label: t('link_nuxt_module'),
    to: 'https://nuxt.com/modules/nuxt-zod',
    target: '_blank',
    icon: 'i-logos-nuxt-icon'
  }
])
</script>

<template>
  <UPage class="flex flex-col">
    <UContainer>
      <LibrariesModuleDetailsHeader title="nuxt-zod" />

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
                package-name="nuxt-zod"
                class="mt-4"
              />
              <p class="mt-3 font-mono text-sm text-muted">
                npx nuxi@latest module add nuxt-zod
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
    "seo_title": "nuxt-zod — Darlan Prado",
    "seo_description": "Official Nuxt module that brings Zod into the app and Nitro, with useZod(), shared schemas, and request validation.",
    "og_image_alt": "Darlan Prado, web developer",
    "about_title": "About the module",
    "about_p1": "Official Nuxt module that brings Zod into the app with auto-imported composables, a $zod plugin, and first-class server-side support via Nitro.",
    "features_title": "What it solves",
    "features_p1": "The useZod() composable is auto-imported in components, pages, and Nitro routes. useZodSchemas() discovers Zod registries in shared/schemas/, with TypeScript inference. There is also a $zod instance, event.validate() for body, query, and params, and global issue messages in app.config.ts for both the app and Nitro. It works with Zod v3, Zod v4 Classic, and Zod Mini.",
    "links_title": "Links",
    "link_repository": "Repository",
    "link_nuxt_module": "Nuxt module"
  },
  "br": {
    "seo_title": "nuxt-zod — Darlan Prado",
    "seo_description": "Módulo oficial do Nuxt que integra o Zod no app e no Nitro, com useZod(), schemas compartilhados e validação de requests.",
    "og_image_alt": "Darlan Prado, desenvolvedor web",
    "about_title": "Sobre o módulo",
    "about_p1": "Módulo oficial do Nuxt que traz o Zod para a aplicação, com composables autoimportados, plugin $zod e suporte de primeira classe no servidor via Nitro.",
    "features_title": "O que resolve",
    "features_p1": "O composable useZod() fica autoimportado em componentes, páginas e rotas do Nitro. O useZodSchemas() descobre registries Zod em shared/schemas/, com inferência em TypeScript. Há também a instância $zod, o método event.validate() para validar body, query e params, e mensagens globais de erro no app.config.ts, no app e no Nitro. É compatível com Zod v3, Zod v4 Classic e Zod Mini.",
    "links_title": "Links",
    "link_repository": "Repositório",
    "link_nuxt_module": "Módulo no Nuxt"
  }
}
</i18n>
