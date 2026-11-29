import { defineConfig } from 'vitepress'
import figureReferences from './markdown/figure-references'
import marginNotes from './markdown/margin-notes'
import collapsibleSections from './markdown/collapsible-sections'

// https://vitepress.dev/reference/site-config
export default defineConfig({
  title: "tolauwae.github.io",
  description: "Personal website",
  markdown: {
    headers: true,
    config(md) {
      md.use(figureReferences)
      md.use(marginNotes)
      md.use(collapsibleSections)
    },
  },
})
