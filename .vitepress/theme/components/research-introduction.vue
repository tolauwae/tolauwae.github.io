<script setup lang="ts">
import {useData} from "vitepress"
import ExternalArrowIcon from "./external-arrow-icon.vue"

const {site} = useData()
</script>

<template>
  <section
    class="research-introduction"
    aria-labelledby="research-introduction-title"
  >
    <div class="research-introduction__inner">
      <div class="research-introduction__content">
        <h2 id="research-introduction-title">
          Understanding software in a changing landscape
        </h2>
        <p>
          My research explores programming languages, testing, and debugging,
          with an interest in how we understand and reason about complex software.
          I am particularly interested in how autonomous coding agents are shaping
          the ways software is developed and understood.
        </p>
        <a
          class="research-introduction__cv underline-link"
          href="/resume.pdf"
          target="_blank"
          rel="noopener"
          aria-label="Curriculum vitae (opens in a new tab)"
        >
          Curriculum vitae
          <ExternalArrowIcon />
        </a>
      </div>
      <img
        class="research-introduction__portrait"
        src="/portrait.png"
        :alt="`Portrait of ${site.title}`"
        width="1024"
        height="1537"
      >
    </div>
  </section>
</template>

<style scoped>
.research-introduction {
  margin-top: var(--space-12);
  color: var(--text-inverse);
  background: #111;
}

.research-introduction__inner {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  max-width: var(--page-max-width);
  min-height: 30rem;
  margin: 0 auto;
}

.research-introduction__content {
  align-self: center;
  padding: var(--space-12) var(--space-12) var(--space-12) var(--space-4);
  font-family: var(--serif);
}

.research-introduction__content h2 {
  max-width: 18rem;
  margin: 0 0 var(--space-6);
  font-family: inherit;
  font-size: 2rem;
  line-height: 1.15;
}

.research-introduction__content p {
  max-width: 25rem;
  margin: 0 0 var(--space-8);
  color: var(--subtext-inverse);
  line-height: 1.5;
}

.research-introduction__cv {
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
  color: var(--text-inverse);
  background: transparent;
  border: 0;
}

.research-introduction__cv:hover { background: transparent; }

.research-introduction__cv:focus-visible {
  outline: 2px solid currentcolor;
  outline-offset: 5px;
}

.research-introduction__cv svg {
  width: 1rem;
  height: 1rem;
  fill: none;
  stroke: currentcolor;
  stroke-width: 1.25;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.research-introduction__portrait {
  display: block;
  place-self: center end;
  width: auto;
  max-width: calc(100% - var(--space-4));
  height: 30rem;
  margin-right: var(--space-4);
  object-fit: contain;
}

@media (width <= 50rem) {
  .research-introduction__inner {
    grid-template-columns: 1fr;
    min-height: 0;
  }

  .research-introduction__content { padding: var(--space-12) var(--space-4); }

  .research-introduction__portrait {
    grid-row: 1;
    width: 100%;
    max-width: none;
    height: clamp(18rem, 80vw, 30rem);
    margin: 0;
    object-fit: cover;
    object-position: center top;
  }
}
</style>
