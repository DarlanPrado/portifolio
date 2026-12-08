import { defineSitemapEventHandler } from '#sitemap/server'
import { getPublicSitePathsBr } from '~/utils/publicSiteRoutes'

export default defineSitemapEventHandler(() => {
  return getPublicSitePathsBr().map(loc => ({
    loc,
    _i18nTransform: true
  }))
})
