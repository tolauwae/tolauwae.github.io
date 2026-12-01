<script setup lang="ts">
import {useData} from "vitepress"
import AilBadge from "./ail-badge.vue"
import {formatDate} from "../date"

const {frontmatter} = useData()

</script>

<template>
  <section class="metadata">
    <div class="article__metadata-grid content-grid">
      <div class="article__metadata-content content-grid-prose-and-notes">
        <span class="subdued tags">
          <AilBadge :level="frontmatter.ail" />
          <span>{{ formatDate(frontmatter.date) }}</span>
        </span>
      </div>
    </div>
  </section>
</template>

<style scoped>
* {
  font-family: var(--sans-serif);
}

.article__metadata-content {
  padding-top: var(--space-8);
  border-bottom: 1px solid var(--lines);
}

.metadata {
  font-size: var(--font-size-metadata);
  line-height: 1.5;
}

span.tags {
  display: flex;
  gap: var(--space-4);
  padding-bottom: var(--space-4);
}

</style>
