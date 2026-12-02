import { defineConfig } from 'vitepress'
import figureReferences from './markdown/figure-references'
import marginNotes from './markdown/margin-notes'
import collapsibleSections from './markdown/collapsible-sections'

// https://vitepress.dev/reference/site-config
export default defineConfig({
  // Site name used in the page title, home header, navigation, and portrait description.
  title: "Tom Lauwaerts",
  description: "Personal website",
  transformPageData(pageData) {
    if (pageData.frontmatter.layout === "paper" && pageData.params?.title) {
      pageData.title = pageData.params.title
    }
  },
  markdown: {
    headers: true,
    // The theme uses a restrained palette: unlisted token scopes inherit black.
    theme: {
      light: {
        name: 'site-light',
        type: 'light',
        colors: { 'editor.foreground': '#000000', 'editor.background': '#ffffff' },
        tokenColors: [
          { scope: ['comment', 'punctuation.definition.comment', 'string.comment'], settings: { foreground: '#566b82' } },
          { scope: ['entity', 'entity.name', 'meta.diff.range'], settings: { foreground: '#26559b' } },
          { scope: ['entity.name.tag'], settings: { foreground: '#000000' } },
          { scope: ['keyword', 'storage', 'storage.type'], settings: { foreground: '#179299' } },
          { scope: ['storage.modifier.package', 'storage.modifier.import', 'storage.type.java'], settings: { foreground: '#000000' } },
        ],
      },
      dark: 'github-dark',
    },
    config(md) {
      md.use(figureReferences)
      md.use(marginNotes)
      md.use(collapsibleSections)
    },
  },
})
