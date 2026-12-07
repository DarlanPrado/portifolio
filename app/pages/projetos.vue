<script setup lang="ts">
import { hackingClubScreenshotDimensions } from '~/utils/nuxtImageSizes'

const { t } = useI18n({
  useScope: 'local'
})

const localePath = useLocalePath()

useSocialSeo({
  title: () => t('seo_title'),
  description: () => t('seo_description'),
  ogImageAlt: () => t('og_image_alt')
})
</script>

<template>
  <UPage class="flex flex-col xl:mx-16">
    <UContainer>
      <UPageHeader :title="t('title')" />

      <UPageBody>
        <ProjectsProjectCard
          title="Crowsec"
          :description="t('crowsec_description')"
          to="https://app.crowsec.com.br/login"
          :more="localePath('/projeto/crowsec')"
        />
        <ProjectsProjectCard
          title="Hacking Club"
          reverse
          :description="t('hacking_club_description')"
          src-image="/images/cases/hacking-club/painel.webp"
          :image-width="hackingClubScreenshotDimensions.width"
          :image-height="hackingClubScreenshotDimensions.height"
          :image-alt="t('hacking_club_card_image_alt')"
          to="https://app.hackingclub.com"
          :more="localePath('/projeto/hacking-club')"
        />
        <ProjectsProjectCard
          title="Brasilcap"
          :description="t('brasilcap_description')"
          src-image="/projects/brasilcap/home.png"
          :more="localePath('/projeto/brasilcap')"
        />
        <ProjectsProjectCard
          title="Rodobens"
          reverse
          :description="t('rodobens_description')"
          src-image="/projects/rodobens/home.png"
          :more="localePath('/projeto/rodobens')"
        />
        <ProjectsProjectCard
          title="BashApp"
          :description="t('bash_app_description')"
          src-image="/projects/bash_app/home.png"
          :more="localePath('/projeto/bashapp')"
        />
        <ProjectsProjectCard
          title="Seth"
          reverse
          :description="t('seth_total_description')"
          src-image="/projects/seth_total/home.png"
          :more="localePath('/projeto/seth')"
        />
        <ProjectsProjectCard
          title="nuxt-yup"
          :description="t('nuxt_yup_description')"
          :more="localePath('/biblioteca/nuxt-yup')"
        />
        <ProjectsProjectCard
          title="nuxt-zod"
          reverse
          :description="t('nuxt_zod_description')"
          :more="localePath('/biblioteca/nuxt-zod')"
        />
        <ProjectsProjectCard
          title="ResumePro"
          :description="t('resume_pro_description')"
          src-image="/projects/resume_pro/home.png"
          :more="localePath('/projeto/resumepro')"
        />
      </UPageBody>
    </UContainer>
  </UPage>
</template>

<i18n lang="json">
{
  "us": {
    "title": "Projects",
    "seo_title": "Projects — Darlan Prado",
    "seo_description": "Frontend case studies: Crowsec, Hacking Club, and other production work, plus personal projects.",
    "og_image_alt": "Darlan Prado, web developer",
    "crowsec_description": "Crowsec EdTech’s B2B platform for hands-on cybersecurity training for companies. Through HiSoft, I designed and owned the frontend architecture, in Nuxt and TypeScript, in front of a Laravel API.",
    "hacking_club_description": "Crowsec EdTech’s B2C platform for hands-on hacking practice. Through HiSoft, I worked on maintenance, fixing bugs and improving UX/UI and performance.",
    "hacking_club_card_image_alt": "Hacking Club dashboard showing the course in progress, a skills chart, and shortcuts to machines and challenges",
    "nuxt_yup_description": "Official Nuxt module that brings Yup in with auto-imported useYup(), global messages, and typed extensions.",
    "nuxt_zod_description": "Official Nuxt module that brings Zod into the app and Nitro, with useZod(), shared schemas, and request validation.",
    "resume_pro_description": "Tool for creating customized resumes.",
    "bash_app_description": "A tool to control access for all clients to their respective contracted services, as well as providing access to usage reports and operational monitoring.",
    "seth_total_description": "Financial management tool for businesses with invoice generator, PIX (Brazilian instant payment system), customer data cleansing, credit analysis, Serasa negative reporting, and billing automation.",
    "brasilcap_description": "Internal system for managing consortium sales, customer tracking, document issuance, and management reports.",
    "rodobens_description": "Internal system for managing vehicle financing sales, customer tracking, document issuance, and management reports."
  },
  "br": {
    "title": "Projetos",
    "seo_title": "Projetos — Darlan Prado",
    "seo_description": "Cases de frontend: Crowsec, Hacking Club e outros produtos em produção, além de projetos pessoais.",
    "og_image_alt": "Darlan Prado, desenvolvedor web",
    "crowsec_description": "Plataforma B2B da Crowsec EdTech de treinamento prático em cibersegurança para empresas. Pela HiSoft, projetei e fui dono da arquitetura do frontend, em Nuxt e TypeScript, na frente de uma API em Laravel.",
    "hacking_club_description": "Plataforma B2C da Crowsec EdTech para aprender hacking na prática. Pela HiSoft, atuei na manutenção, com correção de bugs e melhorias de UX/UI e de performance.",
    "hacking_club_card_image_alt": "Painel do Hacking Club com o curso em andamento, o gráfico de habilidades e atalhos para máquinas e desafios",
    "nuxt_yup_description": "Módulo oficial do Nuxt que integra o Yup com useYup() autoimportado, mensagens globais e extensões tipadas.",
    "nuxt_zod_description": "Módulo oficial do Nuxt que integra o Zod no app e no Nitro, com useZod(), schemas compartilhados e validação de requests.",
    "resume_pro_description": "Ferramenta para criação de currículos personalizados.",
    "bash_app_description": "Ferramenta para controlar o acesso de todos os clientes com os seus devidos serviços contratados, além de dar acesso ao relatório de uso, monitoramento operacional.",
    "seth_total_description": "Ferramenta de gestão financeira para empresas, com gerador de boleto, PIX, higienização de clientes, análise de crédito, negativação Serasa e automação de cobrança.",
    "brasilcap_description": "Sistema interno para gestão de vendas de consórcios, acompanhamento de clientes, emissão de documentos e relatórios gerenciais.",
    "rodobens_description": "Sistema interno para gestão de vendas de financiamentos de veículos, acompanhamento de clientes, emissão de documentos e relatórios gerenciais."
  }
}
</i18n>
