<script setup lang="ts">
import { computed } from "vue"
import { useData } from "vitepress"

const { page } = useData()
const isHome = computed(() => page.value.relativePath === "index.md")
const isEssayIndex = computed(() => page.value.relativePath === "essays/index.md")
const isPresentation = computed(() => page.value.relativePath.startsWith("presentations/"))
</script>

<template>
  <nav
    class="site-nav"
    aria-label="Main navigation"
  >
    <div class="site-nav__content">
      <a
        class="site-nav__brand"
        href="/"
        :aria-current="isHome ? 'page' : undefined"
      >
        <span class="site-nav__name">Tom Lauwaerts</span>
      </a>
      <div class="site-nav__links">
        <a
          class="site-nav__link underline-link"
          href="/essays/"
          :aria-current="isEssayIndex ? 'page' : undefined"
        >Essays</a>
        <a
          class="site-nav__link underline-link"
          href="/presentations/"
          :aria-current="isPresentation ? 'page' : undefined"
        >Presentations</a>
        <span
          class="site-nav__divider"
          aria-hidden="true"
        />
        <a
          class="site-nav__cv"
          href="/resume.pdf"
          target="_blank"
          rel="noopener"
          aria-label="Curriculum vitae (opens in a new tab)"
        >
          <span>CV</span>
          <svg
            class="site-nav__arrow"
            viewBox="0 0 16 16"
            aria-hidden="true"
          >
            <path d="M4 12 12 4M4 4h8v8" />
          </svg>
        </a>
      </div>
    </div>
  </nav>
</template>

<style scoped>
.site-nav {
  position: sticky;
  top: 0;
  z-index: 30;
  display: flex;
  align-items: center;
  box-sizing: border-box;
  width: 100%;
  height: var(--navbar-height);
  flex-shrink: 0;
  padding-inline: var(--space-6);
  color: var(--text);
  font-family: var(--sans-serif);
  border-bottom: 1px solid var(--lines);
}

.site-nav__content {
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
  max-width: var(--page-max-width);
  height: 100%;
  margin: 0 auto;
  gap: var(--space-6);
}

.site-nav a {
  color: inherit;
  background: transparent;
  text-decoration: none;
  border: 0;
  -webkit-tap-highlight-color: transparent;
}

.site-nav a:focus-visible {
  outline: 2px solid currentcolor;
  outline-offset: 5px;
}

.site-nav__brand {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 2px;
  flex-shrink: 0;
}

.site-nav__name {
  font-family: var(--serif);
  font-size: 1.6rem;
  font-weight: 700;
  line-height: 1;
  letter-spacing: -0.035em;
}

.site-nav__links {
  --underline-thickness: 2px;

  display: flex;
  align-items: center;
  gap: var(--space-6);
  font-size: 0.875rem;
  font-weight: 600;
}

.site-nav__link {
  --underline-bottom: var(--space-1);

  display: inline-flex;
  align-items: center;
  min-height: var(--space-10);
}

.site-nav__divider {
  width: 1px;
  height: var(--space-4);
  background: var(--lines);
}

.site-nav .site-nav__cv {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--space-2);
  box-sizing: border-box;
  min-width: var(--space-16);
  min-height: var(--space-8);
  padding: 0 var(--space-4);
  line-height: 1;
  background: var(--mantle);
  border-radius: var(--space-1);
  transition: background-color 180ms ease;
}

.site-nav .site-nav__cv:hover {
  background: var(--lines);
}

.site-nav__arrow {
  display: block;
  flex-shrink: 0;
  width: 0.875rem;
  height: 0.875rem;
  fill: none;
  stroke: currentcolor;
  stroke-width: 1.25;
  stroke-linecap: round;
  stroke-linejoin: round;
}

@media (width <= 34rem) {
  .site-nav {
    padding-inline: var(--space-4);
  }

  .site-nav__content,
  .site-nav__links {
    gap: var(--space-4);
  }

  .site-nav__name {
    font-size: 1.375rem;
  }

  .site-nav__divider {
    display: none;
  }

  .site-nav .site-nav__cv {
    padding-inline: var(--space-3);
  }
}

@media (prefers-reduced-motion: reduce) {
  .site-nav .site-nav__cv {
    transition: none;
  }
}
</style>
