import pkg from './package.json'

const vercelEnv = process.env.VERCEL_ENV || 'development'
const enableVercelInsights = vercelEnv === 'production' || vercelEnv === 'preview'
const enableSentry = Boolean(process.env.NUXT_PUBLIC_SENTRY_DSN)

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  modules: [
    '@nuxt/eslint',
    '@nuxt/ui',
    '@nuxtjs/html-validator',
    '@nuxtjs/i18n',
    '@nuxt/image',
    'nuxt-libras',
    '@nuxtjs/sitemap',
    '@nuxtjs/robots',
    ...(enableSentry ? ['@sentry/nuxt/module'] as const : []),
    ...(enableVercelInsights ? ['@vercel/analytics/nuxt', '@vercel/speed-insights/nuxt'] as const : [])
  ],

  $production: {
    image: {
      provider: 'vercel'
    }
  },

  devtools: {
    enabled: true
  },

  css: ['~/assets/css/main.css'],

  site: {
    url: 'https://darlanprado.vercel.app',
    name: 'Darlan Prado',
    indexable: true
  },

  runtimeConfig: {
    public: {
      appVersion: pkg.version,
      commitSha: process.env.VERCEL_GIT_COMMIT_SHA || 'local',
      env: vercelEnv,
      builtAt: new Date().toISOString(),
      sentry: {
        dsn: process.env.NUXT_PUBLIC_SENTRY_DSN || ''
      }
    }
  },

  routeRules: {
    '/': { prerender: true }
  },

  compatibilityDate: '2025-01-15',

  eslint: {
    config: {
      stylistic: {
        commaDangle: 'never',
        braceStyle: '1tbs'
      }
    }
  },

  image: {
    provider: process.env.VERCEL ? 'vercel' : 'ipx',
    domains: ['darlanprado.vercel.app'],
    screens: {
      'xs': 320,
      'sm': 640,
      'md': 768,
      'lg': 1024,
      'xl': 1280,
      'xxl': 1536,
      '2xl': 1920,
      '3xl': 2400
    }
  },

  robots: {
    allow: '/',
    sitemap: 'https://darlanprado.vercel.app/sitemap.xml'
  },

  sitemap: {
    autoI18n: true,
    excludeAppSources: true,
    sources: ['/api/__sitemap__/public-urls']
  },

  ...(enableSentry
    ? {
        sentry: {
          enabled: true,
          sourceMapsUploadOptions: process.env.SENTRY_AUTH_TOKEN
            ? {
                authToken: process.env.SENTRY_AUTH_TOKEN
              }
            : undefined
        }
      }
    : {}),

  i18n: {
    baseUrl: 'https://darlanprado.vercel.app',
    defaultLocale: 'br',
    strategy: 'prefix_except_default',
    locales: [
      { code: 'us', name: 'English', language: 'en-US' },
      { code: 'br', name: 'Português', language: 'pt-BR' }
    ],
    customRoutes: 'config',
    pages: {
      'projetos': {
        us: '/projects',
        br: '/projetos'
      },
      'bibliotecas': {
        us: '/libraries',
        br: '/bibliotecas'
      },
      'biblioteca/nuxt-yup': {
        us: '/library/nuxt-yup',
        br: '/biblioteca/nuxt-yup'
      },
      'biblioteca/nuxt-zod': {
        us: '/library/nuxt-zod',
        br: '/biblioteca/nuxt-zod'
      },
      'projeto/crowsec': {
        us: '/project/crowsec',
        br: '/projeto/crowsec'
      },
      'projeto/hacking-club': {
        us: '/project/hacking-club',
        br: '/projeto/hacking-club'
      },
      'projeto/BashApp': {
        us: '/project/bashapp',
        br: '/projeto/bashapp'
      },
      'projeto/Brasilcap': {
        us: '/project/brasilcap',
        br: '/projeto/brasilcap'
      },
      'projeto/ResumePro': {
        us: '/project/resumepro',
        br: '/projeto/resumepro'
      },
      'projeto/Rodobens': {
        us: '/project/rodobens',
        br: '/projeto/rodobens'
      },
      'projeto/Seth': {
        us: '/project/seth',
        br: '/projeto/seth'
      }
    }
  }
})
