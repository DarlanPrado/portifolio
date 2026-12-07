export default defineCachedEventHandler(async (event) => {
  const pkg = getRouterParam(event, 'pkg')

  if (!pkg || !isAllowedNpmPackage(pkg)) {
    throw createError({
      statusCode: 404,
      statusMessage: 'Package not found'
    })
  }

  const total = await fetchTotalNpmDownloads(pkg)
  return { total }
}, {
  maxAge: 86_400,
  swr: true,
  name: 'npm-downloads',
  getKey: event => getRouterParam(event, 'pkg') ?? 'unknown'
})
