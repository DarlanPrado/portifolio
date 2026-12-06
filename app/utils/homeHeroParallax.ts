import {
  hackingClubScreenshotDimensions,
  projectScreenshotDimensions
} from '~/utils/nuxtImageSizes'

export type HomeHeroParallaxItem
  = | {
    kind: 'image'
    title: string
    route: string
    src: string
    width: number
    height: number
    alt: string
  }
  | {
    kind: 'brand'
    title: string
    route: string
  }

/** Static card data; routes are localized in the component via `localePath`. */
export const homeHeroParallaxCatalog: HomeHeroParallaxItem[] = [
  {
    kind: 'brand',
    title: 'Crowsec',
    route: '/projeto/crowsec'
  },
  {
    kind: 'image',
    title: 'Hacking Club',
    route: '/projeto/hacking-club',
    src: '/images/cases/hacking-club/painel.webp',
    width: hackingClubScreenshotDimensions.width,
    height: hackingClubScreenshotDimensions.height,
    alt: 'Hacking Club dashboard'
  },
  {
    kind: 'image',
    title: 'Hacking Club',
    route: '/projeto/hacking-club',
    src: '/images/cases/hacking-club/maquinas.webp',
    width: hackingClubScreenshotDimensions.width,
    height: hackingClubScreenshotDimensions.height,
    alt: 'Hacking Club machines'
  },
  {
    kind: 'image',
    title: 'Hacking Club',
    route: '/projeto/hacking-club',
    src: '/images/cases/hacking-club/trilha.webp',
    width: hackingClubScreenshotDimensions.width,
    height: hackingClubScreenshotDimensions.height,
    alt: 'Hacking Club learning track'
  },
  {
    kind: 'image',
    title: 'Brasilcap',
    route: '/projeto/brasilcap',
    src: '/projects/brasilcap/home.png',
    width: projectScreenshotDimensions.width,
    height: projectScreenshotDimensions.height,
    alt: 'Brasilcap project home'
  },
  {
    kind: 'image',
    title: 'Rodobens',
    route: '/projeto/rodobens',
    src: '/projects/rodobens/home.png',
    width: projectScreenshotDimensions.width,
    height: projectScreenshotDimensions.height,
    alt: 'Rodobens project home'
  },
  {
    kind: 'image',
    title: 'BashApp',
    route: '/projeto/bashapp',
    src: '/projects/bash_app/home.png',
    width: projectScreenshotDimensions.width,
    height: projectScreenshotDimensions.height,
    alt: 'BashApp project home'
  },
  {
    kind: 'image',
    title: 'Hacking Club',
    route: '/projeto/hacking-club',
    src: '/images/cases/hacking-club/aula.webp',
    width: 1552,
    height: 873,
    alt: 'Hacking Club lesson'
  },
  {
    kind: 'image',
    title: 'Seth',
    route: '/projeto/seth',
    src: '/projects/seth_total/home.png',
    width: projectScreenshotDimensions.width,
    height: projectScreenshotDimensions.height,
    alt: 'Seth Total project home'
  },
  {
    kind: 'image',
    title: 'ResumePro',
    route: '/projeto/resumepro',
    src: '/projects/resume_pro/home.png',
    width: projectScreenshotDimensions.width,
    height: projectScreenshotDimensions.height,
    alt: 'ResumePro project home'
  }
]

const desktopRows: HomeHeroParallaxItem[][] = [
  homeHeroParallaxCatalog.slice(0, 4),
  homeHeroParallaxCatalog.slice(4, 8),
  homeHeroParallaxCatalog.slice(8)
]

const mobileRows: HomeHeroParallaxItem[][] = [
  homeHeroParallaxCatalog.slice(0, 2),
  homeHeroParallaxCatalog.slice(2, 4),
  homeHeroParallaxCatalog.slice(4, 6)
]

export function homeHeroParallaxRows(compact: boolean) {
  return compact ? mobileRows : desktopRows
}
