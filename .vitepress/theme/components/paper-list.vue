<script setup lang="ts">
import {data as papers} from "../../../papers.data"
</script>

<template>
  <ul class="entry-list">
    <li
      v-for="paper in papers"
      :key="paper.url"
    >
      <a
        :href="paper.url"
        class="fade-item"
      >
        <span class="entry-list__meta fade-item__content">{{ paper.year }}</span>
        <span class="entry-list__title fade-item__content">{{ paper.title }}</span>
        <span
          v-if="paper.authors"
          class="entry-list__description fade-item__content"
        >{{ paper.authors }}</span>
      </a>
    </li>
  </ul>
</template>
