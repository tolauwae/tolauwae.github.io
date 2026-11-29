<script setup lang="ts">
import ArrowIcon from "./arrow-icon.vue"

defineProps<{ href: string }>()
</script>

<template>
  <a
    class="arrow-link underline-link"
    :href="href"
  >
    <slot />
    <ArrowIcon />
  </a>
</template>

<style scoped>
.arrow-link {
  display: inline-flex;
  align-items: center;
  gap: var(--space-1);
  color: var(--subtext);
  font-family: var(--serif);
  font-size: var(--tiny);
  background: transparent;
  border: 0;
  text-decoration: none;
}

.arrow-link:hover {
  background: transparent;
  text-decoration: none;
}

.arrow-link.view-all-link { font-family: var(--sans-serif); }

</style>
