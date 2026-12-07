import { describe, expect, it, vi } from 'vitest'

import {
  buildNpmDownloadWindows,
  fetchTotalNpmDownloads
} from './npmDownloads'

describe('buildNpmDownloadWindows', () => {
  it('splits a long range into windows of at most 18 months', () => {
    const until = new Date('2026-06-15T12:00:00.000Z')
    const windows = buildNpmDownloadWindows('2020-01-01T00:00:00.000Z', until)

    expect(windows.length).toBeGreaterThan(1)
    expect(windows[0]).toEqual({ start: '2020-01-01', end: '2021-07-01' })
    expect(windows.at(-1)?.end).toBe('2026-06-15')
  })

  it('uses a single window when the range is shorter than 18 months', () => {
    const until = new Date('2024-06-01T00:00:00.000Z')
    const windows = buildNpmDownloadWindows('2024-01-15T00:00:00.000Z', until)

    expect(windows).toEqual([{ start: '2024-01-15', end: '2024-06-01' }])
  })
})

describe('fetchTotalNpmDownloads', () => {
  it('sums downloads across all windows', async () => {
    vi.useFakeTimers()
    vi.setSystemTime(new Date('2021-08-01T00:00:00.000Z'))

    const fetchMock = vi.fn(async (input: RequestInfo | URL) => {
      const url = String(input)

      if (url.includes('registry.npmjs.org/nuxt-zod')) {
        return new Response(
          JSON.stringify({ time: { created: '2020-01-01T00:00:00.000Z' } }),
          { status: 200 }
        )
      }

      if (url.includes('downloads/point/2020-01-01:2021-07-01/nuxt-zod')) {
        return new Response(JSON.stringify({ downloads: 10 }), { status: 200 })
      }

      if (url.includes('downloads/point/2021-07-02:')) {
        return new Response(JSON.stringify({ downloads: 5 }), { status: 200 })
      }

      return new Response('not found', { status: 404 })
    })

    const total = await fetchTotalNpmDownloads('nuxt-zod', fetchMock as typeof fetch)

    expect(total).toBe(15)
    expect(fetchMock.mock.calls.some(call => String(call[0]).includes('registry.npmjs.org'))).toBe(true)
    expect(fetchMock.mock.calls.filter(call => String(call[0]).includes('downloads/point')).length).toBe(2)

    vi.useRealTimers()
  })
})
