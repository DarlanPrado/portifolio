import type { MaybeRefOrGetter } from 'vue'
import { toValue } from 'vue'

const OG_IMAGE_PATH = '/og-image.png'
const OG_IMAGE_WIDTH = 1200
const OG_IMAGE_HEIGHT = 630
const OG_SITE_NAME = 'Darlan Prado'

export type SocialSeoOptions = {
  title: MaybeRefOrGetter<string>
  description: MaybeRefOrGetter<string>
  ogImageAlt: MaybeRefOrGetter<string>
}

/**
 * Sets document title, description, Open Graph and Twitter Card meta for the current page.
 */
export function useSocialSeo(options: SocialSeoOptions) {
  const route = useRoute()
  const { locale } = useI18n()
  const site = useSiteConfig()

  const absoluteOgImage = computed(() => {
    const base = (site.url || 'https://darlanprado.vercel.app').replace(/\/$/, '')
    return `${base}${OG_IMAGE_PATH}`
  })

  const ogUrl = computed(() => {
    const base = (site.url || 'https://darlanprado.vercel.app').replace(/\/$/, '')
    const path = route.fullPath || '/'
    return `${base}${path.startsWith('/') ? path : `/${path}`}`
  })

  const ogLocale = computed(() => (locale.value === 'br' ? 'pt_BR' : 'en_US'))

  const ogLocaleAlternate = computed(() =>
    locale.value === 'br' ? ['en_US'] : ['pt_BR']
  )

  useSeoMeta({
    title: () => toValue(options.title),
    description: () => toValue(options.description),
    ogTitle: () => toValue(options.title),
    ogDescription: () => toValue(options.description),
    ogType: 'website',
    ogUrl,
    ogImage: absoluteOgImage,
    ogImageWidth: OG_IMAGE_WIDTH,
    ogImageHeight: OG_IMAGE_HEIGHT,
    ogImageAlt: () => toValue(options.ogImageAlt),
    ogLocale,
    ogLocaleAlternate,
    ogSiteName: OG_SITE_NAME,
    twitterCard: 'summary_large_image',
    twitterTitle: () => toValue(options.title),
    twitterDescription: () => toValue(options.description),
    twitterImage: absoluteOgImage
  })
}
