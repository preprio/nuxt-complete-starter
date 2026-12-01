// Whether this deployment runs in Prepr preview mode (NUXT_PREPR_ENV=preview).
// preprEnv is server-only runtime config, so it is read on the server and
// useState sends the result to the browser in the Nuxt payload. Server and
// browser then agree, which live preview needs to hydrate the page.
export function usePreprPreview() {
  return useState('prepr-preview', () => useRuntimeConfig().preprEnv === 'preview')
}
