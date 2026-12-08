/** Locales em que o widget VLibras deve estar ativo (apenas português BR). */
export function shouldEnableVlibras(locale: string): boolean {
  return locale === 'br'
}
