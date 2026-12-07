export const NPM_DOWNLOAD_PACKAGES = ['nuxt-yup', 'nuxt-zod'] as const

export type NpmDownloadPackage = (typeof NPM_DOWNLOAD_PACKAGES)[number]

const NPM_PACKAGE_ALLOWLIST = new Set<string>(NPM_DOWNLOAD_PACKAGES)

export function isAllowedNpmPackage(pkg: string): pkg is NpmDownloadPackage {
  return NPM_PACKAGE_ALLOWLIST.has(pkg)
}

const MAX_WINDOW_MONTHS = 18

function formatNpmDate(date: Date): string {
  return date.toISOString().slice(0, 10)
}

function addMonths(date: Date, months: number): Date {
  const next = new Date(date)
  next.setMonth(next.getMonth() + months)
  return next
}

function addDays(date: Date, days: number): Date {
  const next = new Date(date)
  next.setUTCDate(next.getUTCDate() + days)
  return next
}

/** Splits [created, until] into npm downloads API windows of at most 18 months. */
export function buildNpmDownloadWindows(
  createdIso: string,
  until: Date = new Date()
): Array<{ start: string, end: string }> {
  const created = new Date(createdIso)
  if (Number.isNaN(created.getTime())) {
    throw new Error('Invalid package creation date')
  }

  const windows: Array<{ start: string, end: string }> = []
  let cursor = new Date(created)

  while (cursor <= until) {
    let windowEnd = addMonths(cursor, MAX_WINDOW_MONTHS)
    if (windowEnd > until) {
      windowEnd = new Date(until)
    }

    windows.push({
      start: formatNpmDate(cursor),
      end: formatNpmDate(windowEnd)
    })

    if (windowEnd >= until) {
      break
    }

    cursor = addDays(windowEnd, 1)
  }

  return windows
}

type RegistryMetadata = {
  time?: {
    created?: string
  }
}

type PointDownloadsResponse = {
  downloads: number
}

export type NpmFetch = typeof fetch

async function fetchPackageCreatedAt(
  pkg: string,
  fetchFn: NpmFetch
): Promise<string> {
  const response = await fetchFn(`https://registry.npmjs.org/${pkg}`)
  if (!response.ok) {
    throw new Error(`npm registry error: ${response.status}`)
  }

  const metadata = (await response.json()) as RegistryMetadata
  const created = metadata.time?.created
  if (!created) {
    throw new Error('npm registry missing time.created')
  }

  return created
}

async function fetchDownloadsForWindow(
  pkg: string,
  start: string,
  end: string,
  fetchFn: NpmFetch
): Promise<number> {
  const url = `https://api.npmjs.org/downloads/point/${start}:${end}/${pkg}`
  const response = await fetchFn(url)
  if (!response.ok) {
    throw new Error(`npm downloads error: ${response.status}`)
  }

  const data = (await response.json()) as PointDownloadsResponse
  return data.downloads ?? 0
}

export async function fetchTotalNpmDownloads(
  pkg: NpmDownloadPackage,
  fetchFn: NpmFetch = globalThis.fetch
): Promise<number> {
  const created = await fetchPackageCreatedAt(pkg, fetchFn)
  const windows = buildNpmDownloadWindows(created)

  let total = 0
  for (const window of windows) {
    total += await fetchDownloadsForWindow(pkg, window.start, window.end, fetchFn)
  }

  return total
}
