<script setup lang="ts">
import {useData} from "vitepress"
import PageHeader from "./components/page-header.vue"

const {frontmatter} = useData()
const formatDate = (date: unknown) => new Intl.DateTimeFormat("en-GB", {
  day: "2-digit", month: "long", year: "numeric", timeZone: "UTC",
}).format(new Date(String(date)))
</script>

<template>
  <article :class="{ 'presentation-page--with-image': frontmatter.image }">
    <PageHeader variant="overview">
      <template #before-title>
        <div class="presentation__link-container">
          <a
            class="presentation__slides underline-link"
            :href="frontmatter.slides"
          >
            Online presentation
            <svg
              viewBox="0 0 16 16"
              aria-hidden="true"
            >
              <path d="M4 12 12 4M4 4h8v8" />
            </svg>
          </a>
        </div>
      </template>
    </PageHeader>
    <div class="presentation content-grid">
      <img
        v-if="frontmatter.image"
        class="presentation__image"
        :src="frontmatter.image"
        :alt="`Title slide for ${frontmatter.title}`"
      >
      <dl class="presentation__facts">
        <div><dt>Venue</dt><dd>{{ frontmatter.venue }}</dd></div>
        <div><dt>Date</dt><dd>{{ formatDate(frontmatter.date) }}</dd></div>
        <div v-if="frontmatter.paper">
          <dt>Paper</dt><dd><a :href="frontmatter.paper">{{ frontmatter.paperTitle || 'Read the paper' }} ↗</a></dd>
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

.presentation__slides svg {
  width: 0.875rem;
  height: 0.875rem;
  fill: none;
  stroke: currentcolor;
  stroke-width: 1.25;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.presentation__image {
  grid-column: 2;
  grid-row: 1;
  display: block;
  box-sizing: border-box;
  width: 100%;
  height: auto;
  border-radius: var(--space-2);
  box-shadow: 0 2px 10px rgb(17 28 39 / 12%);
}

.presentation__facts {
  grid-column: 3;
  grid-row: 1;
  align-self: start;
  margin: 0 0 0 var(--space-6);
  font-size: var(--tiny);
  border-top: 1px solid var(--lines);
}

.presentation__facts div {
  display: grid;
  gap: var(--space-1);
  padding: var(--space-3) 0;
  border-bottom: 1px solid var(--lines);
}

.presentation__facts dt { color: var(--subtext); }

.presentation__facts dd {
  min-width: 0;
  margin: 0;
  overflow-wrap: anywhere;
}

.presentation__abstract {
  grid-column: 2;
  grid-row: 2;
  margin-top: var(--space-8);
  line-height: 1.5;
}

@media (width > 62rem) {
  .presentation__facts {
    width: min(20rem, calc((100vw - var(--content-max-width)) / 2 - var(--space-6) - var(--space-4)));
  }

  .presentation-page--with-image .presentation__facts {
    margin-top: calc(var(--space-16) + var(--space-4));
  }
}

@media (width <= 62rem) {
  .presentation__image,
  .presentation__facts,
  .presentation__abstract {
    grid-column: 1;
  }

  .presentation__facts {
    grid-row: 2;
    margin: var(--space-8) 0 0;
  }

  .presentation__abstract { grid-row: 3; }

  .presentation__facts div {
    grid-template-columns: 8rem 1fr;
    gap: var(--space-4);
  }
}

@media (width <= 34rem) {
  .presentation__facts div {
    grid-template-columns: 1fr;
    gap: var(--space-1);
  }
}
</style>
