<script setup lang="ts">
import {data as presentations} from "../../../presentations.data"
import ArrowLink from "./arrow-link.vue"

const selectedPresentations = presentations.slice(0, 2)
</script>

<template>
  <section
    class="selected-presentations"
    aria-labelledby="selected-presentations-heading"
  >
    <div class="selected-presentations__inner">
      <header class="selected-presentations__header">
        <h2 id="selected-presentations-heading">
          Presentations
        </h2>
        <ArrowLink
          class="view-all-link"
          href="/presentations/"
          aria-label="View all presentations"
        >
          View all
        </ArrowLink>
      </header>
      <ul
        v-if="selectedPresentations.length"
        class="selected-presentations__list"
      >
        <li
          v-for="(presentation, index) in selectedPresentations"
          :key="presentation.url"
        >
          <a
            class="selected-presentations__link"
            :href="presentation.url"
          >
            <span class="selected-presentations__image">
              <img
                v-if="presentation.frontmatter.image"
                :src="presentation.frontmatter.image"
                :alt="`Title slide for ${presentation.frontmatter.title}`"
                loading="lazy"
              >
              <span
                v-else
                aria-hidden="true"
              >Presentation</span>
            </span>
            <span
              v-if="index === 0"
              class="selected-presentations__venue"
            >{{ [presentation.frontmatter.venue, presentation.frontmatter.city].filter(Boolean).join(', ') }}</span>
            <span class="selected-presentations__title">{{ presentation.frontmatter.title }}</span>
            <span
              v-if="index === 0 && presentation.frontmatter.description"
              class="selected-presentations__description"
            >{{ presentation.frontmatter.description }}</span>
          </a>
        </li>
      </ul>
      <p
        v-else
        class="selected-presentations__empty"
      >
        Presentations will be added here soon.
      </p>
    </div>
  </section>
</template>

<style scoped>
.selected-presentations {
  position: relative;
  isolation: isolate;
  width: 100%;
}

.selected-presentations::before {
  position: absolute;
  z-index: -1;
  inset: 0;
  background: var(--shade);
  mask: url("/dot-callouts.svg") repeat;
  pointer-events: none;
  content: "";
}

.selected-presentations__inner {
  box-sizing: border-box;
  width: 100%;
  max-width: var(--page-max-width);
  margin: 0 auto;
  padding: var(--space-8) var(--space-4);
}

.selected-presentations__header {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: var(--space-4);
  margin-bottom: var(--space-10);
}

.selected-presentations__header h2 {
  margin: 0;
  font-family: var(--sans-serif);
  font-size: 2rem;
  line-height: 1.1;
}

.selected-presentations__list {
  display: grid;
  grid-template-columns: minmax(0, 3fr) minmax(0, 2fr);
  gap: var(--space-8);
  margin: 0;
  padding: 0;
  list-style: none;
}

.selected-presentations__link {
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
  color: var(--text);
  background: transparent;
  border: 0;
  transition: opacity 180ms ease;
}

.selected-presentations__link:hover { background: transparent; }

.selected-presentations__link:is(:hover, :focus-visible) { opacity: 0.5; }

.selected-presentations__link:focus-visible {
  outline: 2px solid var(--text);
  outline-offset: 4px;
}

.selected-presentations__image {
  display: grid;
  place-items: center;
  overflow: hidden;
  aspect-ratio: 16 / 9;
  margin-bottom: var(--space-2);
  color: var(--subtext);
  background: white;
}

.selected-presentations__image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center bottom;
}

.selected-presentations__venue,
.selected-presentations__description,
.selected-presentations__empty {
  color: var(--subtext);
}

.selected-presentations__venue { font-size: var(--tiny); }

.selected-presentations__title {
  font-family: var(--serif);
  font-size: 1.4rem;
  font-weight: bold;
  line-height: 1.15;
}

.selected-presentations__description { line-height: 1.3; }

@media (width <= 34rem) {
  .selected-presentations__inner { padding: var(--space-5) var(--space-4); }
  .selected-presentations__header { margin-bottom: var(--space-6); }
  .selected-presentations__header h2 { font-size: 1.6rem; }
  .selected-presentations__list { grid-template-columns: 1fr; }
  .selected-presentations__list li + li { display: none; }
}

@media (prefers-reduced-motion: reduce) {
  .selected-presentations__link { transition: none; }
}
</style>
