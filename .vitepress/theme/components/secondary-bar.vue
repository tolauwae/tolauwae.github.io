<script setup lang="ts">
defineProps<{visible: boolean}>()
</script>

<template>
  <div
    class="secondary-bar"
    :class="{ 'secondary-bar--visible': visible }"
  >
    <div class="secondary-bar__content">
      <slot />
    </div>
  </div>
</template>

<style scoped>
.secondary-bar {
  position: fixed;
  inset: var(--navbar-height) 0 auto;
  z-index: 20;
  display: flex;
  align-items: center;
  box-sizing: border-box;
  width: 100%;
  height: var(--essay-bar-height);
  padding-inline: var(--space-4);
  color: var(--text);
  background: white;
  visibility: hidden;
  clip-path: inset(0 0 100%);
  pointer-events: none;
  transition: clip-path 260ms ease, visibility 260ms;
}

.secondary-bar--visible {
  visibility: visible;
  clip-path: inset(0);
  pointer-events: auto;
}

.secondary-bar__content {
  width: 100%;
  max-width: calc(var(--page-max-width) - 2 * var(--space-4));
  min-width: 0;
  margin: 0 auto;
}

@media (prefers-reduced-motion: reduce) {
  .secondary-bar { transition: none; }
}
</style>
