<script setup lang="ts">
import {computed} from "vue"
import {useData} from "vitepress"
import {data as papers} from "../../data/papers.data"
import PageHeader from "./components/page-header.vue"
import DetailFacts from "./components/detail-facts.vue"
import ExternalArrowIcon from "./components/external-arrow-icon.vue"

const {page} = useData()
const paper = computed(() => papers.find(item => item.url === `/${page.value.relativePath.replace(/\.md$/, ".html")}`))
const date = computed(() => {
  if (!paper.value) return ""
  const months = ["", "January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"]
  return [months[paper.value.month], paper.value.year].filter(Boolean).join(" ")
})
</script>

<template>
  <article v-if="paper">
    <PageHeader>
      <h1>{{ paper.title }}</h1>
    </PageHeader>
    <div class="paper content-grid">
      <DetailFacts>
        <div v-if="paper.authors">
          <dt>Authors</dt><dd>{{ paper.authors }}</dd>
        </div>
        <div v-if="date">
          <dt>Date</dt><dd>{{ date }}</dd>
        </div>
        <div><dt>Type</dt><dd>{{ paper.type }}</dd></div>
        <div v-if="paper.venue">
          <dt>Venue</dt><dd>
            <a
              v-if="paper.externalUrl"
              class="metadata-link"
              :href="paper.externalUrl"
            >{{ paper.venue }}</a><template v-else>
              {{ paper.venue }}
            </template>
          </dd>
        </div>
        <div v-if="paper.publisher">
          <dt>Publisher</dt><dd>{{ paper.publisher }}</dd>
        </div>
        <div v-if="paper.keywords.length">
          <dt>Keywords</dt><dd>{{ paper.keywords.join(", ") }}</dd>
        </div>
        <div v-if="paper.externalUrl">
          <dt>Publication</dt><dd>
            <a
              class="metadata-link"
              :href="paper.externalUrl"
            >View publication&nbsp;<ExternalArrowIcon /></a>
          </dd>
        </div>
      </DetailFacts>
      <section
        v-if="paper.abstract"
        class="paper__abstract"
      >
        <h2>Abstract</h2>
        <p>{{ paper.abstract }}</p>
      </section>
    </div>
  </article>
</template>

<style scoped>
.paper {
  padding-top: var(--space-12);
  padding-bottom: var(--space-24);
}

.paper__abstract {
  grid-column: 2;
  grid-row: 1;
  line-height: 1.5;
}
.paper__abstract h2 { margin-top: 0; }

@media (width <= 62rem) {
  .paper__abstract {
  grid-column: 1;
  grid-row: 1;
}
}
</style>
