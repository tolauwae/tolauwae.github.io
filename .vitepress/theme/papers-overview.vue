<script setup lang="ts">
import PageHeader from "./components/page-header.vue"
import PaperList from "./components/paper-list.vue"
</script>

<template>
  <section>
    <PageHeader variant="overview" />
    <div class="papers-overview page-container">
      <PaperList />
    </div>
  </section>
</template>

<style scoped>
.papers-overview { padding-block: var(--space-12); }
</style>
