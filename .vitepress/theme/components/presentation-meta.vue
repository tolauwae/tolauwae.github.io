<script setup lang="ts">
import {formatDate} from "../date"

defineProps<{ type?: string; venue?: string; venueUrl?: string; date?: unknown }>()
</script>

<template>
  <span class="presentation-meta">
    <span
      v-if="type"
      class="presentation-tag"
    >{{ type }}</span>
    <a
      v-if="venueUrl"
      class="presentation-meta__venue"
      :href="venueUrl"
    >{{ venue }}</a>
    <span v-else>{{ venue }}</span>
    <span>{{ formatDate(date) }}</span>
  </span>
</template>

<style scoped>
.presentation-meta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--space-1) var(--space-6);
  color: var(--subtext);
  font-family: var(--sans-serif);
  font-size: var(--font-size-metadata);
}

.presentation-meta__venue {
  color: inherit;
  background: transparent;
  border: 0;
  text-decoration: underline;
  text-underline-offset: 0.15em;
  transition: opacity 180ms ease;
}

.presentation-meta__venue:is(:hover, :focus-visible) { opacity: 0.5; }

.presentation-meta__venue:focus-visible {
  outline: 2px solid currentcolor;
  outline-offset: 3px;
}

@media (prefers-reduced-motion: reduce) {
  .presentation-meta__venue { transition: none; }
}
</style>
