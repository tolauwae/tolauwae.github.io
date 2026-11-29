<script setup lang="ts">
import PageHeader from "./components/page-header.vue"
import PresentationList from "./components/presentation-list.vue"
</script>

<template>
  <section>
    <PageHeader
      variant="overview"
      wide
    />
    <div class="presentations-overview page-container">
      <PresentationList />
    </div>
  </section>
</template>

<style scoped>
.presentations-overview {
  padding-top: var(--space-12);
  padding-bottom: var(--space-12);
}
</style>
