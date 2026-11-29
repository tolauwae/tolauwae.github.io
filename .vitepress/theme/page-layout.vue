<script setup lang="ts">
import {useData} from 'vitepress'
import {computed, nextTick, onMounted, onUnmounted, ref, watch} from 'vue'
import SiteNavbar from './components/site-navbar.vue'
import SiteFooter from './components/site-footer.vue'
import FooterBanner from './components/footer-banner.vue'
import ArticlePage from './article-page.vue'
import HomePage from './home-page.vue'
import OverviewPage from './overview-page.vue'
import PageHeader from './components/page-header.vue'
import PresentationPage from './presentation-page.vue'
import PresentationsOverview from './presentations-overview.vue'

// https://vitepress.dev/reference/runtime-api#usedata
const {frontmatter, page} = useData()
const showHomeNavigation = ref(false)
let headerObserver: IntersectionObserver | undefined
let observationVersion = 0

async function observeHomeHeader() {
  const version = ++observationVersion
  headerObserver?.disconnect()
  showHomeNavigation.value = false
  if (!frontmatter.value.home) return
  await nextTick()
  if (version !== observationVersion) return
  const header = document.querySelector('.home .page-header')
  if (!header) return
  headerObserver = new IntersectionObserver(([entry]) => {
    showHomeNavigation.value = entry.boundingClientRect.bottom <= 0
  }, {threshold: 0})
  headerObserver.observe(header)
}

onMounted(observeHomeHeader)
watch(() => page.value.relativePath, observeHomeHeader)
onUnmounted(() => {
  observationVersion++
  headerObserver?.disconnect()
})

const footerBanner = computed(() => {
  if (frontmatter.value.home) return 'home'
  if (page.value.relativePath.startsWith('essays/')
    && !page.value.relativePath.endsWith('/index.md')
    && (frontmatter.value.layout === 'article' || frontmatter.value.article)) return 'essay'
  return undefined
})
</script>

<template>
  <div
    class="site-layout"
    :class="{ 'site-layout--home': frontmatter.home, 'site-layout--nav-visible': showHomeNavigation }"
  >
    <div
      class="navigation-surface glass glass--navigation"
      aria-hidden="true"
    />
    <SiteNavbar />

    <main>
      <HomePage v-if="frontmatter.home" />
      <PresentationsOverview v-else-if="page.relativePath === 'presentations/index.md'" />
      <PresentationPage v-else-if="frontmatter.layout === 'presentation'" />
      <div v-else-if="page.relativePath.endsWith('/index.md')">
        <OverviewPage />
      </div>
      <div v-else-if="frontmatter.layout === 'article' || frontmatter.article">
        <ArticlePage />
      </div>
      <section v-else>
        <PageHeader variant="overview" />
        <Content class="page-content prose-container" />
      </section>
    </main>

    <FooterBanner
      v-if="footerBanner"
      :variant="footerBanner"
    />
    <SiteFooter :class="{ 'site-footer--joined': footerBanner }" />
  </div>
</template>

<style scoped>
.site-layout {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}

.navigation-surface {
  position: fixed;
  inset: 0 0 auto;
  z-index: 19;
  height: var(--navbar-height);
  border: 0;
  pointer-events: none;
  transition: height 220ms ease;
}

.site-layout--home :deep(.site-nav) {
  position: fixed;
  inset: 0 0 auto;
}

.site-layout--home :deep(.site-nav),
.site-layout--home .navigation-surface {
  visibility: hidden;
  opacity: 0;
  clip-path: inset(0 0 100%);
  pointer-events: none;
  transition: clip-path 220ms ease, opacity 220ms ease, visibility 220ms;
}

.site-layout--home.site-layout--nav-visible :deep(.site-nav),
.site-layout--home.site-layout--nav-visible .navigation-surface {
  visibility: visible;
  opacity: 1;
  clip-path: inset(0);
}

.site-layout--home.site-layout--nav-visible :deep(.site-nav) { pointer-events: auto; }

.site-layout:has(.article--reading) .navigation-surface {
  height: calc(var(--navbar-height) + var(--essay-bar-height));
}

@media (prefers-reduced-motion: reduce) {
  .navigation-surface,
  .site-layout--home :deep(.site-nav),
  .site-layout--home .navigation-surface {
    transition: none;
  }
}

main {
  flex: 1;
}

.page-content {
  padding-block: var(--space-12);
  line-height: 1.5;
}
</style>
