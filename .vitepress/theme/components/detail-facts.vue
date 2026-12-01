<template>
  <dl class="detail-facts">
    <slot />
  </dl>
</template>

<style>
.detail-facts {
  grid-column: 3;
  grid-row: 1;
  align-self: start;
  margin: 0 0 0 var(--space-6);
  font-family: var(--sans-serif);
  font-size: var(--font-size-metadata);
}

.detail-facts > div {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  gap: var(--space-4);
  padding: var(--space-3) 0;
  border-top: 1px solid var(--lines);
}

.detail-facts dt { color: var(--text); }

.detail-facts dd {
  min-width: 0;
  margin: 0;
  color: var(--subtext);
  overflow-wrap: anywhere;
}

.detail-facts svg {
  display: inline-block;
  width: 0.875rem;
  height: 0.875rem;
  vertical-align: -0.1em;
  fill: none;
  stroke: currentcolor;
  stroke-width: 1.25;
  stroke-linecap: round;
  stroke-linejoin: round;
}

@media (width > 62rem) {
  .detail-facts { width: min(20rem, calc((100vw - var(--page-max-width)) / 2 + var(--sidebar-max-width) - var(--space-6) - var(--space-4))); }
}

@media (width <= 62rem) {
  .detail-facts {
  grid-column: 1;
  grid-row: 2;
  margin: var(--space-8) 0 0;
}
}
</style>
