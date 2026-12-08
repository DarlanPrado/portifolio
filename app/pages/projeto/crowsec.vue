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
  'laravel',
  'nitro',
  'nuxt-security',
  'nuxt-layers',
  'nuxt-ui',
  'tanstack-query'
] as const satisfies readonly TechStackSlug[]

const platformUrl = 'https://app.crowsec.com.br/login'
</script>

<template>
  <UPage class="flex flex-col">
    <UContainer>
      <ProjectsProjectDetailsHeader
        title="Crowsec"
        :subtitle="t('subtitle')"
      />

      <UContainer>
        <UPageBody>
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
                <p>{{ t('contribution_intro') }}</p>
                <ul class="list-disc space-y-2 ps-5">
                  <li>{{ t('bullet_bff') }}</li>
                  <li>{{ t('bullet_security') }}</li>
                  <li>{{ t('bullet_layers') }}</li>
                  <li>{{ t('bullet_tanstack') }}</li>
                  <li>{{ t('bullet_seo') }}</li>
                </ul>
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
    "about_p1": "A B2B platform for hands-on cybersecurity training for companies, with learning tracks, hands-on challenges, publicly verifiable certificates, and a manager dashboard for teams and licenses. Multi-tenant, with student, manager, and admin roles.",
    "contribution_title": "My part",
    "contribution_intro": "Through HiSoft, I designed and owned the frontend architecture, in Nuxt and TypeScript, in front of a Laravel API. The MVP was ready in 3 months.",
    "bullet_bff": "BFF with Nitro: the API stays completely hidden, and its token never reaches the browser, which receives its own session in a signed httpOnly cookie. The session is validated on the server on every request, including during SSR, and renewed when needed; the client receives the hydrated state and uses it only for the experience, such as permissions in the UI.",
    "bullet_security": "Security at the BFF layer with nuxt-security: security headers, restricted CORS and origin, file-type validation, protection against XSS and injection, and permission control.",
    "bullet_layers": "Domain-based organization with Nuxt Layers and boundaries enforced by lint; I defined the structure, conventions, naming, and how components are built on top of a customized Nuxt UI.",
    "bullet_tanstack": "Data with TanStack Query: per-domain cache and invalidation, with no repeated requests.",
    "bullet_seo": "SEO for public pages: robots.txt, llms.txt, and link previews with Open Graph.",
    "platform_cta": "Open the platform",
    "seo_title": "Crowsec — Darlan Prado",
    "seo_description": "Crowsec EdTech's B2B platform for hands-on cybersecurity training. Through HiSoft, I designed the frontend architecture in Nuxt and TypeScript, with a Nitro BFF in front of a Laravel API.",
    "og_image_alt": "Darlan Prado, web developer"
  },
  "br": {
    "subtitle": "Crowsec EdTech, via HiSoft, mar–nov/2026",
    "about_title": "Sobre o projeto",
    "about_p1": "Plataforma B2B de treinamento prático em cibersegurança para empresas, com trilhas, desafios hands-on, certificados com validação pública e um painel do gestor para times e licenças. Multi-tenant, com perfis de aluno, gestor e admin.",
    "contribution_title": "Minha parte",
    "contribution_intro": "Pela HiSoft, projetei e fui dono da arquitetura do frontend, em Nuxt e TypeScript, na frente de uma API em Laravel. O MVP ficou pronto em 3 meses.",
    "bullet_bff": "BFF com Nitro: a API fica totalmente oculta e o token dela nunca chega ao navegador, que recebe uma sessão própria em cookie httpOnly assinado. A sessão é validada no servidor a cada request, inclusive no SSR, e renovada quando precisa; o cliente recebe o estado hidratado e usa só pra experiência, como as permissões na interface.",
    "bullet_security": "Segurança na camada do BFF com nuxt-security: headers de segurança, CORS e origem restritos, validação de tipos de arquivo, proteção contra XSS e injeção, e controle de permissões.",
    "bullet_layers": "Organização por domínio com Nuxt Layers e fronteiras garantidas por lint; defini estrutura, padrões, nomenclatura e componentização sobre o Nuxt UI personalizado.",
    "bullet_tanstack": "Dados com TanStack Query: cache e invalidação por domínio, sem request repetida.",
    "bullet_seo": "SEO das páginas públicas: robots.txt, llms.txt e preview de link com Open Graph.",
    "platform_cta": "Acessar a plataforma",
    "seo_title": "Crowsec — Darlan Prado",
    "seo_description": "Plataforma B2B da Crowsec EdTech de treinamento prático em cibersegurança. Pela HiSoft, projetei a arquitetura do frontend em Nuxt e TypeScript, com BFF no Nitro na frente de uma API em Laravel.",
    "og_image_alt": "Darlan Prado, desenvolvedor web"
  }
}
</i18n>
