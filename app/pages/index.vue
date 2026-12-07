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

useSocialSeo({
  title: () => t('seo_title'),
  description: () => t('seo_description'),
  ogImageAlt: () => t('og_image_alt')
})

const features = ref([
  {
    title: 'Frontend',
    description: t('frontend_description'),
    icon: 'i-simple-icons-vuedotjs'
  },
  {
    title: 'Backend',
    description: t('backend_description'),
    icon: 'i-simple-icons-nodedotjs'
  },
  {
    title: t('devops_title'),
    description: t('devops_description'),
    icon: 'i-simple-icons-docker'
  }
])

const openSourceModules = computed(() => [
  {
    name: 'nuxt-yup' as const,
    description: t('open_source_nuxt_yup'),
    page: localePath('/biblioteca/nuxt-yup'),
    repo: 'https://github.com/DarlanPrado/nuxt-yup'
  },
  {
    name: 'nuxt-zod' as const,
    description: t('open_source_nuxt_zod'),
    page: localePath('/biblioteca/nuxt-zod'),
    repo: 'https://github.com/DarlanPrado/nuxt-zod'
  }
])
</script>

<template>
  <div>
    <UContainer>
      <HomeHero />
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
                <HomeTechCard3DEffect>
                  <TechCardNuxt />
                </HomeTechCard3DEffect>
              </div>
              <div
                id="vue"
                class="scroll-mt-28"
              >
                <HomeTechCard3DEffect>
                  <TechCardVue />
                </HomeTechCard3DEffect>
              </div>
              <div
                id="typescript"
                class="scroll-mt-28"
              >
                <HomeTechCard3DEffect>
                  <TechCardTypeScript />
                </HomeTechCard3DEffect>
              </div>
              <div
                id="tailwind"
                class="scroll-mt-28"
              >
                <HomeTechCard3DEffect>
                  <TechCardTailwind />
                </HomeTechCard3DEffect>
              </div>
              <div
                id="pinia"
                class="scroll-mt-28"
              >
                <HomeTechCard3DEffect>
                  <TechCardPinia />
                </HomeTechCard3DEffect>
              </div>
              <div
                id="vuetify"
                class="scroll-mt-28"
              >
                <HomeTechCard3DEffect>
                  <TechCardVuetify />
                </HomeTechCard3DEffect>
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
                <HomeTechCard3DEffect>
                  <TechCardNode />
                </HomeTechCard3DEffect>
              </div>
              <div
                id="php"
                class="scroll-mt-28"
              >
                <HomeTechCard3DEffect>
                  <TechCardPhp />
                </HomeTechCard3DEffect>
              </div>
              <div
                id="laravel"
                class="scroll-mt-28"
              >
                <HomeTechCard3DEffect>
                  <TechCardLaravel />
                </HomeTechCard3DEffect>
              </div>
              <div
                id="golang"
                class="scroll-mt-28"
              >
                <HomeTechCard3DEffect>
                  <TechCardGolang />
                </HomeTechCard3DEffect>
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
                <HomeTechCard3DEffect>
                  <TechCardAws />
                </HomeTechCard3DEffect>
              </div>
              <div
                id="docker"
                class="scroll-mt-28"
              >
                <HomeTechCard3DEffect>
                  <TechCardDocker />
                </HomeTechCard3DEffect>
              </div>
              <div
                id="jenkins"
                class="scroll-mt-28"
              >
                <HomeTechCard3DEffect>
                  <TechCardJenkins />
                </HomeTechCard3DEffect>
              </div>
              <div
                id="grafana"
                class="scroll-mt-28"
              >
                <HomeTechCard3DEffect>
                  <TechCardGrafana />
                </HomeTechCard3DEffect>
              </div>
              <div
                id="gitlab"
                class="scroll-mt-28"
              >
                <HomeTechCard3DEffect>
                  <TechCardGitlab />
                </HomeTechCard3DEffect>
              </div>
            </div>
          </div>
        </div>
      </UPageSection>

      <UPageSection
        id="open-source"
        :title="t('open_source_title')"
        :description="t('open_source_intro')"
      >
        <div class="flex flex-col gap-6">
          <UCard
            v-for="mod in openSourceModules"
            :key="mod.name"
          >
            <template #header>
              <h3 class="text-lg font-semibold text-default">
                {{ mod.name }}
              </h3>
            </template>
            <p class="text-muted">
              {{ mod.description }}
            </p>
            <LibrariesNpmPackageDownloads
              :package-name="mod.name"
              class="mt-2"
            />
            <template #footer>
              <div class="flex flex-wrap gap-2">
                <UButton
                  :to="mod.page"
                  :label="t('open_source_learn_more')"
                  color="neutral"
                  variant="outline"
                  trailing-icon="i-lucide-arrow-right"
                />
                <UButton
                  :to="mod.repo"
                  target="_blank"
                  :label="t('open_source_github')"
                  icon="i-simple-icons-github"
                  color="neutral"
                  variant="ghost"
                />
              </div>
            </template>
          </UCard>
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
              class="w-full rounded-tl-2xl"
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
              class="w-full rounded-tr-2xl"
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
              class="w-full rounded-bl-2xl"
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
              class="w-full rounded-br-2xl"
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
    "seo_title": "Darlan Prado — Fullstack developer",
    "seo_description": "Frontend developer focused on Vue 3, Nuxt, and TypeScript. Author of the official nuxt-yup and nuxt-zod modules, with Node, Nitro, Go, Laravel, and AWS as a plus.",
    "og_image_alt": "Darlan Prado, web developer",
    "title_section": "Main Stacks",
    "stack_group_frontend": "Frontend",
    "stack_group_backend": "Backend",
    "stack_group_infra": "Infrastructure",
    "frontend_description": "Experience in developing modern and responsive interfaces, focusing on performance, accessibility, and good user experience.",
    "backend_description": "Creation and integration of APIs, data management, and business logic with a focus on security, scalability, and best architectural practices.",
    "devops_title": "DevOps / Tools",
    "devops_description": "Automation of deployment, versioning, CI/CD, and optimization of the development environment to ensure efficiency and reliability in projects.",
    "open_source_title": "Open source",
    "open_source_intro": "Official modules in the Nuxt ecosystem.",
    "open_source_nuxt_yup": "Official Nuxt module that brings Yup into the app, with auto-imported useYup(), global messages, and typed extensions.",
    "open_source_nuxt_zod": "Official Nuxt module that brings Zod into the app and Nitro, with useZod(), shared schemas, and request validation.",
    "open_source_learn_more": "Learn more",
    "open_source_github": "GitHub",
    "project_title": "Projects",
    "project_description": "Real production projects, including financial systems, administrative dashboards, and internal tools, focusing on performance, security, and scalability.",
    "interested_title": "Interested in working together?",
    "interested_description": "Feel free to reach out for collaborations, projects, or just a friendly chat about technology and development.",
    "interested_contact": "Contact Me",
    "view_projects_cta": "View Projects"
  },
  "br": {
    "title_page": "Desenvolvedor Fullstack",
    "seo_title": "Darlan Prado — Desenvolvedor Fullstack",
    "seo_description": "Frontend pleno em Vue 3, Nuxt e TypeScript. Autor dos módulos oficiais nuxt-yup e nuxt-zod, com Node, Nitro, Go, Laravel e AWS como diferencial.",
    "og_image_alt": "Darlan Prado, desenvolvedor web",
    "title_section": "Principais Stacks",
    "stack_group_frontend": "Frontend",
    "stack_group_backend": "Backend",
    "stack_group_infra": "Infraestrutura",
    "frontend_description": "Experiência em desenvolvimento de interfaces modernas e responsivas, com foco em performance, acessibilidade e boa experiência do usuário.",
    "backend_description": "Criação e integração de APIs, gerenciamento de dados e lógica de negócio com foco em segurança, escalabilidade e boas práticas de arquitetura.",
    "devops_title": "DevOps / Ferramentas",
    "devops_description": "Automação de deploy, versionamento, CI/CD, e otimização de ambiente de desenvolvimento para garantir eficiência e confiabilidade nos projetos.",
    "open_source_title": "Open source",
    "open_source_intro": "Módulos oficiais do ecossistema Nuxt.",
    "open_source_nuxt_yup": "Módulo oficial do Nuxt que integra o Yup à aplicação, com useYup() autoimportado, mensagens globais e extensões tipadas.",
    "open_source_nuxt_zod": "Módulo oficial do Nuxt que integra o Zod no app e no Nitro, com useZod(), schemas compartilhados e validação de requests.",
    "open_source_learn_more": "Saiba mais",
    "open_source_github": "GitHub",
    "project_title": "Projetos",
    "project_description": "Projetos reais em produção, incluindo sistemas financeiros, dashboards administrativos e ferramentas internas, com foco em performance, segurança e escalabilidade.",
    "interested_title": "Interessado em trabalhar juntos?",
    "interested_description": "Sinta-se à vontade para entrar em contato para colaborações, projetos ou apenas um bate-papo amigável sobre tecnologia e desenvolvimento.",
    "interested_contact": "Entre em contato",
    "view_projects_cta": "Ver Projetos"
  }
}
</i18n>
