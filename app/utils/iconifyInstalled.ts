import { readFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { dirname, join } from 'node:path'

/** Coleções instaladas localmente (espelha descoberta do Nuxt Icon). */
export const INSTALLED_ICONIFY_COLLECTIONS = [
  'simple-icons',
  'flagpack',
  'devicon',
  'logos',
  'lucide'
] as const

const COLLECTION_PACKAGES: Record<string, string> = {
  'simple-icons': '@iconify-json/simple-icons',
  'flagpack': '@iconify-json/flagpack',
  'devicon': '@iconify-json/devicon',
  'logos': '@iconify-json/logos',
  'lucide': '@iconify-json/lucide'
}

type IconifyCollectionJson = {
  icons: Record<string, unknown>
  aliases?: Record<string, { parent: string }>
}

const require = createRequire(import.meta.url)

const collectionCache = new Map<string, IconifyCollectionJson>()

function loadCollection(collection: string): IconifyCollectionJson {
  const cached = collectionCache.get(collection)
  if (cached) return cached

  const pkg = COLLECTION_PACKAGES[collection]
  if (!pkg) {
    throw new Error(`Coleção Iconify não mapeada: ${collection}`)
  }

  const pkgJsonPath = require.resolve(`${pkg}/package.json`)
  const iconsPath = join(dirname(pkgJsonPath), 'icons.json')
  const data = JSON.parse(readFileSync(iconsPath, 'utf8')) as IconifyCollectionJson
  collectionCache.set(collection, data)
  return data
}

/** Converte classe Nuxt UI (`i-logos-vue`) em coleção + nome do ícone. */
export function parseIconifyClass(
  iconName: string
): { collection: string, name: string } | null {
  if (!iconName.startsWith('i-')) return null
  const rest = iconName.slice(2)
  const ordered = [...INSTALLED_ICONIFY_COLLECTIONS].sort(
    (a, b) => b.length - a.length
  )
  for (const collection of ordered) {
    const prefix = `${collection}-`
    if (rest.startsWith(prefix)) {
      return { collection, name: rest.slice(prefix.length) }
    }
  }
  return null
}

/** Verifica se o ícone existe na coleção instalada (ícone base ou alias). */
export function iconExistsInInstalledCollection(iconName: string): boolean {
  const parsed = parseIconifyClass(iconName)
  if (!parsed) return false

  if (!INSTALLED_ICONIFY_COLLECTIONS.includes(
    parsed.collection as (typeof INSTALLED_ICONIFY_COLLECTIONS)[number]
  )) {
    return false
  }

  try {
    const data = loadCollection(parsed.collection)
    if (data.icons[parsed.name]) return true
    if (data.aliases?.[parsed.name]) return true
    return false
  } catch {
    return false
  }
}

/** Lista ícones inválidos para mensagens de teste/CI. */
export function findMissingInstalledIcons(
  iconNames: Iterable<string>
): Array<{ icon: string, reason: string }> {
  const missing: Array<{ icon: string, reason: string }> = []
  for (const icon of iconNames) {
    if (!icon) continue
    const parsed = parseIconifyClass(icon)
    if (!parsed) {
      missing.push({ icon, reason: 'formato de classe inválido' })
      continue
    }
    if (!iconExistsInInstalledCollection(icon)) {
      missing.push({
        icon,
        reason: `ausente em ${parsed.collection}/${parsed.name}`
      })
    }
  }
  return missing
}
