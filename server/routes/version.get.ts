export default defineEventHandler(() => {
  const config = useRuntimeConfig()

  return {
    version: config.public.appVersion,
    commit: config.public.commitSha,
    env: config.public.env,
    builtAt: config.public.builtAt
  }
})
