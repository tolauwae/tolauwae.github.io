import type MarkdownIt from 'markdown-it'

export default function collapsibleSections(md: MarkdownIt): void {
  md.core.ruler.push('collapsible_sections', (state) => {
    const result: typeof state.tokens = []
    const sections: number[] = []
    const html = (content: string) => {
      const token = new state.Token('html_block', '', 0)
      token.content = content
      result.push(token)
    }
    const close = () => {
      sections.pop()
      html('</div></details>\n')
    }

    for (let index = 0; index < state.tokens.length; index++) {
      const token = state.tokens[index]
      if (token.type === 'footnote_block_open') {
        while (sections.length) close()
      }
      if (token.type === 'heading_open' && token.level === 0) {
        const level = Number(token.tag.slice(1))
        while (sections.length && sections[sections.length - 1] >= level) close()
        const classes = (token.attrGet('class') || '').split(/\s+/)
        if (level >= 2 && classes.includes('collapsible')) {
          const inline = state.tokens[index + 1]
          for (const child of inline.children || []) {
            const label = child.attrGet('aria-label')
            if (child.type === 'link_open' && label) child.attrSet('aria-label', label.replace(/\s*\{[^{}]*\}(?=")/, ''))
          }
          html(`<details class="essay-disclosure"${classes.includes('expanded') ? ' open' : ''}><summary class="essay-disclosure__summary">\n`)
          result.push(token, state.tokens[++index], state.tokens[++index])
          html('<span class="essay-disclosure__action underline-link"><span class="essay-disclosure__hint">read more</span>' +
            '<span class="essay-disclosure__hide">show less</span>' +
            '</span></summary><div class="essay-disclosure__body">\n')
          sections.push(level)
          continue
        }
      }
      result.push(token)
    }
    while (sections.length) close()
    state.tokens = result
  })
}
