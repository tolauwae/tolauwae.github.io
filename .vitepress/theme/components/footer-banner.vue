<script setup lang="ts">
import { computed } from "vue"
import { useData } from "vitepress"
import { data as essays } from "../../../data/essays.data"
import ArrowLink from "./arrow-link.vue"

defineProps<{ variant: "home" | "essay" }>()
const { page } = useData()

function normalizePath(path: string) {
  return decodeURI(path).replace(/\.(md|html)$/, "").replace(/\/$/, "")
}

const recommendations = computed(() => {
  const currentPath = normalizePath(`/${page.value.relativePath}`)
  const currentIndex = essays.findIndex(essay => normalizePath(essay.url) === currentPath)
  const previous = currentIndex >= 0 ? essays[currentIndex + 1] : undefined
  const next = currentIndex > 0 ? essays[currentIndex - 1] : undefined
  const entries = [
    ...(previous ? [{ label: "Previous essay", essay: previous }] : []),
    ...(next ? [{ label: "Next essay", essay: next }] : []),
  ]

  for (const essay of essays) {
    if (entries.length >= 2) break
    if (normalizePath(essay.url) === currentPath || entries.some(entry => entry.essay.url === essay.url)) continue
    entries.push({ label: essay === essays[0] ? "Latest essay" : "From the archive", essay })
  }
  return entries
})
</script>

<template>
  <section
    class="footer-banner"
    :class="{ 'footer-banner--home': variant === 'home' }"
    aria-labelledby="footer-banner-title"
  >
    <div
      class="footer-banner__content page-container"
      :class="{ 'footer-banner__content--home': variant === 'home' }"
    >
      <template v-if="variant === 'home'">
        <div>
          <h2 id="footer-banner-title">
            My current home
          </h2>
          <p>
            I work in the Distribution and Concurrency (DisCo) research group
            at the Software Languages Lab.
            Our lab explores programming languages and tools for concurrent and distributed systems.
          </p>
          <ArrowLink href="https://soft.vub.ac.be/disco/">
            Explore DisCo
          </ArrowLink>
        </div>
        <div class="footer-banner__affiliations">
          <a
            href="https://soft.vub.ac.be/disco/"
            aria-label="Distribution and Concurrency research group"
          >
            <svg
              class="footer-banner__logo footer-banner__logo--disco"
              viewBox="0 0 2150 516"
              aria-hidden="true"
            >
              <use href="/icons/disco-full.svg#Layer_1" />
            </svg>
          </a>
          <a
            href="https://www.vub.be/"
            aria-label="Vrije Universiteit Brussel"
          >
            <img
              class="footer-banner__logo footer-banner__logo--vub"
              src="/icons/vub_outline.svg"
              alt=""
              aria-hidden="true"
            >
          </a>
        </div>
      </template>
      <template v-else>
        <div>
          <h2 id="footer-banner-title">
            Keep reading
          </h2>
          <ArrowLink
            class="view-all-link footer-banner__more"
            href="/essays/"
            aria-label="View all essays"
          >
            More essays
          </ArrowLink>
        </div>
        <div class="footer-banner__reading">
          <ul class="footer-banner__essays">
            <li
              v-for="entry in recommendations"
              :key="entry.essay.url"
            >
              <a
                class="footer-banner__essay"
                :href="entry.essay.url"
              >
                <span class="footer-banner__label">{{ entry.label }}</span>
                <span class="footer-banner__title underline-link">{{ entry.essay.frontmatter.title }}</span>
              </a>
            </li>
          </ul>
        </div>
      </template>
    </div>
  </section>
</template>

<style scoped>
.footer-banner {
  margin-top: var(--space-12);
  padding-block: var(--space-12);
  color: var(--text);
  background: var(--shallow);
}

.footer-banner--home { padding-bottom: var(--space-16); }

.footer-banner__content {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 2fr);
  align-items: start;
  gap: var(--space-8);
}

h2 {
  margin: 0 0 var(--space-4);
  font-family: var(--serif);
  font-weight: 600;
  line-height: 1.2;
  font-size: 1.5rem;
}

.footer-banner__content--home {
  grid-template-columns: minmax(0, 1fr) 15rem;
  align-items: center;
  gap: var(--space-12);
}

.footer-banner__content--home h2 { font-family: var(--sans-serif); }

p {
  color: var(--subtext);
  font-size: var(--tiny);
  line-height: 1.5;
}

.footer-banner__content--home p { font-family: var(--sans-serif); }

.footer-banner__affiliations {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--space-6);
  padding-left: var(--space-10);
  border-left: 1px solid var(--lines);
}

.footer-banner__logo {
  display: block;
  max-width: 100%;
}

.footer-banner__logo--disco {
  --disco-accent: var(--shade);

  width: 13.5rem;
  height: auto;
  aspect-ratio: 2150 / 516;
  background: transparent;
}

.footer-banner__logo--vub {
  width: 8.5rem;
  height: auto;
  aspect-ratio: 2087.008 / 745.119;
}

a {
  background: transparent;
  border: 0;
  text-decoration: none;
  text-underline-offset: 0.2em;
}

a:hover {
  background: transparent;
  text-decoration-line: underline;
}

a:focus-visible {
  outline: 2px solid currentcolor;
  outline-offset: 4px;
}

.footer-banner__reading {
  --underline-thickness: 1px;

  padding-left: var(--space-8);
  border-left: 1px solid var(--lines);
}

.footer-banner__essays {
  display: grid;
  gap: var(--space-6);
  margin: 0;
  padding: 0;
  list-style: none;
}

.footer-banner__essays li + li {
  padding-top: var(--space-6);
  border-top: 1px solid var(--lines);
}

@media (width > 50rem) {
  .footer-banner__essays li + li {
    margin-left: calc(-1 * var(--space-8));
    padding-left: var(--space-8);
  }
}

.footer-banner__essay {
  display: grid;
  gap: var(--space-1);
  color: var(--text);
}

.footer-banner__essay:hover {
  text-decoration: none;
}

.footer-banner__label {
  font-family: var(--sans-serif);
  font-size: var(--font-size-metadata);
  color: var(--subtext);
}

.footer-banner__more { font-size: var(--font-size-metadata); }

.footer-banner__title {
  width: fit-content;
  font-family: var(--serif);
  font-size: 1.25rem;
  font-weight: 600;
  line-height: 1.3;
}

.footer-banner__essay:is(:hover, :focus-visible) .footer-banner__title::after { width: 100%; }

@media (width <= 34rem) {
  .footer-banner {
    padding-block: var(--space-8);
  }

  .footer-banner--home { padding-bottom: var(--space-12); }

  .footer-banner__content {
    grid-template-columns: minmax(0, 1fr);
    gap: var(--space-4);
  }

  .footer-banner__reading {
    padding: var(--space-6) 0 0;
    border-top: 1px solid var(--lines);
    border-left: 0;
  }

  .footer-banner__affiliations {
    flex-flow: row wrap;
    gap: var(--space-8);
    padding: var(--space-6) 0 0;
    border-left: 0;
  }
}
</style>
