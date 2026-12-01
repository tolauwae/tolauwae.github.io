<script setup lang="ts">
defineProps<{ image?: string; imageBorder?: boolean; title?: string }>()
</script>

<template>
  <span
    class="presentation-thumbnail"
    :class="{ 'slide-image--bordered': image && imageBorder }"
  >
    <img
      v-if="image"
      :src="image"
      :alt="`Title slide for ${title}`"
      loading="lazy"
    >
    <span
      v-else
      aria-hidden="true"
    >Presentation</span>
  </span>
</template>

<style scoped>
.presentation-thumbnail {
  display: grid;
  place-items: center;
  overflow: hidden;
  aspect-ratio: 16 / 9;
  color: var(--subtext);
  background: var(--shallow);
}

img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center bottom;
}
</style>
