import { nextTick, onBeforeUnmount, onMounted, watch, type Ref } from "vue"
import { useRoute } from "vitepress"

export function useCollapsibleSections(contentRef: Ref<HTMLElement | null>) {
  const route = useRoute()
  let printStates: Map<HTMLDetailsElement, boolean> | undefined
  let mounted = false

  function reveal(hash: string, scroll: boolean) {
    if (!hash || !contentRef.value) return
    let id: string
    try { id = decodeURIComponent(hash.slice(1)) } catch { return }
    const target = document.getElementById(id)
    if (!target || !contentRef.value.contains(target)) return
    const group = target.closest<HTMLElement>(".margin-note-group[hidden]")
    const reference = group?.dataset.marginNoteRef ? document.getElementById(group.dataset.marginNoteRef) : null
    const ancestors: HTMLDetailsElement[] = []
    for (let element = (reference ?? target).parentElement; element; element = element.parentElement) {
      if (element instanceof HTMLDetailsElement && element.classList.contains("essay-disclosure")) ancestors.push(element)
      if (element === contentRef.value) break
    }
    for (const details of ancestors.reverse()) details.open = true
    if ((scroll && ancestors.length) || (group && reference)) {
      requestAnimationFrame(() => requestAnimationFrame(() => target.scrollIntoView()))
    }
  }

  function onClick(event: MouseEvent) {
    const link = event.target instanceof Element ? event.target.closest<HTMLAnchorElement>("a[href]") : null
    if (!link) return
    const url = new URL(link.href, location.href)
    if (url.origin !== location.origin || url.pathname !== location.pathname || url.search !== location.search) return
    reveal(url.hash, false)
  }

  function onHashChange() { reveal(location.hash, true) }
  function beforePrint() {
    if (printStates) return
    printStates = new Map()
    contentRef.value?.querySelectorAll<HTMLDetailsElement>("details.essay-disclosure").forEach((details) => {
      printStates?.set(details, details.open)
      details.open = true
    })
    window.dispatchEvent(new Event("essay-disclosure-print"))
  }
  function afterPrint() {
    printStates?.forEach((open, details) => { details.open = open })
    printStates = undefined
    window.dispatchEvent(new Event("essay-disclosure-change"))
  }
  function onToggle(event: Event) {
    if (event.target instanceof HTMLDetailsElement && event.target.classList.contains("essay-disclosure")) {
      window.dispatchEvent(new Event("essay-disclosure-change"))
    }
  }
  async function onRoute() {
    await nextTick()
    if (mounted) reveal(location.hash, true)
  }

  watch(() => route.path, onRoute)
  onMounted(() => {
    mounted = true
    document.addEventListener("click", onClick, true)
    contentRef.value?.addEventListener("toggle", onToggle, true)
    window.addEventListener("hashchange", onHashChange)
    window.addEventListener("beforeprint", beforePrint)
    window.addEventListener("afterprint", afterPrint)
    void onRoute()
  })
  onBeforeUnmount(() => {
    mounted = false
    document.removeEventListener("click", onClick, true)
    contentRef.value?.removeEventListener("toggle", onToggle, true)
    window.removeEventListener("hashchange", onHashChange)
    window.removeEventListener("beforeprint", beforePrint)
    window.removeEventListener("afterprint", afterPrint)
  })
}
