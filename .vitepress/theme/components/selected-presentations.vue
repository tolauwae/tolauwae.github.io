<script setup lang="ts">
import {data as presentations} from "../../../presentations.data"
import ArrowIcon from "./arrow-icon.vue"
import {formatDate} from "../date"

const selectedPresentations = presentations.slice(0, 2)
</script>

<template>
  <section
    class="selected-presentations page-container"
    aria-label="Presentations"
  >
    <ul
      v-if="selectedPresentations.length"
      class="selected-presentations__list"
    >
      <li
        v-for="presentation in selectedPresentations"
        :key="presentation.url"
      >
        <a
          class="selected-presentations__image-link"
          :href="presentation.url"
          :aria-label="`View presentation: ${presentation.frontmatter.title}`"
        >
          <span
            class="selected-presentations__image"
            :class="{ 'slide-image--bordered': presentation.frontmatter.image && presentation.frontmatter.imageBorder }"
          >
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
        </a>
        <div class="selected-presentations__meta home-feature-link__description">
          <span class="presentation-tag">Presentation</span>
          <a
            v-if="presentation.frontmatter.venueUrl"
            class="selected-presentations__venue"
            :href="presentation.frontmatter.venueUrl"
          >{{ presentation.frontmatter.venue }}</a>
          <span v-else>{{ presentation.frontmatter.venue }}</span>
          <span>{{ formatDate(presentation.frontmatter.date) }}</span>
        </div>
        <a
          class="home-feature-link fade-item"
          :href="presentation.url"
        >
          <span class="home-feature-link__title fade-item__content">{{ presentation.frontmatter.title }} <ArrowIcon class="home-feature-link__arrow" /></span>
          <span
            v-if="presentation.frontmatter.description"
            class="home-feature-link__description fade-item__content"
          >{{ presentation.frontmatter.description }}</span>
        </a>
      </li>
    </ul>
    <p
      v-else
      class="home-feature-link__description"
    >
      Presentations will be added here soon.
    </p>
  </section>
</template>

<style scoped>
.selected-presentations { padding-block: var(--space-8); }

.selected-presentations__list {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: var(--space-8);
  margin: 0;
  padding: 0;
  list-style: none;
}

.selected-presentations__list li {
  display: flex;
  flex-direction: column;
  border-bottom: 1px solid var(--lines);
}

.selected-presentations__list .home-feature-link {
  padding-top: 0;
  padding-bottom: var(--space-4);
  flex: 1;
  height: auto;
  border-top: 0;
}

.selected-presentations__list .home-feature-link:is(:hover, :focus-visible) { opacity: 1; }

.selected-presentations__image-link {
  display: block;
  background: transparent;
  border: 0;
}

.selected-presentations__image-link:hover { background: transparent; }

.selected-presentations__image-link:focus-visible {
  outline: 2px solid var(--text);
  outline-offset: 4px;
}

.selected-presentations__image-link:is(:hover, :focus-visible) ~ .home-feature-link .fade-item__content { opacity: 0.5; }
.selected-presentations__image-link:is(:hover, :focus-visible) ~ .home-feature-link .home-feature-link__arrow { opacity: 1; }

.selected-presentations__meta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--space-1) var(--space-6);
  margin: var(--space-6) 0 var(--space-3);
  font-family: var(--sans-serif);
  font-size: var(--font-size-metadata);
}

.selected-presentations__venue {
  color: inherit;
  background: transparent;
  border: 0;
  text-decoration: underline;
  text-underline-offset: 0.15em;
  transition: opacity 180ms ease;
}

.selected-presentations__venue:hover { background: transparent; }

.selected-presentations__venue:is(:hover, :focus-visible) { opacity: 0.5; }

.selected-presentations__venue:focus-visible {
  outline: 2px solid currentcolor;
  outline-offset: 3px;
}

.selected-presentations__image {
  display: grid;
  place-items: center;
  overflow: hidden;
  aspect-ratio: 16 / 9;
  color: var(--subtext);
  background: var(--shallow);
}

.selected-presentations__image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center bottom;
}

@media (width <= 34rem) {
  .selected-presentations__list { grid-template-columns: 1fr; }
  .selected-presentations__list li + li { display: none; }
}

@media (prefers-reduced-motion: reduce) {
  .selected-presentations__venue { transition: none; }
}
</style>
