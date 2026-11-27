<script setup lang="ts">
defineProps<{ href: string }>()
</script>

<template>
  <a
    class="arrow-link underline-link"
    :href="href"
  >
    <slot />
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <path d="M14 6 20 12l-6 6M4 12h16" />
    </svg>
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

svg {
  width: 1.1em;
  height: 1.1em;
  fill: none;
  stroke: currentcolor;
  stroke-width: 1.5;
  stroke-linecap: round;
  stroke-linejoin: round;
}
</style>
