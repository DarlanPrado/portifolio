export const LIBRARY_MODULE_SLUGS = ['nuxt-yup', 'nuxt-zod'] as const

export type LibraryModuleSlug = (typeof LIBRARY_MODULE_SLUGS)[number]

export interface LibraryModule {
  slug: LibraryModuleSlug
  /** Canonical BR path; pass through `localePath` for localized URLs. */
  path: `/${string}`
  title: string
}

export const LIBRARY_MODULES = [
  { slug: 'nuxt-yup', path: '/biblioteca/nuxt-yup', title: 'nuxt-yup' },
  { slug: 'nuxt-zod', path: '/biblioteca/nuxt-zod', title: 'nuxt-zod' }
] as const satisfies readonly LibraryModule[]
