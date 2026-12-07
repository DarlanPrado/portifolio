<script setup lang="ts">
import type { CaseGalleryImage } from '~/components/CaseGallery.vue'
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
  'laravel',
  'vue'
] as const satisfies readonly TechStackSlug[]

const platformUrl = 'https://app.hackingclub.com'

const screenshots = [
  {
    src: '/images/cases/hacking-club/painel.webp',
    width: 2416,
    height: 1359,
    altKey: 'img_painel_alt'
  },
  {
    src: '/images/cases/hacking-club/maquinas.webp',
    width: 2416,
    height: 1359,
    altKey: 'img_maquinas_alt'
  },
  {
    src: '/images/cases/hacking-club/trilha.webp',
    width: 2416,
    height: 1359,
    altKey: 'img_trilha_alt'
  },
  {
    src: '/images/cases/hacking-club/aula.webp',
    width: 1552,
    height: 873,
    altKey: 'img_aula_alt'
  }
] as const

const galleryImages = computed<CaseGalleryImage[]>(() =>
  screenshots.map(shot => ({
    src: shot.src,
    width: shot.width,
    height: shot.height,
    alt: t(shot.altKey)
  }))
)

provideCaseGallery(galleryImages)
</script>

<template>
  <UPage class="flex flex-col">
    <UContainer>
      <ProjectsProjectDetailsHeader
        title="Hacking Club"
        :subtitle="t('subtitle')"
      />

      <UContainer>
        <UPageBody>
          <ProjectsProjectCover />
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
                {{ t('contribution_title') }}
              </h3>
              <div class="space-y-3 text-muted">
                <p>{{ t('contribution_p1') }}</p>
              </div>
            </section>
            <div>
              <UButton
                :to="platformUrl"
                target="_blank"
                color="neutral"
                trailing-icon="i-lucide-external-link"
                :label="t('platform_cta')"
              />
            </div>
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
    "subtitle": "Crowsec EdTech, via HiSoft, Mar–Nov 2026",
    "about_title": "About the project",
    "about_p1": "Crowsec EdTech’s B2C platform for hands-on hacking practice.",
    "contribution_title": "My part",
    "contribution_p1": "Through HiSoft, I worked on maintenance, fixing bugs and improving UX/UI and performance.",
    "platform_cta": "Open the platform",
    "img_painel_alt": "Hacking Club dashboard showing the course in progress, a skills chart, and shortcuts to machines and challenges",
    "img_maquinas_alt": "Hacking Club championship machines list, with cards showing difficulty, release date, and XP",
    "img_trilha_alt": "Security Essentials trail page on Hacking Club, with the lesson list and section progress",
    "img_aula_alt": "Lesson screen from the Security Essentials trail on Hacking Club, with the video player and the section list",
    "seo_title": "Hacking Club — Darlan Prado",
    "seo_description": "Crowsec EdTech’s B2C platform for hands-on hacking practice. Through HiSoft, I worked on maintenance, fixing bugs and improving UX/UI and performance.",
    "og_image_alt": "Darlan Prado, web developer"
  },
  "br": {
    "subtitle": "Crowsec EdTech, via HiSoft, mar–nov/2026",
    "about_title": "Sobre o projeto",
    "about_p1": "Plataforma B2C da Crowsec EdTech para aprender hacking na prática.",
    "contribution_title": "Minha parte",
    "contribution_p1": "Pela HiSoft, atuei na manutenção, com correção de bugs e melhorias de UX/UI e de performance.",
    "platform_cta": "Acessar a plataforma",
    "img_painel_alt": "Painel do Hacking Club com o curso em andamento, o gráfico de habilidades e atalhos para máquinas e desafios",
    "img_maquinas_alt": "Lista de máquinas de campeonato do Hacking Club, com cards de dificuldade, data de lançamento e XP",
    "img_trilha_alt": "Página da trilha Security Essentials no Hacking Club, com a lista de aulas e o progresso da seção",
    "img_aula_alt": "Tela de aula da trilha Security Essentials no Hacking Club, com o player de vídeo e a lista da seção",
    "seo_title": "Hacking Club — Darlan Prado",
    "seo_description": "Plataforma B2C da Crowsec EdTech para aprender hacking na prática. Pela HiSoft, atuei na manutenção, com correção de bugs e melhorias de UX/UI e de performance.",
    "og_image_alt": "Darlan Prado, desenvolvedor web"
  }
}
</i18n>
