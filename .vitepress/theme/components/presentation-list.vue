<script setup lang="ts">
import {data as presentations} from "../../../data/presentations.data"
import PresentationThumbnail from "./presentation-thumbnail.vue"
import PresentationMeta from "./presentation-meta.vue"
</script>

<template>
  <ul
    v-if="presentations.length"
    class="presentation-list"
  >
    <li
      v-for="(presentation, index) in presentations"
      :key="presentation.url"
      :class="{ 'figure-texture': index % 2 === 1 }"
    >
      <div class="presentation-list__card">
        <a
          class="presentation-list__image-link fade-item"
          :href="presentation.url"
          :aria-label="`View presentation: ${presentation.frontmatter.title}`"
        >
          <PresentationThumbnail
            class="fade-item__content"
            :image="presentation.frontmatter.image"
            :image-border="presentation.frontmatter.imageBorder"
            :title="presentation.frontmatter.title"
          />
        </a>
        <div class="presentation-list__content">
          <PresentationMeta
            :type="presentation.frontmatter.type"
            :venue="presentation.frontmatter.venue"
            :venue-url="presentation.frontmatter.venueUrl"
            :date="presentation.frontmatter.date"
          />
          <a
            class="presentation-list__details fade-item"
            :href="presentation.url"
          >
            <span class="presentation-list__title fade-item__content">{{ presentation.frontmatter.title }}</span>
            <span
              v-if="presentation.frontmatter.description"
              class="presentation-list__description fade-item__content"
            >{{ presentation.frontmatter.description }}</span>
          </a>
        </div>
      </div>
    </li>
  </ul>
  <p
    v-else
    class="presentation-list__empty"
  >
    Presentations will be added here soon.
  </p>
</template>

<style scoped>
.presentation-list {
  margin: 0;
  padding: 0;
  list-style: none;
}

.presentation-list li {
  position: relative;
  isolation: isolate;
}

.presentation-list .figure-texture::before {
  position: absolute;
  z-index: -1;
  inset: 0;
  background: white;
  opacity: 0;
  content: "";
  transition: opacity 180ms ease;
}

.presentation-list .figure-texture:is(:hover, :focus-within)::before { opacity: 0.5; }

.presentation-list__card {
  display: grid;
  grid-template-columns: minmax(0, 2fr) minmax(0, 3fr);
  gap: var(--space-6);
  align-items: start;
  padding: var(--space-8);
  color: var(--text);
  background: transparent;
  border: 0;
}

.presentation-list__image-link,
.presentation-list__details {
  color: inherit;
  background: transparent;
  border: 0;
}

.presentation-list__details {
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
}

.presentation-list__image-link:hover,
.presentation-list__details:hover { background: transparent; }

.presentation-list__image-link:focus-visible,
.presentation-list__details:focus-visible {
  outline: 2px solid var(--text);
  outline-offset: 4px;
}

.presentation-list__content {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--space-2);
  min-width: 0;
}

.presentation-list__empty {
  color: var(--subtext);
  font-size: var(--tiny);
}

.presentation-list__title {
  font-family: var(--sans-serif);
  font-size: 1.125rem;
  font-weight: bold;
  line-height: 1.2;
}

.presentation-list__description {
  color: var(--subtext);
  font-family: var(--sans-serif);
  font-size: 0.875rem;
  line-height: 1.4;
}

@media (width <= 34rem) {
  .presentation-list__card {
    grid-template-columns: 1fr;
    gap: var(--space-4);
    padding: var(--space-5);
  }
}

@media (prefers-reduced-motion: reduce) {
  .presentation-list .figure-texture::before { transition: none; }
}
</style>
