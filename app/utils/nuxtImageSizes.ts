/** PNG screenshots in public/projects are ~1920×955 (~2:1). */
export const projectScreenshotDimensions = {
  width: 1920,
  height: 960
} as const

/** Hacking Club case assets (~16:9). */
export const hackingClubScreenshotDimensions = {
  width: 2416,
  height: 1359
} as const

export const projectScreenshotDensities = '1x 2x'

/**
 * Horizontal UPageCTA card image (~½ container width from lg).
 * Aligns srcset with UContainer + UPageCTA layout up to xl.
 */
export const projectCardImageSizes = 'xs:100vw sm:100vw md:100vw lg:50vw xl:640px'

/** Full-width hero on /projeto/* detail pages. */
export const projectDetailHeroImageSizes = 'xs:100vw sm:100vw md:100vw lg:100vw xl:1280px'

/** Home page 2×2 mosaic inside horizontal UPageCTA media column. */
export const homeProjectsMosaicImageSizes = 'xs:50vw sm:50vw md:50vw lg:25vw xl:360px'

/** CaseGallery grid: 1 col mobile, 2 cols from sm. */
export const caseGalleryThumbnailSizes = 'xs:100vw sm:50vw md:50vw lg:50vw xl:640px'

/** CaseGallery modal (up to ~1024–1280px slot; 2× DPR → ~2400w). */
export const caseGalleryModalImageSizes = 'xs:100vw sm:90vw md:90vw lg:90vw xl:1280px'

/** Home hero parallax project cards (~300–360px slot at desktop). */
export const homeHeroParallaxCardSizes
  = '(max-width: 640px) 45vw, (max-width: 1024px) 32vw, 320px'
