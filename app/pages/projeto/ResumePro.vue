<script setup lang="ts">
import type { CaseGalleryImage } from '~/components/CaseGallery.vue'
import { projectScreenshotDimensions } from '~/utils/nuxtImageSizes'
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
  'vue',
  'typescript',
  'tailwind',
  'pinia'
] as const satisfies readonly TechStackSlug[]

const galleryImages = computed<CaseGalleryImage[]>(() => [
  {
    src: '/projects/resume_pro/home.png',
    width: projectScreenshotDimensions.width,
    height: projectScreenshotDimensions.height,
    alt: t('hero_image_alt')
  }
])

provideCaseGallery(galleryImages)
</script>

<template>
  <UPage class="flex flex-col">
    <UContainer>
      <ProjectsProjectDetailsHeader title="ResumePro" />

      <UContainer>
        <UPageBody>
          <ProjectsProjectCover />
          <div class="mx-4 space-y-8">
            <section>
              <h2 class="mb-3 text-2xl font-semibold text-default">
                {{ t('about_title') }}
              </h2>
              <div class="space-y-3 text-muted">
                <p>{{ t('about_p1') }}</p>
              </div>
            </section>
            <section>
              <h2 class="mb-3 text-2xl font-semibold text-default">
                {{ t('contribution_title') }}
              </h2>
              <div class="space-y-3 text-muted">
                <p>{{ t('contribution_p1') }}</p>
              </div>
            </section>
          </div>
          <ProjectsProjectTechBadges :technologies="[...technologies]" />
          <div class="mx-4 mt-8">
            <CaseGallery />
          </div>
          <ProjectsProjectNextCase />
        </UPageBody>
      </UContainer>
    </UContainer>
  </UPage>
</template>

<i18n lang="json">
{
  "us": {
    "seo_title": "ResumePro — Darlan Prado",
    "seo_description": "Tool for creating customized resumes.",
    "og_image_alt": "Darlan Prado, web developer",
    "hero_image_alt": "Screenshot of the ResumePro résumé builder application home screen with live preview",
    "about_title": "About the project",
    "about_p1": "Personal tool to simplify building professional résumés. Users fill in a form with their information, see a live preview, and download the final PDF in one click — without wrestling with complex editors or manual formatting.",
    "contribution_title": "My contribution",
    "contribution_p1": "Project built from scratch on my own, using Nuxt, Vue, TypeScript, Tailwind, and Pinia. I implemented real-time preview as data changes on screen, and automatic PDF generation when the form is complete. It was a project to explore and consolidate the frontend stack in practice."
  },
  "br": {
    "seo_title": "ResumePro — Darlan Prado",
    "seo_description": "Ferramenta para criação de currículos personalizados.",
    "og_image_alt": "Darlan Prado, desenvolvedor web",
    "hero_image_alt": "Captura de tela da interface inicial do ResumePro para criação de currículos com pré-visualização",
    "about_title": "Sobre o projeto",
    "about_p1": "Ferramenta pessoal criada para simplificar a criação de currículos profissionais. O usuário preenche um formulário com suas informações, visualiza o resultado em tempo real e baixa o PDF final com um clique — sem precisar lidar com editores complexos ou formatação manual.",
    "contribution_title": "Minha contribuição",
    "contribution_p1": "Projeto desenvolvido do zero de forma independente, com Nuxt, Vue, TypeScript, Tailwind e Pinia. Implementei a pré-visualização em tempo real com os dados alterando dinamicamente na tela, e a geração automática do PDF ao final do preenchimento. Foi um projeto para explorar e consolidar o uso do stack frontend na prática."
  }
}
</i18n>
