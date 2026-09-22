import type MarkdownIt from 'markdown-it'

const figurePattern = /<figure\b[^>]*\bid=(["'])(fig-[\w-]+)\1[^>]*>/i
const captionPattern = /<figcaption(\s[^>]*)?>/i

export default function figureReferences(md: MarkdownIt): void {
  md.core.ruler.after('inline', 'figure_references', (state) => {
    const figures = new Map<string, number>()

    for (const token of state.tokens) {
      if (token.type !== 'html_block') continue

      const match = token.content.match(figurePattern)
      if (!match) continue

      const id = match[2]
      if (figures.has(id)) throw new Error(`Duplicate figure id: ${id}`)

      const number = figures.size + 1
      if (!captionPattern.test(token.content)) {
        throw new Error(`Figure has no figcaption: ${id}`)
      }

      figures.set(id, number)
      token.content = token.content.replace(
        captionPattern,
        (tag) => `${tag}<strong>Figure ${number}.</strong> `,
      )
    }

    for (const token of state.tokens) {
      if (token.type !== 'inline' || !token.children) continue

      for (let index = 0; index < token.children.length; index += 1) {
        const child = token.children[index]
        if (child.type !== 'link_open') continue

        const href = child.attrGet('href')
        if (!href?.startsWith('#fig-')) continue

        const number = figures.get(href.slice(1))
        if (!number) throw new Error(`Unknown figure reference: ${href}`)

        const text = token.children[index + 1]
        const close = token.children[index + 2]
        if (text?.type !== 'text' || close?.type !== 'link_close') {
          throw new Error(`Figure reference must contain plain text: ${href}`)
        }

        text.content = `Figure ${number}`
      }
    }
  })
}
