<script setup lang="ts">
import { useClipboard } from '@vueuse/core'

const props = defineProps<{
  command: string
}>()

const { t } = useI18n({
  useScope: 'local'
})

const { copy, copied } = useClipboard({
  copiedDuring: 2000,
  legacy: true
})

const actionLabel = computed(() => (copied.value ? t('copied') : t('copy')))

async function onCopy() {
  try {
    await copy(props.command)
  } catch {
    // Clipboard indisponível ou negado — não interrompe a página.
  }
}
</script>

<template>
  <p class="mt-4 inline-flex max-w-full flex-wrap items-center gap-1 font-mono text-sm text-muted">
    <span class="break-all">{{ command }}</span>
    <UTooltip :text="actionLabel">
      <UButton
        type="button"
        variant="ghost"
        color="neutral"
        size="xs"
        class="shrink-0"
        :icon="copied ? 'i-lucide-check' : 'i-lucide-copy'"
        :aria-label="actionLabel"
        @click="onCopy"
      />
    </UTooltip>
    <span
      class="sr-only"
      aria-live="polite"
    >{{ copied ? t('copied') : '' }}</span>
  </p>
</template>

<i18n lang="json">
{
  "us": {
    "copy": "Copy command",
    "copied": "Copied"
  },
  "br": {
    "copy": "Copiar comando",
    "copied": "Copiado"
  }
}
</i18n>
