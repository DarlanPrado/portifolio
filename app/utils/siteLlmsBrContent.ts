import type { LibraryModuleSlug } from '~/utils/libraryModules'
import { LIBRARY_MODULES } from '~/utils/libraryModules'
import type { ProjectCaseSlug } from '~/utils/projectCases'
import { PROJECT_CASES } from '~/utils/projectCases'

export const SITE_BASE_URL = 'https://darlanprado.vercel.app'

/** Portuguese copy mirrored from page `<i18n>` blocks (not shown in the UI). */
const HOME = {
  title: 'Darlan Prado — Desenvolvedor Fullstack',
  summary:
    'Frontend pleno em Vue 3, Nuxt e TypeScript. Autor dos módulos oficiais nuxt-yup e nuxt-zod, com Node, Nitro, Go, Laravel e AWS como diferencial.'
} as const

const LIST_PAGES = {
  projetos: {
    title: 'Projetos — Darlan Prado',
    description:
      'Cases de frontend: Crowsec, Hacking Club e outros produtos em produção, além de projetos pessoais.'
  },
  bibliotecas: {
    title: 'Bibliotecas — Darlan Prado',
    description: 'Módulos oficiais do ecossistema Nuxt.'
  }
} as const

const PROJECT_PAGE_COPY: Record<
  ProjectCaseSlug,
  { title: string, description: string, detail?: string }
> = {
  'crowsec': {
    title: 'Crowsec — Darlan Prado',
    description:
      'Plataforma B2B da Crowsec EdTech de treinamento prático em cibersegurança. Pela HiSoft, projetei a arquitetura do frontend em Nuxt e TypeScript, com BFF no Nitro na frente de uma API em Laravel.'
  },
  'hacking-club': {
    title: 'Hacking Club — Darlan Prado',
    description:
      'Plataforma B2C da Crowsec EdTech para aprender hacking na prática. Pela HiSoft, atuei na manutenção, com correção de bugs e melhorias de UX/UI e de performance.'
  },
  'brasilcap': {
    title: 'Brasilcap — Darlan Prado',
    description:
      'Sistema interno para gestão de vendas de consórcios, acompanhamento de clientes, emissão de documentos e relatórios gerenciais.'
  },
  'rodobens': {
    title: 'Rodobens — Darlan Prado',
    description:
      'Sistema interno para gestão de vendas de financiamentos de veículos, acompanhamento de clientes, emissão de documentos e relatórios gerenciais.'
  },
  'bashapp': {
    title: 'BashApp — Darlan Prado',
    description:
      'Ferramenta para controlar o acesso de todos os clientes com os seus devidos serviços contratados, além de dar acesso ao relatório de uso, monitoramento operacional.'
  },
  'seth': {
    title: 'Seth — Darlan Prado',
    description:
      'Ferramenta de gestão financeira para empresas, com gerador de boleto, PIX, higienização de clientes, análise de crédito, negativação Serasa e automação de cobrança.'
  },
  'resumepro': {
    title: 'ResumePro — Darlan Prado',
    description: 'Ferramenta para criação de currículos personalizados.'
  }
}

const LIBRARY_PAGE_COPY: Record<
  LibraryModuleSlug,
  { title: string, description: string, about: string, features: string }
> = {
  'nuxt-yup': {
    title: 'nuxt-yup — Darlan Prado',
    description:
      'Módulo oficial do Nuxt que integra o Yup com useYup() autoimportado, mensagens globais e extensões tipadas.',
    about:
      'Módulo oficial do Nuxt que traz o Yup para a aplicação, com integração nativa, acesso global e suporte a extensões tipadas.',
    features:
      'Disponibiliza o Yup em qualquer ponto da aplicação com o composable autoimportado useYup() e a instância $yup. As mensagens de validação se configuram de forma global no app.config.ts. Métodos customizados entram em um arquivo yup.methods.ts, com geração automática dos tipos TypeScript no modo recomendado.'
  },
  'nuxt-zod': {
    title: 'nuxt-zod — Darlan Prado',
    description:
      'Módulo oficial do Nuxt que integra o Zod no app e no Nitro, com useZod(), schemas compartilhados e validação de requests.',
    about:
      'Módulo oficial do Nuxt que traz o Zod para a aplicação, com composables autoimportados, plugin $zod e suporte de primeira classe no servidor via Nitro.',
    features:
      'O composable useZod() fica autoimportado em componentes, páginas e rotas do Nitro. O useZodSchemas() descobre registries Zod em shared/schemas/, com inferência em TypeScript. Há também a instância $zod, o método event.validate() para validar body, query e params, e mensagens globais de erro no app.config.ts, no app e no Nitro. É compatível com Zod v3, Zod v4 Classic e Zod Mini.'
  }
}

function absoluteUrl(path: string): string {
  const base = SITE_BASE_URL.replace(/\/$/, '')
  const normalized = path.startsWith('/') ? path : `/${path}`
  return `${base}${normalized}`
}

function markdownLink(title: string, path: string, description?: string): string {
  const url = absoluteUrl(path)
  if (description) {
    return `- [${title}](${url}): ${description}`
  }
  return `- [${title}](${url})`
}

export function renderLlmsTxt(options?: { full?: boolean }): string {
  const full = options?.full ?? false
  const lines: string[] = [
    `# ${HOME.title}`,
    '',
    `> ${HOME.summary}`,
    '',
    '## Páginas principais',
    '',
    markdownLink(HOME.title, '/', HOME.summary),
    markdownLink(LIST_PAGES.projetos.title, '/projetos', LIST_PAGES.projetos.description),
    markdownLink(LIST_PAGES.bibliotecas.title, '/bibliotecas', LIST_PAGES.bibliotecas.description),
    '',
    '## Cases e projetos',
    ''
  ]

  for (const project of PROJECT_CASES) {
    const copy = PROJECT_PAGE_COPY[project.slug]
    lines.push(markdownLink(copy.title, project.path, copy.description))
    if (full && copy.detail) {
      lines.push(`  - ${copy.detail}`)
    }
  }

  lines.push('', '## Bibliotecas open source', '')

  for (const library of LIBRARY_MODULES) {
    const copy = LIBRARY_PAGE_COPY[library.slug]
    lines.push(markdownLink(copy.title, library.path, copy.description))
    if (full) {
      lines.push(`  - ${copy.about}`)
      lines.push(`  - ${copy.features}`)
    }
  }

  return `${lines.join('\n').trimEnd()}\n`
}
