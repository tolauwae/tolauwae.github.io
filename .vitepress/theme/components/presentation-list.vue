<script setup lang="ts">
import {data as presentations} from "../../../presentations.data"
import {formatDate} from "../date"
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
      <a
        class="presentation-list__link fade-item"
        :href="presentation.url"
      >
        <span
          class="presentation-list__image"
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
        <span class="presentation-list__content fade-item__content">
          <span class="presentation-list__meta">
            <span
              v-if="presentation.frontmatter.type"
              class="presentation-tag"
            >{{ presentation.frontmatter.type }}</span>
            <span>{{ presentation.frontmatter.venue }}</span>
            <span>{{ formatDate(presentation.frontmatter.date) }}</span>
          </span>
          <span class="presentation-list__title">{{ presentation.frontmatter.title }}</span>
          <span
            v-if="presentation.frontmatter.description"
            class="presentation-list__description"
          >{{ presentation.frontmatter.description }}</span>
        </span>
      </a>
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

.presentation-list__link {
  display: grid;
  grid-template-columns: minmax(0, 2fr) minmax(0, 3fr);
  gap: var(--space-6);
  align-items: start;
  padding: var(--space-8);
  color: var(--text);
  background: transparent;
  border: 0;
}

.presentation-list__link:hover { background: transparent; }

.presentation-list__link:focus-visible {
  outline: 2px solid var(--text);
  outline-offset: 4px;
}

.presentation-list__image {
  display: grid;
  place-items: center;
  overflow: hidden;
  aspect-ratio: 16 / 9;
  color: var(--subtext);
  background: var(--mantle);
}

.presentation-list__image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center bottom;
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

.presentation-list__meta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--space-1) var(--space-6);
  color: var(--subtext);
  font-family: var(--sans-serif);
  font-size: var(--font-size-metadata);
}

.presentation-list__title {
  font-family: var(--serif);
  font-size: 1.4rem;
  font-weight: bold;
  line-height: 1.15;
}

.presentation-list__description {
  color: var(--subtext);
  line-height: 1.5;
}

@media (width <= 34rem) {
  .presentation-list__link {
    grid-template-columns: 1fr;
    gap: var(--space-4);
    padding: var(--space-5);
  }
}

@media (prefers-reduced-motion: reduce) {
  .presentation-list .figure-texture::before { transition: none; }
}
</style>
