<script setup>
const { locale, locales } = useI18n()
const availableLocales = locales
const switchLocalePath = useSwitchLocalePath()
const languageSelected = ref(locale.value)

watch(locale, (code) => {
  languageSelected.value = code
})
</script>

<template>
  <USelect
    id="lang-switcher"
    v-model="languageSelected"
    :items="availableLocales"
    value-key="code"
    label-key="name"
    name="language"
    :icon="`i-flagpack-${languageSelected}`"
    class="w-48"
    aria-label="Language"
    @change="() => navigateTo(switchLocalePath(languageSelected))"
  />
</template>
