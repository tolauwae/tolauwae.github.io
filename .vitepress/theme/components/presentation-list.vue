<script setup lang="ts">
import {computed} from "vue"
import {data as presentations} from "../../../presentations.data"

const props = defineProps<{limit?: number}>()
const visiblePresentations = computed(() => props.limit ? presentations.slice(0, props.limit) : presentations)
</script>

<template>
  <ul
    v-if="visiblePresentations.length"
    class="presentation-list"
  >
    <li
      v-for="presentation in visiblePresentations"
      :key="presentation.url"
    >
      <a
        class="presentation-card"
        :href="presentation.url"
      >
        <div class="presentation-card__image">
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
        </div>
        <span class="presentation-card__body">
          <span class="presentation-card__title">{{ presentation.frontmatter.title }}</span>
          <svg
            class="presentation-card__arrow"
            viewBox="0 0 16 16"
            aria-hidden="true"
          >
            <path d="M3 3 13 13M5 13h8V5" />
          </svg>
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
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: var(--space-6);
  margin: 0;
  padding: 0;
  list-style: none;
}

.presentation-card {
  display: flex;
  flex-direction: column;
  box-sizing: border-box;
  width: 100%;
  color: var(--text);
  background: white;
  border: 2px solid var(--text);
}

.presentation-list li { display: flex; }

.presentation-card:hover { background: white; }

.presentation-card:focus-visible {
  outline: 2px solid var(--text);
  outline-offset: 4px;
}

.presentation-card__image {
  position: relative;
  display: grid;
  box-sizing: border-box;
  flex-shrink: 0;
  width: 100%;
  place-items: center;
  overflow: hidden;
  aspect-ratio: 16 / 9;
  color: var(--subtext);
  background: var(--mantle);
  border-bottom: 2px solid var(--text);
}

.presentation-card__image img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center bottom;
}

.presentation-card__body {
  display: flex;
  flex-direction: column;
  flex: 1;
  align-items: flex-start;
  gap: var(--space-4);
  min-height: 7rem;
  padding: var(--space-5);
}

.presentation-card__title {
  font-family: var(--serif);
  font-size: 1.35rem;
  font-weight: bold;
  line-height: 1.15;
}

.presentation-card__arrow {
  align-self: flex-end;
  width: 1rem;
  height: 1rem;
  margin-top: auto;
  color: var(--text);
  fill: none;
  stroke: currentcolor;
  stroke-width: 1;
  transition: transform 220ms ease;
}

.presentation-card:is(:hover, :focus-visible) .presentation-card__arrow {
  transform: translate(3px, 3px);
}

.presentation-card:hover .presentation-card__title {
  text-decoration: underline;
}

.presentation-list__empty {
  padding: var(--space-4) 0;
  color: var(--subtext);
}

@media (width <= 34rem) {
  .presentation-list { grid-template-columns: 1fr; }
}

@media (prefers-reduced-motion: reduce) {
  .presentation-card__arrow {
    transition: none;
  }

  .presentation-card:is(:hover, :focus-visible) .presentation-card__arrow {
    transform: none;
  }
}
</style>
