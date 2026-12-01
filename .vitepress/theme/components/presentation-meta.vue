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
      class="metadata-link"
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

</style>
