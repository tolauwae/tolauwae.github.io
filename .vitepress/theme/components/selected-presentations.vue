<script setup lang="ts">
import {data as presentations} from "../../../presentations.data"
import ArrowIcon from "./arrow-icon.vue"
import ArrowLink from "./arrow-link.vue"
import PresentationThumbnail from "./presentation-thumbnail.vue"
import PresentationMeta from "./presentation-meta.vue"

const selectedPresentations = presentations.slice(0, 2)
</script>

<template>
  <section
    class="selected-presentations page-container"
    aria-labelledby="presentations-heading"
  >
    <div class="section-heading">
      <h3 id="presentations-heading">
        Presentations
      </h3><ArrowLink
        class="selected-presentations__more view-all-link"
        href="/presentations/"
        aria-label="View all presentations"
      >
        View all
      </ArrowLink>
    </div>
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
          <PresentationThumbnail
            :image="presentation.frontmatter.image"
            :image-border="presentation.frontmatter.imageBorder"
            :title="presentation.frontmatter.title"
          />
        </a>
        <PresentationMeta
          class="selected-presentations__meta"
          :type="presentation.frontmatter.type || 'Presentation'"
          :venue="presentation.frontmatter.venue"
          :venue-url="presentation.frontmatter.venueUrl"
          :date="presentation.frontmatter.date"
        />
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

.selected-presentations__more {
  margin: auto 0;
  justify-self: end;
}

.selected-presentations__list {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: var(--space-8);
  margin: 0;
  padding: var(--space-6) 0 0;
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
  transition: opacity 180ms ease;
}

.selected-presentations__image-link:is(:hover, :focus-visible) { opacity: 0.5; }

.selected-presentations__image-link:hover { background: transparent; }

.selected-presentations__image-link:focus-visible {
  outline: 2px solid var(--text);
  outline-offset: 4px;
}

.selected-presentations__image-link:is(:hover, :focus-visible) ~ .home-feature-link .fade-item__content { opacity: 0.5; }
.selected-presentations__image-link:is(:hover, :focus-visible) ~ .home-feature-link .home-feature-link__arrow { opacity: 1; }

.selected-presentations__meta {
  margin: var(--space-6) 0 var(--space-3);
}

@media (prefers-reduced-motion: reduce) {
  .selected-presentations__image-link { transition: none; }
}

@media (width <= 34rem) {
  .selected-presentations__list { grid-template-columns: 1fr; }
  .selected-presentations__list li + li { display: none; }
}

</style>
