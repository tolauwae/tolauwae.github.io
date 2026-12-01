<script setup lang="ts">
import {useData} from "vitepress"
import PageHeader from "./components/page-header.vue"
import ExternalArrowIcon from "./components/external-arrow-icon.vue"
import {formatDate} from "./date"

const {frontmatter} = useData()
</script>

<template>
  <article :class="{ 'presentation-page--with-image': frontmatter.image }">
    <PageHeader>
      <template #before-title>
        <div
          v-if="frontmatter.slides"
          class="presentation__link-container"
        >
          <a
            class="presentation__slides underline-link"
            :href="frontmatter.slides"
            target="_self"
          >
            Online presentation
            <ExternalArrowIcon />
          </a>
        </div>
      </template>
    </PageHeader>
    <div class="presentation content-grid">
      <a
        v-if="frontmatter.image && frontmatter.slides"
        class="presentation__image-link"
        :href="frontmatter.slides"
        target="_self"
        :aria-label="`Open online presentation: ${frontmatter.title}`"
      >
        <img
          class="presentation__image"
          :class="{ 'slide-image--bordered': frontmatter.imageBorder }"
          :src="frontmatter.image"
          :alt="`Title slide for ${frontmatter.title}`"
        >
      </a>
      <img
        v-else-if="frontmatter.image"
        class="presentation__image presentation__image-link"
        :class="{ 'slide-image--bordered': frontmatter.imageBorder }"
        :src="frontmatter.image"
        :alt="`Title slide for ${frontmatter.title}`"
      >
      <dl class="presentation__facts">
        <div><dt>Venue</dt><dd>{{ [frontmatter.venue, frontmatter.city].filter(Boolean).join(', ') }}</dd></div>
        <div><dt>Date</dt><dd>{{ formatDate(frontmatter.date) }}</dd></div>
        <div v-if="frontmatter.paper">
          <dt>Paper</dt>
          <dd>
            <a
              class="presentation__publisher underline-link"
              :href="frontmatter.paper"
            >Publisher website <ExternalArrowIcon /></a>
          </dd>
        </div>
        <div v-if="frontmatter.proceedings">
          <dt>Proceedings</dt><dd><a :href="frontmatter.proceedings">{{ frontmatter.proceedingsTitle || 'View proceedings' }} ↗</a></dd>
        </div>
      </dl>
      <section class="presentation__abstract">
        <Content />
      </section>
    </div>
  </article>
</template>

<style scoped>
.presentation {
  padding-top: var(--space-12);
  padding-bottom: var(--space-24);
}

.presentation-page--with-image :deep(.page-header__grid) {
  padding-bottom: calc(var(--space-12) + var(--space-16));
}

.presentation-page--with-image .presentation {
  position: relative;
  z-index: 1;
  margin-top: calc(-1 * var(--space-16));
  padding-top: 0;
}

.presentation__link-container { text-align: center; }

.presentation__slides {
  display: inline-flex;
  align-items: center;
  gap: var(--space-1);
  color: var(--subtext);
  font-family: var(--serif);
  font-size: var(--tiny);
  background: transparent;
  border: 0;
}

.presentation__slides:hover { background: transparent; }

.presentation__slides svg,
.presentation__facts svg {
  width: 0.875rem;
  height: 0.875rem;
  fill: none;
  stroke: currentcolor;
  stroke-width: 1.25;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.presentation__facts svg { vertical-align: -0.1em; }

.presentation__image-link {
  grid-column: 2;
  grid-row: 1;
  display: block;
  align-self: start;
  background: transparent;
  border: 0;
}

.presentation__image-link:focus-visible {
  outline: 2px solid var(--text);
  outline-offset: 4px;
}

.presentation__image {
  display: block;
  box-sizing: border-box;
  width: 100%;
  height: auto;
  border-radius: var(--space-2);
  box-shadow: 0 2px 10px rgb(17 28 39 / 12%);
  transition: transform 220ms ease;
}

.presentation__image-link:is(:hover, :focus-visible) .presentation__image {
  transform: scale(1.02);
}

.presentation__facts {
  grid-column: 3;
  grid-row: 1;
  align-self: start;
  margin: 0 0 0 var(--space-6);
  font-family: var(--sans-serif);
  font-size: var(--font-size-metadata);
}

.presentation__facts div {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  gap: var(--space-4);
  padding: var(--space-3) 0;
  border-top: 1px solid var(--lines);
}

.presentation__facts dt { color: var(--text); }

.presentation__facts dd {
  min-width: 0;
  margin: 0;
  color: var(--subtext);
  overflow-wrap: anywhere;
}

.presentation__facts a {
  color: inherit;
  background: transparent;
  border-bottom: 1px solid currentcolor;
}

.presentation__facts a:hover { color: var(--text); }

.presentation__facts .presentation__publisher { border: 0; }

.presentation__abstract {
  grid-column: 2;
  grid-row: 2;
  margin-top: var(--space-8);
  line-height: 1.5;
}

@media (width > 62rem) {
  .presentation__facts {
    width: min(20rem, calc((100vw - var(--page-max-width)) / 2 + var(--sidebar-max-width) - var(--space-6) - var(--space-4)));
  }

  .presentation-page--with-image .presentation__facts {
    margin-top: calc(var(--space-16) + var(--space-4));
  }
}

@media (width <= 62rem) {
  .presentation__image-link,
  .presentation__facts,
  .presentation__abstract {
    grid-column: 1;
  }

  .presentation__facts {
    grid-row: 2;
    margin: var(--space-8) 0 0;
  }

  .presentation__abstract { grid-row: 3; }

}

@media (prefers-reduced-motion: reduce) {
  .presentation__image { transition: none; }

  .presentation__image-link:is(:hover, :focus-visible) .presentation__image {
    transform: none;
  }
}
</style>
