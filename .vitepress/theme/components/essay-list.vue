<script setup lang="ts">
import {computed} from "vue"
import {data as essays} from "../../../essays.data"

const props = defineProps<{limit?: number}>()
const visibleEssays = computed(() => props.limit ? essays.slice(0, props.limit) : essays)

const formatDate = (date: unknown) => new Intl.DateTimeFormat("en-GB", {
  day: "2-digit",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
}).format(new Date(String(date)))
</script>

<template>
  <ul class="entry-list">
    <li
      v-for="essay in visibleEssays"
      :key="essay.url"
    >
      <a
        :href="essay.url"
        class="fade-item"
      >
        <span class="entry-list__meta fade-item__content"><span>{{ essay.frontmatter.language }}</span>
          <!--<AilBadge :level="essay.frontmatter.ail" />-->
          {{ formatDate(essay.frontmatter.date) }}
        </span>
        <span class="entry-list__title fade-item__content">{{ essay.frontmatter.title }}</span>
        <span
          v-if="essay.frontmatter.description"
          class="entry-list__description fade-item__content"
        >
          {{ essay.frontmatter.description }}
        </span>
      </a>
    </li>
  </ul>
</template>

