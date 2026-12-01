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
import PapersOverview from './papers-overview.vue'
import PaperPage from './paper-page.vue'

// https://vitepress.dev/reference/runtime-api#usedata
const {frontmatter, page} = useData()
const homeNavProgress = ref(0)
const exploreHeight = ref(0)
const homeTitleTransform = ref('none')
let scrollFrame = 0

const clamp = (value: number) => Math.max(0, Math.min(1, value))

function updateHomeTransition() {
  scrollFrame = 0
  if (!frontmatter.value.home) return
  const title = document.querySelector<HTMLElement>('.home__intro h1')
  const intro = document.querySelector<HTMLElement>('.home__intro')
  const brand = document.querySelector<HTMLElement>('.site-nav__name')
  if (!title || !intro || !brand) return

  const titleTop = intro.getBoundingClientRect().top + parseFloat(getComputedStyle(title).marginTop)
  const targetTop = brand.getBoundingClientRect().top
  const distance = Math.max(1, titleTop + window.scrollY - targetTop)
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  let titleProgress = clamp(window.scrollY / distance)
  if (reducedMotion) {
    titleProgress = Number(titleProgress >= 1)
  }
  const scale = parseFloat(getComputedStyle(brand).fontSize) / parseFloat(getComputedStyle(title).fontSize)
  const shift = brand.getBoundingClientRect().left - intro.getBoundingClientRect().left
  homeTitleTransform.value = `translateX(${shift * titleProgress}px) scale(${1 + (scale - 1) * titleProgress})`
  homeNavProgress.value = titleProgress
}

function scheduleHomeTransition() {
  if (!frontmatter.value.home) return
  if (!scrollFrame) scrollFrame = requestAnimationFrame(updateHomeTransition)
}

async function refreshHomeTransition() {
  homeNavProgress.value = 0
  homeTitleTransform.value = 'none'
  await nextTick()
  scheduleHomeTransition()
}

onMounted(() => {
  window.addEventListener('scroll', scheduleHomeTransition, {passive: true})
  window.addEventListener('resize', scheduleHomeTransition)
  refreshHomeTransition()
})
watch(() => page.value.relativePath, refreshHomeTransition)
onUnmounted(() => {
  window.removeEventListener('scroll', scheduleHomeTransition)
  window.removeEventListener('resize', scheduleHomeTransition)
  cancelAnimationFrame(scrollFrame)
})

const footerBanner = computed(() => {
  if (frontmatter.value.home) return 'home'
  if (frontmatter.value.layout === 'article' || frontmatter.value.article) return 'essay'
  return undefined
})
</script>

<template>
  <div
    class="site-layout"
    :class="{ 'site-layout--home': frontmatter.home, 'site-layout--nav-visible': homeNavProgress > 0, 'site-layout--exploring': exploreHeight > 0 }"
    :style="frontmatter.home ? { '--home-nav-progress': homeNavProgress, '--home-title-opacity': clamp((1 - homeNavProgress) * 4), '--home-brand-opacity': clamp((homeNavProgress - 0.75) * 4), '--home-title-transform': homeTitleTransform } : undefined"
  >
    <div
      class="explore-backdrop glass glass--navigation"
      aria-hidden="true"
    />
    <div
      class="navigation-surface"
      aria-hidden="true"
      :style="exploreHeight ? { height: `calc(var(--navbar-height) + ${exploreHeight}px)` } : undefined"
    />
    <SiteNavbar
      :inert="frontmatter.home && homeNavProgress < 1"
      @explore-height="exploreHeight = $event"
    />

    <main>
      <section v-if="page.isNotFound">
        <PageHeader variant="overview">
          <h1>Page not found</h1>
          <p>The page you’re looking for doesn’t exist.</p>
        </PageHeader>
      </section>
      <HomePage v-else-if="frontmatter.home" />
      <PresentationsOverview v-else-if="frontmatter.layout === 'presentations-overview'" />
      <PresentationPage v-else-if="frontmatter.layout === 'presentation'" />
      <PapersOverview v-else-if="frontmatter.layout === 'papers-overview'" />
      <PaperPage v-else-if="frontmatter.layout === 'paper'" />
      <div v-else-if="frontmatter.layout === 'essays-overview'">
        <OverviewPage />
      </div>
      <div v-else-if="frontmatter.layout === 'article' || frontmatter.article">
        <ArticlePage />
      </div>
      <section v-else>
        <PageHeader variant="overview" />
        <Content class="page-content page-container" />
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
  background: white;
  border: 0;
  pointer-events: none;
  transition: height 260ms ease;
}

.explore-backdrop {
  position: fixed;
  inset: 0;
  z-index: 18;
  backdrop-filter: blur(13.6px);
  border: 0;
  visibility: hidden;
  opacity: 0;
  pointer-events: none;
  transition: opacity 220ms ease, visibility 220ms;
}

.site-layout--exploring .explore-backdrop {
  visibility: visible;
  opacity: 1;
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
  transition: none;
}

.site-layout--home .navigation-surface { transition: height 220ms ease; }

.site-layout--home.site-layout--nav-visible :deep(.site-nav),
.site-layout--home.site-layout--nav-visible .navigation-surface {
  visibility: visible;
  opacity: var(--home-nav-progress);
  clip-path: inset(0);
}

.site-layout--home.site-layout--nav-visible :deep(.site-nav) {
  clip-path: none;
  pointer-events: auto;
}

.site-layout--home :deep(.site-nav__brand) { opacity: var(--home-brand-opacity); }

.site-layout--home :deep(.home__intro h1) {
  transform: var(--home-title-transform);
  transform-origin: top left;
  opacity: var(--home-title-opacity);
}

.site-layout:has(.article--reading) .navigation-surface {
  height: calc(var(--navbar-height) + var(--essay-bar-height));
}

.site-layout--exploring :deep(.secondary-bar) { visibility: hidden; }

@media (prefers-reduced-motion: reduce) {
  .navigation-surface,
  .explore-backdrop,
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
