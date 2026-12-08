<script setup lang="ts">
const { t } = useI18n({ useScope: 'local' })

const { isDark, toggleFromClick, lightIcon, darkIcon } = useAnimatedColorModeToggle()

const ariaLabel = computed(() =>
  isDark.value ? t('switchToLight') : t('switchToDark')
)
</script>

<template>
  <UButton
    color="neutral"
    variant="ghost"
    size="sm"
    square
    :aria-label="ariaLabel"
    :class="{ 'is-dark': isDark }"
    class="app-color-mode-btn"
    @click="toggleFromClick"
  >
    <span
      class="app-color-mode-btn__icons"
      aria-hidden="true"
    >
      <UIcon
        :name="lightIcon"
        class="app-color-mode-btn__icon app-color-mode-btn__icon--light"
      />
      <UIcon
        :name="darkIcon"
        class="app-color-mode-btn__icon app-color-mode-btn__icon--dark"
      />
    </span>
  </UButton>
</template>

<i18n lang="json">
{
  "us": {
    "switchToDark": "Switch to dark mode",
    "switchToLight": "Switch to light mode"
  },
  "br": {
    "switchToDark": "Mudar para modo escuro",
    "switchToLight": "Mudar para modo claro"
  }
}
</i18n>

<style scoped>
.app-color-mode-btn__icons {
  position: relative;
  display: inline-flex;
  width: 1.25rem;
  height: 1.25rem;
  align-items: center;
  justify-content: center;
}

.app-color-mode-btn__icon {
  position: absolute;
  width: 1.25rem;
  height: 1.25rem;
  transform-origin: center;
  transition:
    opacity 0.45s cubic-bezier(0.4, 0, 0.2, 1),
    transform 0.45s cubic-bezier(0.4, 0, 0.2, 1);
}

.app-color-mode-btn__icon--light {
  opacity: 1;
  transform: rotate(0deg) scale(1);
}

.app-color-mode-btn__icon--dark {
  opacity: 0;
  transform: rotate(90deg) scale(0);
}

.app-color-mode-btn.is-dark .app-color-mode-btn__icon--light {
  opacity: 0;
  transform: rotate(-90deg) scale(0);
}

.app-color-mode-btn.is-dark .app-color-mode-btn__icon--dark {
  opacity: 1;
  transform: rotate(0deg) scale(1);
}

@media (prefers-reduced-motion: reduce) {
  .app-color-mode-btn__icon {
    transition: none;
  }
}
</style>
