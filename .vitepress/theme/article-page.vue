<script setup lang="ts">
import { computed, nextTick, onMounted, onUnmounted, ref, watch } from "vue"
import { useData } from "vitepress"
import ArticleMeta from "./components/article-meta.vue"
import PageHeader from "./components/page-header.vue"
import TableOfContent from "./components/table-of-content.vue"
import { useMarginNoteLayout } from "./margin-note-layout"
import { useCollapsibleSections } from "./collapsible-sections"

const contentRef = useMarginNoteLayout()
useCollapsibleSections(contentRef)
const { frontmatter, page } = useData()
const articleRef = ref<HTMLElement | null>(null)
const showTitle = ref(false)
const title = computed(() => frontmatter.value.title || page.value.title)
let titleObserver: IntersectionObserver | undefined

async function observeTitle() {
  titleObserver?.disconnect()
  showTitle.value = false
  await nextTick()
  const header = articleRef.value?.querySelector(".page-header")
  const navbar = document.querySelector(".site-nav")
  if (!header || !navbar) return

  const navbarHeight = navbar.getBoundingClientRect().height
  titleObserver = new IntersectionObserver(([entry]) => {
    showTitle.value = entry.boundingClientRect.bottom <= (entry.rootBounds?.top ?? navbarHeight)
  }, { rootMargin: `-${navbarHeight}px 0px 0px 0px`, threshold: 0 })
  titleObserver.observe(header)
}

onMounted(observeTitle)
watch(() => page.value.relativePath, observeTitle)
onUnmounted(() => titleObserver?.disconnect())
</script>

<template>
  <article
    ref="articleRef"
    class="article"
    :class="{ 'article--reading': showTitle }"
  >
    <PageHeader />
    <div
      class="essay-bar"
      :class="{ 'essay-bar--visible': showTitle }"
      aria-hidden="true"
    >
      <div class="essay-bar__content">
        <span
          class="essay-bar__title"
          :title="title"
        >{{ title }}</span>
      </div>
    </div>
    <main class="article__main">
      <ArticleMeta />
      <section
        ref="contentRef"
        class="article__content content-grid"
      >
        <TableOfContent />
        <Content class="article__body content-grid-prose-and-notes" />
      </section>
    </main>
  </article>
</template>

<style scoped>
.article {
  --reading-bar-height: 0px;
}

.article--reading {
  --reading-bar-height: var(--essay-bar-height);
}

.essay-bar {
  position: fixed;
  inset: var(--navbar-height) 0 auto;
  z-index: 20;
  display: flex;
  align-items: center;
  box-sizing: border-box;
  height: var(--essay-bar-height);
  padding-inline: var(--space-6);
  color: var(--text);
  border-bottom: 1px solid var(--lines);
  visibility: hidden;
  opacity: 0;
  clip-path: inset(0 0 100%);
  pointer-events: none;
  transition: clip-path 220ms ease, opacity 220ms ease, visibility 220ms;
}

.essay-bar--visible {
  visibility: visible;
  opacity: 1;
  clip-path: inset(0);
}

.essay-bar__content {
  width: 100%;
  max-width: var(--page-max-width);
  min-width: 0;
  margin: 0 auto;
}

.essay-bar__title {
  display: block;
  overflow: hidden;
  font-family: var(--sans-serif);
  font-size: 0.875rem;
  font-weight: 500;
  white-space: nowrap;
  text-overflow: ellipsis;
}

@media (width <= 34rem) {
  .essay-bar {
    padding-inline: var(--space-4);
  }
}

@media (prefers-reduced-motion: reduce) {
  .essay-bar {
    transition: none;
  }
}

:deep(ul) {
  padding-left: var(--space-6);
}

:deep(li) {
  max-width: calc(var(--content-max-width) - var(--space-6));
}

.article__content {
  padding-top: var(--space-4);
}

.article__content #toc {
  grid-column: 1;
}

.article__body {
  line-height: 1.5;
}

.article__body :deep(:is(h2, h3, h4, h5, h6)) {
  font-family: var(--serif);
}

.article__body :deep(sup) {
  line-height: 0;
}

.article__body > :deep(div) {
  min-width: 0;
}

.article__body > :deep(div > :not(.margin-notes)) {
  max-width: var(--content-max-width);
  min-width: 0;
}

.article__body > :deep(div > p) {
  text-align: start;
}

.article__body > :deep(div > h2),
.article__body > :deep(div > h3) {
  margin-top: var(--space-10);
  margin-bottom: var(--space-4);
}

.article__body :deep(.essay-disclosure__summary > h2),
.article__body :deep(.essay-disclosure__summary > h3),
.article__body :deep(.essay-disclosure__body > h2),
.article__body :deep(.essay-disclosure__body > h3) {
  margin-top: var(--space-10);
  margin-bottom: var(--space-4);
}
.article__body :deep(.margin-notes) { margin-top: var(--space-8); }

.article__body :deep(.margin-notes__title) {
  margin: 0 0 var(--space-4);
}

.article__body :deep(.margin-note-group) {
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
  min-width: 0;
  margin-bottom: var(--space-4);
}
.article__body :deep(.margin-note-group[hidden]) { display: none; }
.article__body :deep(.footnote-backref) { display: inline; }

:deep(.footnote-ref a) {
  margin-left: 0.25rem;
}

.article__main {
  background-color: white;
  color: var(--text);
}

@media (width > 62rem) {
  .article__body > :deep(div) { position: relative; }

  .article__body :deep(.margin-notes__title) {
    position: absolute;
    width: 1px;
    height: 1px;
    padding: 0;
    margin: -1px;
    overflow: hidden;
    clip-path: inset(50%);
    white-space: nowrap;
    border: 0;
  }
  .article__body :deep(.margin-note-group) { padding-left: var(--space-4); }
  .article__body :deep(.footnote-backref) { display: none; }

  .article__body :deep(.margin-notes--measuring),
  .article__body :deep(.margin-notes--ready) {
    position: absolute; inset: 0 0 auto var(--content-max-width);
    width: var(--sidebar-max-width); margin-top: 0;
  }
  .article__body :deep(.margin-notes--measuring) { visibility: hidden; }

  .article__body :deep(.margin-notes--measuring .margin-note-group) {
    position: static; margin-bottom: var(--space-4);
  }

  .article__body :deep(.margin-notes--ready .margin-note-group) {
    position: absolute; top: var(--margin-note-top); right: 0; left: 0; margin-bottom: 0;
  }
}

@media (width <= 62rem) {
  .article__content #toc { display: none; }
}
</style>
