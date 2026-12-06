import { useRuntimeConfig } from '#imports'

const { public: publicConfig } = useRuntimeConfig()

export default defineSentryConfig({
  environment: publicConfig.env,
  release: `portifolio@${publicConfig.appVersion}`
})
