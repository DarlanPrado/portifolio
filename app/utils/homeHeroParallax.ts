import {
  hackingClubScreenshotDimensions,
  projectScreenshotDimensions
} from '~/utils/nuxtImageSizes'

export type HomeHeroParallaxItem = {
  title: string
  route: string
  src: string
  width: number
  height: number
  alt: string
  /** Slightly brighten dark UI screenshots in the parallax grid. */
  boost?: boolean
}

const nuxtYupCard: HomeHeroParallaxItem = {
  title: 'nuxt-yup',
  route: '/biblioteca/nuxt-yup',
  src: '/projects/nuxt-yup/home.png',
  width: projectScreenshotDimensions.width,
  height: projectScreenshotDimensions.height,
  alt: 'nuxt-yup module on nuxt.com'
}

const nuxtZodCard: HomeHeroParallaxItem = {
  title: 'nuxt-zod',
  route: '/biblioteca/nuxt-zod',
  src: '/projects/nuxt-zod/home.png',
  width: projectScreenshotDimensions.width,
  height: projectScreenshotDimensions.height,
  alt: 'nuxt-zod module on nuxt.com'
}

const hackingClubPainel: HomeHeroParallaxItem = {
  title: 'Hacking Club',
  route: '/projeto/hacking-club',
  src: '/images/cases/hacking-club/painel.webp',
  width: hackingClubScreenshotDimensions.width,
  height: hackingClubScreenshotDimensions.height,
  alt: 'Hacking Club dashboard',
  boost: true
}

const hackingClubMaquinas: HomeHeroParallaxItem = {
  title: 'Hacking Club',
  route: '/projeto/hacking-club',
  src: '/images/cases/hacking-club/maquinas.webp',
  width: hackingClubScreenshotDimensions.width,
  height: hackingClubScreenshotDimensions.height,
  alt: 'Hacking Club machines',
  boost: true
}

const hackingClubTrilha: HomeHeroParallaxItem = {
  title: 'Hacking Club',
  route: '/projeto/hacking-club',
  src: '/images/cases/hacking-club/trilha.webp',
  width: hackingClubScreenshotDimensions.width,
  height: hackingClubScreenshotDimensions.height,
  alt: 'Hacking Club learning track',
  boost: true
}

const hackingClubAula: HomeHeroParallaxItem = {
  title: 'Hacking Club',
  route: '/projeto/hacking-club',
  src: '/images/cases/hacking-club/aula.webp',
  width: 1552,
  height: 873,
  alt: 'Hacking Club lesson',
  boost: true
}

/** Static card data; routes are localized in the component via `localePath`. */
export const homeHeroParallaxCatalog: HomeHeroParallaxItem[] = [
  nuxtYupCard,
  nuxtZodCard,
  hackingClubPainel,
  hackingClubMaquinas,
  hackingClubTrilha,
  hackingClubAula,
  {
    title: 'Brasilcap',
    route: '/projeto/brasilcap',
    src: '/projects/brasilcap/home.png',
    width: projectScreenshotDimensions.width,
    height: projectScreenshotDimensions.height,
    alt: 'Brasilcap project home'
  },
  {
    title: 'Rodobens',
    route: '/projeto/rodobens',
    src: '/projects/rodobens/home.png',
    width: projectScreenshotDimensions.width,
    height: projectScreenshotDimensions.height,
    alt: 'Rodobens project home'
  },
  {
    title: 'BashApp',
    route: '/projeto/bashapp',
    src: '/projects/bash_app/home.png',
    width: projectScreenshotDimensions.width,
    height: projectScreenshotDimensions.height,
    alt: 'BashApp project home'
  },
  {
    title: 'Seth',
    route: '/projeto/seth',
    src: '/projects/seth_total/home.png',
    width: projectScreenshotDimensions.width,
    height: projectScreenshotDimensions.height,
    alt: 'Seth Total project home'
  },
  {
    title: 'ResumePro',
    route: '/projeto/resumepro',
    src: '/projects/resume_pro/home.png',
    width: projectScreenshotDimensions.width,
    height: projectScreenshotDimensions.height,
    alt: 'ResumePro project home'
  }
]

/** Balanced 4+3+4 desktop rows (modules first row; bottom row full to avoid a gap). */
const desktopRows: HomeHeroParallaxItem[][] = [
  homeHeroParallaxCatalog.slice(0, 4),
  homeHeroParallaxCatalog.slice(4, 7),
  homeHeroParallaxCatalog.slice(7, 11)
]

/** Mobile: 2+2+2 with modules first. */
const mobileRows: HomeHeroParallaxItem[][] = [
  homeHeroParallaxCatalog.slice(0, 2),
  homeHeroParallaxCatalog.slice(2, 4),
  homeHeroParallaxCatalog.slice(4, 6)
]

export function homeHeroParallaxRows(compact: boolean) {
  return compact ? mobileRows : desktopRows
}
