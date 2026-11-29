<script setup lang="ts">
import {ref} from "vue"
import EssayList from "./components/essay-list.vue"
import PageHeader from "./components/page-header.vue"
import ArrowLink from "./components/arrow-link.vue"
import SelectedPresentations from "./components/selected-presentations.vue"
import ResearchIntroduction from "./components/research-introduction.vue"
import ArrowIcon from "./components/arrow-icon.vue"
import PaperList from "./components/paper-list.vue"

const quickLinks = [
  {title: "Contact", href: "mailto:tom.lauwaerts@vub.be", description: "Get in touch by email."},
  {title: "Essays", href: "/essays/", description: "Writing on technology, research, and ideas."},
  {title: "Presentations", href: "/presentations/", description: "Talks and slides from conferences and events."},
  {title: "Papers", href: "https://scholar.google.com/citations?user=uHdt08sAAAAJ&hl=en&oi=ao", description: "Research papers and publications on Google Scholar."},
  {title: "Projects", href: "https://github.com/tolauwae", description: "Explore projects and code on GitHub."},
]

const linksCarousel = ref<HTMLElement | null>(null)
const activeLink = ref(0)

function updateActiveLink() {
  const carousel = linksCarousel.value
  if (!carousel) return
  const left = carousel.getBoundingClientRect().left
  const items = Array.from(carousel.querySelectorAll("li"))
  activeLink.value = items.reduce((nearest, item, index) =>
    Math.abs(item.getBoundingClientRect().left - left) < Math.abs(items[nearest].getBoundingClientRect().left - left) ? index : nearest, 0)
}

function moveLink(direction: number) {
  const carousel = linksCarousel.value
  const index = Math.max(0, Math.min(quickLinks.length - 1, activeLink.value + direction))
  const item = carousel?.querySelectorAll("li")[index]
  if (!carousel || !item) return
  const left = carousel.scrollLeft + item.getBoundingClientRect().left - carousel.getBoundingClientRect().left
  activeLink.value = index
  carousel.scrollTo({left, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth"})
}
</script>

<template>
  <section class="home">
    <PageHeader variant="overview">
      <div class="home__intro">
        <h1>Tom Lauwaerts</h1>
      </div>
    </PageHeader>

    <nav
      class="home__navigation"
      aria-label="Explore the site"
    >
      <ul
        id="home-links-carousel"
        ref="linksCarousel"
        @scroll.passive="updateActiveLink"
      >
        <li
          v-for="link in quickLinks"
          :key="link.title"
        >
          <a
            :href="link.href"
            class="home__navigation-link"
          >
            <span class="home__navigation-title">{{ link.title }} <ArrowIcon class="home__navigation-arrow" /></span>
            <span class="home__navigation-description">{{ link.description }}</span>
          </a>
        </li>
      </ul>
      <div
        class="home__navigation-controls"
        aria-label="Browse links"
      >
        <button
          type="button"
          aria-label="Previous link"
          aria-controls="home-links-carousel"
          :disabled="activeLink === 0"
          @click="moveLink(-1)"
        >
          <ArrowIcon class="home__navigation-previous" />
        </button>
        <span
          aria-live="polite"
          aria-atomic="true"
        >{{ String(activeLink + 1).padStart(2, '0') }} / {{ String(quickLinks.length).padStart(2, '0') }}</span>
        <button
          type="button"
          aria-label="Next link"
          aria-controls="home-links-carousel"
          :disabled="activeLink === quickLinks.length - 1"
          @click="moveLink(1)"
        >
          <ArrowIcon />
        </button>
      </div>
    </nav>

    <ResearchIntroduction />

    <div class="home__content prose-container">
      <section
        class="home__section section__fullwidth"
        aria-labelledby="essays-heading"
      >
        <span
          id="essays-heading"
          class="section-heading"
        ><h3>Latest Essays</h3><ArrowLink
          class="home__more view-all-link"
          href="/essays/"
          aria-label="View all essays"
        >View all</ArrowLink></span>
        <EssayList :limit="2" />
      </section>
    </div>
    <SelectedPresentations />
    <div class="home__content page-container">
      <section
        class="home__section section__fullwidth"
        aria-labelledby="papers-heading"
      >
        <span
          id="papers-heading"
          class="section-heading"
        ><h3>Latest Papers</h3><ArrowLink
          class="home__more view-all-link"
          href="https://scholar.google.com/citations?user=uHdt08sAAAAJ&hl=en&oi=ao"
          aria-label="View all papers on Google Scholar"
        >View all</ArrowLink></span>
        <PaperList />
      </section>
    </div>
  </section>
</template>

<style scoped>
section {
    margin-bottom: var(--space-8);
}

.home__intro {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-8);
}

.home :deep(.page-header__grid) {
  max-width: var(--page-max-width);
  min-height: 0;
  padding-bottom: var(--space-4);
}

.home :deep(.page-header) { background: transparent; }

.home :deep(.page-header::after) { display: none; }

.home__intro h1 {
  margin: 0;
  font-family: var(--font-title);
  font-size: clamp(2.75rem, 6vw, 5rem);
  line-height: 1.2;
}

.home__content {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: var(--space-2);
  max-width: var(--page-max-width);
  padding-top: var(--space-12);
  color: var(--text);
}

.home__navigation {
  box-sizing: border-box;
  width: 100%;
  max-width: var(--page-max-width);
  margin: 0 auto;
  padding: var(--space-4) var(--space-4) 0;
}

.home__navigation ul {
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  gap: var(--space-4);
  margin: 0;
  padding: 0;
  list-style: none;
}

.home__navigation-link {
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
  height: 100%;
  box-sizing: border-box;
  padding-top: var(--space-4);
  color: var(--text);
  font-family: var(--sans-serif);
  background: transparent;
  border: 0;
  border-top: 1px solid var(--lines);
  transition: opacity 180ms ease;
}

.home__navigation-link:hover { background: transparent; }
.home__navigation-link:is(:hover, :focus-visible) { opacity: 0.5; }

.home__navigation-link:focus-visible {
  outline: 2px solid var(--text);
  outline-offset: 4px;
}

.home__navigation-title {
  display: inline-flex;
  align-items: center;
  gap: var(--space-1);
  font-size: 1.125rem;
  font-weight: 700;
  line-height: 1.2;
}

.home__navigation-arrow {
  opacity: 0;
  transition: opacity 180ms ease;
}

.home__navigation-link:is(:hover, :focus-visible) .home__navigation-arrow { opacity: 1; }

.home__navigation-description {
  color: var(--subtext);
  font-size: 0.875rem;
  line-height: 1.4;
}

.home__navigation-controls { display: none; }

.section__fullwidth {
  grid-column: 1 / -1;
}

.home__links {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-6);
}

.home__links a {
  background: transparent;
  font-size: var(--tiny);
  border-bottom: none;
  border-bottom: 1px solid white;
}

.home__more {
  margin: auto 0;
  justify-self: end;
}

@media (width <= 62rem) {
.home__intro {
    align-items: flex-start;
  }

}

@media (width <= 50rem) {
  .home__navigation ul {
    display: flex;
    overflow-x: auto;
    scroll-snap-type: x mandatory;
    scrollbar-width: none;
  }

  .home__navigation ul::-webkit-scrollbar { display: none; }

  .home__navigation li {
    flex: 0 0 75%;
    scroll-snap-align: start;
  }

  .home__navigation ul::after {
    flex: 0 0 calc(25% - var(--space-4));
    content: "";
  }

  .home__navigation-controls {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-top: var(--space-6);
    color: var(--subtext);
    font-family: var(--sans-serif);
    font-size: 0.75rem;
  }

  .home__navigation-controls button {
    display: grid;
    place-items: center;
    width: var(--space-8);
    height: var(--space-8);
    padding: 0;
    color: var(--subtext);
    font-size: var(--tiny);
    background: transparent;
    border: 0;
    cursor: pointer;
  }

  .home__navigation-controls button:disabled {
    opacity: 0.4;
    cursor: default;
  }

  .home__navigation-controls button:focus-visible {
    outline: 2px solid var(--text);
    outline-offset: 3px;
  }

  .home__navigation-previous { transform: rotate(180deg); }
}

@media (prefers-reduced-motion: reduce) {
  .home__navigation-link,
  .home__navigation-arrow { transition: none; }
}
</style>
