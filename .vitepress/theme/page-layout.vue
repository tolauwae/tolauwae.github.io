<script setup lang="ts">
import {useData} from 'vitepress'
import {computed} from 'vue'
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
const footerBanner = computed(() => {
  if (frontmatter.value.home) return 'home'
  if (page.value.relativePath.startsWith('essays/')
    && !page.value.relativePath.endsWith('/index.md')
    && (frontmatter.value.layout === 'article' || frontmatter.value.article)) return 'essay'
  return undefined
})
</script>

<template>
  <div class="site-layout">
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

.site-layout:has(.article--reading) .navigation-surface {
  height: calc(var(--navbar-height) + var(--essay-bar-height));
}

@media (prefers-reduced-motion: reduce) {
  .navigation-surface {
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
