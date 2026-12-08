import { renderLlmsTxt } from '~/utils/siteLlmsBrContent'

export default defineEventHandler((event) => {
  setHeader(event, 'content-type', 'text/plain; charset=utf-8')
  return renderLlmsTxt({ full: true })
})
