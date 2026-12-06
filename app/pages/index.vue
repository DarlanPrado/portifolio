<script setup lang="ts">
import {
  homeProjectsMosaicImageSizes,
  projectScreenshotDensities,
  projectScreenshotDimensions
} from '~/utils/nuxtImageSizes'

const { t } = useI18n({
  useScope: 'local'
})

const localePath = useLocalePath()

const features = ref([
  {
    title: 'Frontend',
    description: t('frontend_description'),
    icon: 'i-simple-icons-react'
  },
  {
    title: 'Backend',
    description: t('backend_description'),
    icon: 'i-simple-icons-nodedotjs'
  },
  {
    title: t('devops_title'),
    description: t('devops_description'),
    icon: 'i-simple-icons-react'
  }
])
</script>

<template>
  <div>
    <UContainer>
      <UPageHero
        title="Darlan Prado"
        :description="t('title_page')"
      />
      <GithubData />
      <UPageSection
        id="stacks"
        :title="t('title_section')"
        :features
      >
        <div class="flex flex-col gap-10">
          <div>
            <h2 class="mb-3 text-2xl font-semibold text-default">
              {{ t('stack_group_frontend') }}
            </h2>
            <div class="grid grid-cols-2 gap-4 lg:grid-cols-3">
              <div
                id="nuxt"
                class="scroll-mt-28"
              >
                <TechCardNuxt />
              </div>
              <div
                id="vue"
                class="scroll-mt-28"
              >
                <TechCardVue />
              </div>
              <div
                id="typescript"
                class="scroll-mt-28"
              >
                <TechCardTypeScript />
              </div>
              <div
                id="tailwind"
                class="scroll-mt-28"
              >
                <TechCardTailwind />
              </div>
              <div
                id="pinia"
                class="scroll-mt-28"
              >
                <TechCardPinia />
              </div>
              <div
                id="vuetify"
                class="scroll-mt-28"
              >
                <TechCardVuetify />
              </div>
            </div>
          </div>

          <div>
            <h2 class="mb-3 text-2xl font-semibold text-default">
              {{ t('stack_group_backend') }}
            </h2>
            <div class="grid grid-cols-2 gap-4 lg:grid-cols-3">
              <div
                id="node"
                class="scroll-mt-28"
              >
                <TechCardNode />
              </div>
              <div
                id="php"
                class="scroll-mt-28"
              >
                <TechCardPhp />
              </div>
              <div
                id="laravel"
                class="scroll-mt-28"
              >
                <TechCardLaravel />
              </div>
              <div
                id="golang"
                class="scroll-mt-28"
              >
                <TechCardGolang />
              </div>
            </div>
          </div>

          <div>
            <h2 class="mb-3 text-2xl font-semibold text-default">
              {{ t('stack_group_infra') }}
            </h2>
            <div class="grid grid-cols-2 gap-4 lg:grid-cols-3">
              <div
                id="aws"
                class="scroll-mt-28"
              >
                <TechCardAws />
              </div>
              <div
                id="docker"
                class="scroll-mt-28"
              >
                <TechCardDocker />
              </div>
              <div
                id="jenkins"
                class="scroll-mt-28"
              >
                <TechCardJenkins />
              </div>
              <div
                id="grafana"
                class="scroll-mt-28"
              >
                <TechCardGrafana />
              </div>
              <div
                id="gitlab"
                class="scroll-mt-28"
              >
                <TechCardGitlab />
              </div>
            </div>
          </div>
        </div>
      </UPageSection>
      <UPageSection>
        <UPageCTA
          :title="t('project_title')"
          :description="t('project_description')"
          orientation="horizontal"
          :links="[{
            label: t('view_projects_cta'),
            to: localePath('projetos'),
            trailingIcon: 'i-lucide-arrow-right',
            color: 'neutral'
          }]"
        >
          <div class="grid grid-cols-2">
            <NuxtImg
              class="aspect-2/1 rounded-tl-2xl object-cover"
              src="/projects/brasilcap/home.png"
              alt="Brasilcap Project Home"
              :width="projectScreenshotDimensions.width"
              :height="projectScreenshotDimensions.height"
              format="webp"
              :densities="projectScreenshotDensities"
              :sizes="homeProjectsMosaicImageSizes"
              loading="lazy"
            />
            <NuxtImg
              class="aspect-2/1 rounded-tr-2xl object-cover"
              src="/projects/rodobens/home.png"
              alt="Rodobens Project Home"
              :width="projectScreenshotDimensions.width"
              :height="projectScreenshotDimensions.height"
              format="webp"
              :densities="projectScreenshotDensities"
              :sizes="homeProjectsMosaicImageSizes"
              loading="lazy"
            />
            <NuxtImg
              class="aspect-2/1 rounded-bl-2xl object-cover"
              src="/projects/bash_app/home.png"
              alt="Bash App Project Home"
              :width="projectScreenshotDimensions.width"
              :height="projectScreenshotDimensions.height"
              format="webp"
              :densities="projectScreenshotDensities"
              :sizes="homeProjectsMosaicImageSizes"
              loading="lazy"
            />
            <NuxtImg
              class="aspect-2/1 rounded-br-2xl object-cover"
              src="/projects/seth_total/home.png"
              alt="Seth Total Project Home"
              :width="projectScreenshotDimensions.width"
              :height="projectScreenshotDimensions.height"
              format="webp"
              :densities="projectScreenshotDensities"
              :sizes="homeProjectsMosaicImageSizes"
              loading="lazy"
            />
          </div>
        </UPageCTA>
      </UPageSection>
      <UPageSection>
        <UPageCTA
          :title="t('interested_title')"
          :description="t('interested_description')"
          variant="subtle"
          :links="[{
            label: t('interested_contact'),
            to: 'mailto:darlanprado.contact@gmail.com',
            trailingIcon: 'i-lucide-arrow-right',
            color: 'neutral'
          }]"
        />
      </UPageSection>
    </UContainer>
  </div>
</template>

<i18n lang="json">
{
  "us": {
    "title_page": "Fullstack Developer",
    "title_section": "Main Stacks",
    "stack_group_frontend": "Frontend",
    "stack_group_backend": "Backend",
    "stack_group_infra": "Infrastructure",
    "frontend_description": "Experience in developing modern and responsive interfaces, focusing on performance, accessibility, and good user experience.",
    "backend_description": "Creation and integration of APIs, data management, and business logic with a focus on security, scalability, and best architectural practices.",
    "devops_title": "DevOps / Tools",
    "devops_description": "Automation of deployment, versioning, CI/CD, and optimization of the development environment to ensure efficiency and reliability in projects.",
    "project_title": "Projects",
    "project_description": "Real production projects, including financial systems, administrative dashboards, and internal tools, focusing on performance, security, and scalability.",
    "interested_title": "Interested in working together?",
    "interested_description": "Feel free to reach out for collaborations, projects, or just a friendly chat about technology and development.",
    "interested_contact": "Contact Me",
    "view_projects_cta": "View Projects"
  },
  "br": {
    "title_page": "Desenvolvedor Fullstack",
    "title_section": "Principais Stacks",
    "stack_group_frontend": "Frontend",
    "stack_group_backend": "Backend",
    "stack_group_infra": "Infraestrutura",
    "frontend_description": "Experiência em desenvolvimento de interfaces modernas e responsivas, com foco em performance, acessibilidade e boa experiência do usuário.",
    "backend_description": "Criação e integração de APIs, gerenciamento de dados e lógica de negócio com foco em segurança, escalabilidade e boas práticas de arquitetura.",
    "devops_title": "DevOps / Ferramentas",
    "devops_description": "Automação de deploy, versionamento, CI/CD, e otimização de ambiente de desenvolvimento para garantir eficiência e confiabilidade nos projetos.",
    "project_title": "Projetos",
    "project_description": "Projetos reais em produção, incluindo sistemas financeiros, dashboards administrativos e ferramentas internas, com foco em performance, segurança e escalabilidade.",
    "interested_title": "Interessado em trabalhar juntos?",
    "interested_description": "Sinta-se à vontade para entrar em contato para colaborações, projetos ou apenas um bate-papo amigável sobre tecnologia e desenvolvimento.",
    "interested_contact": "Entre em contato",
    "view_projects_cta": "Ver Projetos"
  }
}
</i18n>
