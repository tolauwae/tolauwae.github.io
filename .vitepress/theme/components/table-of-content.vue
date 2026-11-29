<script setup lang="ts">
import {useData} from "vitepress"
import { nextTick, onMounted, onUnmounted, ref, watch } from "vue"

const {page, site} = useData()
const activeSlug = ref("")
let headings: { slug: string; element: HTMLElement }[] = []
let scrollFrame = 0
let mounted = false

function updateActiveSection() {
  scrollFrame = 0
  const scrollPadding = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0
  const scrollOffset = typeof site.value.scrollOffset === "number" ? site.value.scrollOffset : 0
  const readingTop = Math.max(scrollPadding, scrollOffset)
  let currentSlug = ""
  const visibleHeadings = headings.filter(({ element }) => element.getClientRects().length > 0)
  for (const heading of visibleHeadings) {
    if (heading.element.getBoundingClientRect().top > readingTop + 1) break
    currentSlug = heading.slug
  }
  if (window.scrollY > 0 && window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 1) {
    currentSlug = visibleHeadings.at(-1)?.slug ?? ""
  }
  activeSlug.value = currentSlug
}

function scheduleUpdate() {
  if (!scrollFrame) scrollFrame = requestAnimationFrame(updateActiveSection)
}

async function collectHeadings() {
  await nextTick()
  if (!mounted) return
  headings = page.value.headers.flatMap(header => {
    const element = document.getElementById(header.slug)
    return element ? [{ slug: header.slug, element }] : []
  })
  scheduleUpdate()
}

onMounted(() => {
  mounted = true
  collectHeadings()
  window.addEventListener("scroll", scheduleUpdate, { passive: true })
  window.addEventListener("resize", scheduleUpdate)
  window.addEventListener("essay-disclosure-change", scheduleUpdate)
})
watch([() => page.value.relativePath, () => page.value.headers], collectHeadings)
onUnmounted(() => {
  mounted = false
  window.removeEventListener("scroll", scheduleUpdate)
  window.removeEventListener("resize", scheduleUpdate)
  window.removeEventListener("essay-disclosure-change", scheduleUpdate)
  cancelAnimationFrame(scrollFrame)
})
</script>

<template>
  <nav
    id="toc"
    aria-labelledby="toc-title"
  >
    <h2 id="toc-title">
      Contents
    </h2>
    <ul v-if="page.headers.length">
      <li
        v-for="header in page.headers"
        :key="header.slug"
      >
        <a
          class="toc__link"
          :class="{ 'toc__link--active': activeSlug === header.slug }"
          :href="header.link"
          :aria-current="activeSlug === header.slug ? 'location' : undefined"
        >{{ header.title }}</a>
      </li>
    </ul>
  </nav>
</template>

<style scoped>
#toc {
  position: sticky;
  top: calc(var(--navbar-height) + var(--reading-bar-height) + var(--space-6));
  align-self: start;
  box-sizing: border-box;
  max-height: calc(100dvh - var(--navbar-height) - var(--reading-bar-height) - var(--space-12));
  overflow-y: auto;
  padding: 0 var(--space-4) var(--space-8) 0;
  text-align: start;
  transition: top 220ms ease;
}

@media (prefers-reduced-motion: reduce) {
  #toc {
    transition: none;
  }
}

h2 {
  margin: 0 0 var(--space-2);
  font-family: var(--sans-serif);
  font-size: var(--font-size-toc-heading);
}

:deep(ul) {
  margin: 0;
  padding: 0 !important;
  list-style: none;
}

.toc__link {
  display: block;
  padding: var(--space-1) 0;
  color: var(--subtext);
  font-family: var(--sans-serif);
  font-size: var(--toc);
  line-height: 1.5;
  text-decoration: none;
  background-color: inherit;
  border: 0;
}

.toc__link:hover,
.toc__link:focus-visible {
  color: var(--text);
  text-decoration: none;
  background-color: inherit;
}

.toc__link--active {
  color: var(--text);
  font-weight: 600;
}
</style>
