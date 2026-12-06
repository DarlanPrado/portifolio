<script setup lang="ts">
const { t } = useI18n({
  useScope: 'local'
})

const localePath = useLocalePath()
</script>

<template>
  <UPage class="flex flex-col xl:mx-16">
    <UContainer>
      <UPageHeader :title="t('title')" />

      <UPageBody>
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
          title="ResumePro"
          :description="t('resume_pro_description')"
          src-image="/projects/resume_pro/home.png"
          :more="localePath('/projeto/resumepro')"
        />
        <ProjectsProjectCard
          title="Portfólio"
          reverse
          :description="t('portifolio_description')"
          :to="localePath('/')"
        />
      </UPageBody>
    </UContainer>
  </UPage>
</template>

<i18n lang="json">
{
  "us": {
    "title": "Projects",
    "portifolio_description": "This site: my personal portfolio, in Portuguese and English.",
    "resume_pro_description": "Tool for creating customized resumes.",
    "bash_app_description": "A tool to control access for all clients to their respective contracted services, as well as providing access to usage reports and operational monitoring.",
    "seth_total_description": "Financial management tool for businesses with invoice generator, PIX (Brazilian instant payment system), customer data cleansing, credit analysis, Serasa negative reporting, and billing automation.",
    "brasilcap_description": "Internal system for managing consortium sales, customer tracking, document issuance, and management reports.",
    "rodobens_description": "Internal system for managing vehicle financing sales, customer tracking, document issuance, and management reports."
  },
  "br": {
    "title": "Projetos",
    "portifolio_description": "O próprio site do portfólio, com versões em português e inglês.",
    "resume_pro_description": "Ferramenta para criação de currículos personalizados.",
    "bash_app_description": "Ferramenta para controlar o acesso de todos os clientes com os seus devidos serviços contratados, além de dar acesso ao relatório de uso, monitoramento operacional.",
    "seth_total_description": "Ferramenta de gestão financeira para empresas, com gerador de boleto, PIX, higienização de clientes, análise de crédito, negativação Serasa e automação de cobrança.",
    "brasilcap_description": "Sistema interno para gestão de vendas de consórcios, acompanhamento de clientes, emissão de documentos e relatórios gerenciais.",
    "rodobens_description": "Sistema interno para gestão de vendas de financiamentos de veículos, acompanhamento de clientes, emissão de documentos e relatórios gerenciais."
  }
}
</i18n>
