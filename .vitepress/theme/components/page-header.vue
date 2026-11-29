<script setup lang="ts">
import {computed} from "vue"
import {useData} from "vitepress"

const props = withDefaults(defineProps<{variant?: "article" | "overview", wide?: boolean}>(), {
  variant: "article",
  wide: false,
})
const {frontmatter, page} = useData()
const pathParts = computed(() => page.value.relativePath.split("/"))
const directoryName = computed(() => pathParts.value.at(-2) ?? "")
const sectionName = computed(() => directoryName.value.charAt(0).toUpperCase() + directoryName.value.slice(1))
const isOverview = computed(() => props.variant === "overview")
const title = computed(() => frontmatter.value.title || sectionName.value)
</script>

<template>
  <header
    class="page-header patterned-surface"
    :class="{ overview: isOverview }"
  >
    <div
      class="page-header__grid"
      :class="isOverview ? (wide ? 'page-container' : 'prose-container') : 'content-grid'"
    >
      <div
        class="page-header__content"
        :class="{ 'content-grid-prose': !isOverview }"
      >
        <slot name="before-title" />
        <slot>
          <span class="page-header-label">{{ frontmatter.language }}</span>
          <h1>{{ title }}</h1>
          <p v-if="frontmatter.description">
            {{ frontmatter.description }}
          </p>
        </slot>
      </div>
    </div>
  </header>
</template>

<style scoped>
.page-header {
  overflow: hidden;
  color: var(--text);
  background: var(--mantle);
}

.page-header__grid {
  min-height: calc(4 * var(--navbar-height));
  padding-top: var(--space-24);
  padding-bottom: var(--space-12);
}

.page-header__content {
  align-self: center;
}

.page-header h1 {
  margin: var(--space-6) 0 0;
  font-family: var(--font-title);
  font-size: var(--title);
  font-weight: bold;
  line-height: 1.2;
  font-variant-ligatures: common-ligatures;
}

.page-header p {
  margin: var(--space-4) 0 0;
  color: var(--subtext);
  line-height: 1.5;
}

.page-header-label {
  font-size: var(--tiny);
}

@media (width <= 50rem) {
  .page-header__grid {
    min-height: auto;
    padding-top: var(--space-12);
    padding-bottom: var(--space-12);
  }
}
</style>
