<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref, watch } from "vue"
import { useData } from "vitepress"
import {homeLinks} from "../home-links"
import ExternalArrowIcon from "./external-arrow-icon.vue"

const { page } = useData()
const emit = defineEmits<{ 'explore-height': [height: number] }>()
const isHome = computed(() => page.value.relativePath === "index.md")
const exploreOpen = ref(false)
const navbar = ref<HTMLElement | null>(null)
const exploreButton = ref<HTMLButtonElement | null>(null)
const exploreMenu = ref<HTMLElement | null>(null)
let menuObserver: ResizeObserver | undefined
const groups = ["Content", "About"].map(title => ({
  title,
  links: homeLinks.filter(link => link.group === title),
}))

function openOnHover(event: PointerEvent) {
  if (event.pointerType !== "touch") exploreOpen.value = true
}

function closeOnLeave(event: PointerEvent) {
  if (event.pointerType !== "touch" && !navbar.value?.querySelector(":focus-visible")) exploreOpen.value = false
}

function closeOnFocusLeave(event: FocusEvent) {
  if (!navbar.value?.contains(event.relatedTarget as Node | null)) exploreOpen.value = false
}

function closeOnOutsidePress(event: PointerEvent) {
  if (event.target instanceof Node && !navbar.value?.contains(event.target)) exploreOpen.value = false
}

function closeExplore() {
  exploreOpen.value = false
  exploreButton.value?.focus()
}

watch(() => page.value.relativePath, () => { exploreOpen.value = false })
function reportExploreHeight() {
  emit("explore-height", exploreOpen.value ? exploreMenu.value?.offsetHeight ?? 0 : 0)
}

watch(exploreOpen, reportExploreHeight, {flush: "post"})
onMounted(() => {
  document.addEventListener("pointerdown", closeOnOutsidePress)
  menuObserver = new ResizeObserver(reportExploreHeight)
  if (exploreMenu.value) menuObserver.observe(exploreMenu.value)
})
onUnmounted(() => {
  document.removeEventListener("pointerdown", closeOnOutsidePress)
  menuObserver?.disconnect()
})
</script>

<template>
  <nav
    ref="navbar"
    class="site-nav"
    :class="{ 'site-nav--exploring': exploreOpen }"
    aria-label="Main navigation"
    @pointerleave="closeOnLeave"
    @focusout="closeOnFocusLeave"
    @keydown.esc.stop.prevent="closeExplore"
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
        <div
          class="site-nav__explore"
          @pointerenter="openOnHover"
        >
          <button
            ref="exploreButton"
            class="site-nav__link site-nav__explore-trigger underline-link"
            type="button"
            aria-controls="explore-menu"
            :aria-expanded="exploreOpen"
            @click="exploreOpen = !exploreOpen"
          >
            Explore
          </button>
          <div
            id="explore-menu"
            ref="exploreMenu"
            class="site-nav__menu"
            :class="{ 'site-nav__menu--open': exploreOpen }"
            :inert="!exploreOpen"
          >
            <div class="site-nav__menu-content page-container">
              <div
                v-for="group in groups"
                :key="group.title"
                class="site-nav__menu-group"
              >
                <h2>{{ group.title }}</h2>
                <ul>
                  <li
                    v-for="link in group.links"
                    :key="link.title"
                  >
                    <a
                      class="underline-link"
                      :href="link.href"
                      @click="exploreOpen = false"
                    >{{ link.title }}<ExternalArrowIcon v-if="!link.href.startsWith('/')" /></a>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
        <span
          class="site-nav__divider"
          aria-hidden="true"
        />
        <a
          class="site-nav__link site-nav__cv underline-link"
          href="/resume.pdf"
          target="_blank"
          rel="noopener"
          aria-label="Curriculum vitae (opens in a new tab)"
        >
          <span>CV</span>
          <ExternalArrowIcon />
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
  padding-inline: var(--space-4);
  color: var(--text);
  font-family: var(--sans-serif);
}

.site-nav__content {
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
  max-width: calc(var(--page-max-width) - 2 * var(--space-4));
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

.site-nav__brand {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 2px;
  flex-shrink: 0;
}

.site-nav__name {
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

.site-nav__explore-trigger {
  padding: 0;
  color: inherit;
  font: inherit;
  background: transparent;
  border: 0;
  cursor: pointer;
}

.site-nav__explore-trigger:focus-visible {
  outline: 2px solid currentcolor;
  outline-offset: 5px;
}

.site-nav__menu {
  position: absolute;
  inset: 100% 0 auto;
  color: var(--subtext);
  visibility: hidden;
  opacity: 0;
  clip-path: inset(0 0 100%);
  transition: clip-path 220ms ease, opacity 220ms ease, visibility 220ms;
}

.site-nav__menu--open {
  visibility: visible;
  opacity: 1;
  clip-path: inset(0);
}

.site-nav__menu-content {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: var(--space-8);
  padding-block: var(--space-8);
}

.site-nav__menu-group h2 {
  margin: 0 0 var(--space-4);
  padding-bottom: var(--space-2);
  color: var(--text);
  font-family: var(--sans-serif);
  font-size: 0.875rem;
  font-weight: 400;
  line-height: 1.3;
  border-bottom: 1px solid var(--text);
}

.site-nav__menu-group ul {
  display: grid;
  gap: var(--space-2);
  margin: 0;
  padding: 0;
  list-style: none;
}

.site-nav__menu-group a {
  display: inline-flex;
  align-items: center;
  gap: var(--space-1);
  color: var(--surface);
  font-family: var(--serif);
  font-size: 1.125rem;
  font-weight: 600;
}

.site-nav a:focus-visible {
  outline: 2px solid currentcolor;
  outline-offset: 5px;
}

.site-nav .site-nav__cv {
  gap: var(--space-2);
}

.site-nav__divider {
  width: 1px;
  height: var(--space-4);
  background: var(--lines);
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

  .site-nav__divider { display: none; }

}

@media (prefers-reduced-motion: reduce) {
  .site-nav__menu { transition: none; }
}
</style>
