<script setup lang="ts">
import {computed} from "vue"
import {data as papers} from "../../../data/papers.data"

const props = defineProps<{limit?: number}>()
const visiblePapers = computed(() => props.limit ? papers.slice(0, props.limit) : papers)
</script>

<template>
  <ul class="entry-list">
    <li
      v-for="paper in visiblePapers"
      :key="paper.url"
      class="paper-list__entry"
    >
      <span class="entry-list__meta paper-list__meta fade-item__content">
        <span v-if="paper.year">{{ paper.year }}</span>
        <span v-if="paper.type">{{ paper.type }}</span>
        <a
          v-if="paper.venue && paper.externalUrl"
          class="metadata-link"
          :href="paper.externalUrl"
        >{{ paper.venue }}</a>
        <span v-else-if="paper.venue">{{ paper.venue }}</span>
      </span>
      <a
        :href="paper.url"
        class="fade-item paper-list__paper"
      >
        <span class="entry-list__title fade-item__content">{{ paper.title }}</span>
        <span
          v-if="paper.authors"
          class="entry-list__description fade-item__content"
        >{{ paper.authors }}</span>
      </a>
    </li>
  </ul>
</template>

<style scoped>
.paper-list__entry { padding: var(--space-6) 0; }
.paper-list__meta { flex-wrap: wrap; }
.entry-list .paper-list__paper { padding: var(--space-2) 0 0; }
</style>
