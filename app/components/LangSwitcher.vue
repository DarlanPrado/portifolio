<script setup lang="ts">
import type { DropdownMenuItem } from '@nuxt/ui'

withDefaults(defineProps<{
  compact?: boolean
}>(), {
  compact: false
})

const { locale, locales } = useI18n()
const switchLocalePath = useSwitchLocalePath()

const localeCode = computed(() => (locale.value === 'br' ? 'PT' : 'EN'))

const dropdownItems = computed<DropdownMenuItem[][]>(() => [
  locales.value.map((entry) => {
    const code = entry.code as 'br' | 'us'
    return {
      label: entry.name ?? code.toUpperCase(),
      icon: `i-flagpack-${code}`,
      type: 'checkbox' as const,
      checked: locale.value === code,
      onSelect: () => navigateTo(switchLocalePath(code))
    }
  })
])

const languageSelected = ref(locale.value)

watch(locale, (code) => {
  languageSelected.value = code
})
</script>

<template>
  <UDropdownMenu
    v-if="compact"
    :items="dropdownItems"
    :content="{ align: 'end' }"
  >
    <UButton
      variant="ghost"
      color="neutral"
      size="sm"
      :icon="`i-flagpack-${locale}`"
      :aria-label="locale === 'br' ? 'Idioma: português' : 'Language: English'"
    >
      <span class="text-xs font-semibold tabular-nums">{{ localeCode }}</span>
    </UButton>
  </UDropdownMenu>

  <USelect
    v-else
    id="lang-switcher"
    v-model="languageSelected"
    :items="locales"
    value-key="code"
    label-key="name"
    name="language"
    :icon="`i-flagpack-${languageSelected}`"
    class="w-48"
    aria-label="Language"
    @change="() => navigateTo(switchLocalePath(languageSelected))"
  />
</template>
