<script setup lang="ts">
import {data as presentations} from "../../../presentations.data"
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
      <a
        class="presentation-list__link fade-item"
        :href="presentation.url"
      >
        <PresentationThumbnail
          :image="presentation.frontmatter.image"
          :image-border="presentation.frontmatter.imageBorder"
          :title="presentation.frontmatter.title"
        />
        <span class="presentation-list__content fade-item__content">
          <PresentationMeta
            :type="presentation.frontmatter.type"
            :venue="presentation.frontmatter.venue"
            :date="presentation.frontmatter.date"
          />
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
