import {
  getNextProjectCase,
  getProjectSlugFromPath,
  type ProjectCase,
  type ProjectCaseSlug
} from '~/utils/projectCases'

export function useProjectCaseNavigation(slug?: ProjectCaseSlug) {
  const localePath = useLocalePath()
  const route = useRoute()

  const currentSlug = computed((): ProjectCaseSlug | null => {
    if (slug) {
      return slug
    }
    return getProjectSlugFromPath(route.path)
  })

  const nextCase = computed((): ProjectCase | null => {
    if (!currentSlug.value) {
      return null
    }
    return getNextProjectCase(currentSlug.value)
  })

  const nextCaseTo = computed(() => {
    if (!nextCase.value) {
      return undefined
    }
    return localePath(nextCase.value.path)
  })

  return {
    currentSlug,
    nextCase,
    nextCaseTo
  }
}
