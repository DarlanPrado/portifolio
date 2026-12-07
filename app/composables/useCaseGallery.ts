import type { InjectionKey } from 'vue'
import type { CaseGalleryImage } from '~/components/CaseGallery.vue'

export interface CaseGalleryContext {
  allImages: ComputedRef<CaseGalleryImage[]>
  coverImage: ComputedRef<CaseGalleryImage | undefined>
  gridImages: ComputedRef<CaseGalleryImage[]>
  isOpen: Ref<boolean>
  activeIndex: Ref<number>
  activeImage: ComputedRef<CaseGalleryImage | undefined>
  hasMultiple: ComputedRef<boolean>
  openAt: (index: number) => void
  goPrev: () => void
  goNext: () => void
}

export const caseGalleryInjectionKey: InjectionKey<CaseGalleryContext>
  = Symbol('caseGallery')

export function provideCaseGallery(
  images: MaybeRefOrGetter<CaseGalleryImage[]>
): CaseGalleryContext {
  const imagesRef = computed(() => toValue(images))

  const isOpen = ref(false)
  const activeIndex = ref(0)

  const allImages = computed(() => imagesRef.value)
  const coverImage = computed(() => imagesRef.value[0])
  const gridImages = computed(() => imagesRef.value.slice(1))

  const activeImage = computed(() => imagesRef.value[activeIndex.value])

  const hasMultiple = computed(() => imagesRef.value.length > 1)

  function openAt(index: number) {
    activeIndex.value = index
    isOpen.value = true
  }

  function goPrev() {
    const total = imagesRef.value.length
    if (!total) {
      return
    }
    activeIndex.value = (activeIndex.value - 1 + total) % total
  }

  function goNext() {
    const total = imagesRef.value.length
    if (!total) {
      return
    }
    activeIndex.value = (activeIndex.value + 1) % total
  }

  const context: CaseGalleryContext = {
    allImages,
    coverImage,
    gridImages,
    isOpen,
    activeIndex,
    activeImage,
    hasMultiple,
    openAt,
    goPrev,
    goNext
  }

  provide(caseGalleryInjectionKey, context)
  return context
}

export function useCaseGallery(): CaseGalleryContext {
  const context = inject(caseGalleryInjectionKey)
  if (!context) {
    throw new Error(
      'useCaseGallery() was called without an ancestor provideCaseGallery()'
    )
  }
  return context
}
