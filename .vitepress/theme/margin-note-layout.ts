import { nextTick, onBeforeUnmount, onMounted, ref, watch } from "vue"
import { useRoute } from "vitepress"

export function useMarginNoteLayout() {
  const contentRef = ref<HTMLElement | null>(null)
  const route = useRoute()
  let layoutFrame: number | undefined
  let resizeObserver: ResizeObserver | undefined
  let isMounted = false

  function resetMarginNoteLayout(): void {
    const content = contentRef.value
    if (!content) return
    const body = content.querySelector<HTMLElement>(".article__body")
    const markdown = body?.querySelector<HTMLElement>(":scope > div")
    if (markdown) markdown.style.removeProperty("min-height")
    body?.querySelectorAll<HTMLElement>(".margin-notes").forEach((notes) => {
      notes.classList.remove("margin-notes--ready", "margin-notes--measuring")
      notes.querySelectorAll<HTMLElement>(".margin-note-group").forEach((group) => {
        group.style.removeProperty("--margin-note-top")
      })
    })
  }

  function getSpacing(markdown: HTMLElement): number {
    const probe = document.createElement("span")
    probe.style.cssText = "position:absolute; visibility:hidden; height:var(--space-4); width:0"
    markdown.append(probe)
    const spacing = probe.getBoundingClientRect().height
    probe.remove()
    return spacing
  }

  function layoutMarginNotes(): void {
    if (!isMounted) return
    const content = contentRef.value
    const body = content?.querySelector<HTMLElement>(".article__body")
    const markdown = body?.querySelector<HTMLElement>(":scope > div")
    const notes = body?.querySelector<HTMLElement>(":scope > div > .margin-notes")
    if (!content || !body || !markdown || !notes) return
    const groups = Array.from(notes.querySelectorAll<HTMLElement>(":scope > .margin-note-group"))
    const layoutMode = getComputedStyle(content).getPropertyValue("--margin-note-layout").trim()
    if (layoutMode !== "sidebar") {
      notes.hidden = false
      for (const group of groups) {
        group.hidden = false
        group.classList.remove("margin-note-group--revealed")
      }
      resetMarginNoteLayout()
      return
    }
    const references = new Map<HTMLElement, HTMLElement[]>()
    const noteAnchors = Array.from(content.querySelectorAll<HTMLElement>(".footnote-ref a[id]"))
    for (const group of groups) {
      const referenceId = group.dataset.marginNoteRef
      const anchors = noteAnchors
        .filter((anchor) => referenceId && (anchor.id === referenceId || anchor.id.startsWith(`${referenceId}:`)))
      const visible = anchors.filter((anchor) => {
        for (let ancestor = anchor.parentElement; ancestor && ancestor !== content; ancestor = ancestor.parentElement) {
          if (ancestor instanceof HTMLDetailsElement && !ancestor.open && !ancestor.querySelector(":scope > summary")?.contains(anchor)) return false
        }
        return anchor.getClientRects().length > 0
      })
      references.set(group, visible)
      const wasHidden = group.hidden
      group.hidden = anchors.length > 0 && visible.length === 0
      if (group.hidden) group.classList.remove("margin-note-group--revealed")
      else if (wasHidden) group.classList.add("margin-note-group--revealed")
    }
    notes.hidden = groups.length > 0 && groups.every((group) => group.hidden)
    if (notes.hidden) {
      resetMarginNoteLayout()
      return
    }
    resetMarginNoteLayout()
    notes.classList.add("margin-notes--measuring")
    void notes.offsetHeight

    const markdownRect = markdown.getBoundingClientRect()
    const spacing = getSpacing(markdown)
    let previousBottom = 0
    const offsets: Array<[HTMLElement, number]> = []

    for (const group of groups) {
      if (group.hidden) continue
      const anchor = references.get(group)?.[0]
      if (!anchor || !content.contains(anchor)) {
        notes.classList.remove("margin-notes--measuring")
        return
      }
      const paragraph = anchor.closest<HTMLElement>("p")
      const anchorTop = (paragraph ?? anchor).getBoundingClientRect().top - markdownRect.top
      const top = Math.max(anchorTop, previousBottom + spacing)
      offsets.push([group, top])
      previousBottom = top + group.getBoundingClientRect().height
    }

    const proseBottom = Math.max(0, ...Array.from(markdown.children)
      .filter((child): child is HTMLElement => child instanceof HTMLElement && !child.classList.contains("margin-notes"))
      .map((child) => child.getBoundingClientRect().bottom - markdownRect.top))
    if (previousBottom > proseBottom) markdown.style.minHeight = `${previousBottom}px`
    for (const [group, top] of offsets) group.style.setProperty("--margin-note-top", `${top}px`)
    notes.classList.remove("margin-notes--measuring")
    notes.classList.add("margin-notes--ready")
  }

  function scheduleMarginNoteLayout(): void {
    if (layoutFrame !== undefined) return
    layoutFrame = requestAnimationFrame(() => {
      layoutFrame = undefined
      void nextTick(layoutMarginNotes)
    })
  }

  watch(() => route.path, () => {
    resetMarginNoteLayout()
    scheduleMarginNoteLayout()
  })

  onMounted(() => {
    isMounted = true
    window.addEventListener("essay-disclosure-change", scheduleMarginNoteLayout)
    window.addEventListener("essay-disclosure-print", layoutMarginNotes)
    window.addEventListener("resize", scheduleMarginNoteLayout)
    resizeObserver = new ResizeObserver(scheduleMarginNoteLayout)
    if (contentRef.value) {
      resizeObserver.observe(contentRef.value)
      const body = contentRef.value.querySelector<HTMLElement>(".article__body")
      const markdown = body?.querySelector<HTMLElement>(":scope > div")
      const notes = body?.querySelector<HTMLElement>(":scope > div > .margin-notes")
      if (markdown) resizeObserver.observe(markdown)
      if (notes) resizeObserver.observe(notes)
    }
    scheduleMarginNoteLayout()
  })

  onBeforeUnmount(() => {
    isMounted = false
    resizeObserver?.disconnect()
    window.removeEventListener("essay-disclosure-change", scheduleMarginNoteLayout)
    window.removeEventListener("essay-disclosure-print", layoutMarginNotes)
    window.removeEventListener("resize", scheduleMarginNoteLayout)
    if (layoutFrame !== undefined) cancelAnimationFrame(layoutFrame)
    layoutFrame = undefined
  })

  return contentRef
}
