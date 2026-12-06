/** PNG screenshots in public/projects are ~1920×955; use 2:1 for layout stability. */
export const projectScreenshotDimensions = {
  width: 1920,
  height: 960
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
