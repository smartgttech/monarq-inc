/**
 * Plugin SEO : génère automatiquement og:title, og:description (et équivalents Twitter)
 * à partir du <title> et de la meta description de chaque page.
 * Avant : seules les fiches produit avaient og:title / og:description → aperçus de partage vides ailleurs.
 */
import { InferSeoMetaPlugin } from 'unhead/plugins'

export default defineNuxtPlugin(() => {
  const head = injectHead()
  head.use(InferSeoMetaPlugin({ ogTitle: (title: string) => title.replace(/ — MONARQ$/, '') + ' — MONARQ' }))
})
