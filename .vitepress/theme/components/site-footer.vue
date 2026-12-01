<script setup lang="ts">
import ExternalArrowIcon from "./external-arrow-icon.vue"
</script>

<template>
  <footer class="site-footer patterned-surface">
    <div class="site-footer__content page-container">
      <div class="navigation-group site-footer__contact">
        <h2>Contact</h2>

        <ul>
          <li>
            <a
              class="underline-link"
              href="mailto:tom.lauwaerts@vub.be"
            >tom.lauwaerts@vub.be</a>
          </li>
          <li>Pleinlaan 2, 1050 Brussels, Belgium</li>
        </ul>
      </div>

      <div class="navigation-group">
        <h2>Elsewhere</h2>
        <ul>
          <li>
            <a
              class="underline-link"
              href="https://scholar.google.com/citations?user=uHdt08sAAAAJ&hl=en&oi=ao"
            >Google Scholar <ExternalArrowIcon /></a>
          </li>
          <li>
            <a
              class="underline-link"
              href="https://github.com/tolauwae"
            >GitHub <ExternalArrowIcon /></a>
          </li>
          <li>
            <a
              class="underline-link"
              href="https://orcid.org/0000-0003-1262-8893"
            >ORCID <ExternalArrowIcon /></a>
          </li>
        </ul>
      </div>

      <div class="navigation-group">
        <h2>About</h2>
        <ul>
          <li>
            <a
              class="underline-link"
              href="/resume.pdf"
              target="_blank"
              rel="noopener"
            >Curriculum vitae <ExternalArrowIcon /></a>
          </li>
          <li>
            <a
              class="underline-link"
              href="/colophon"
            >Colophon</a>
          </li>
        </ul>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.site-footer {
  margin-top: var(--space-12);
  padding-block: var(--space-12);
  color: var(--subtext);
  font-family: var(--sans-serif);
  font-size: 0.875rem;
  line-height: 1.6;
  background: var(--mantle);
}

.site-footer :deep(.navigation-group h2) {
  font-size: inherit;
  font-weight: 700;
}

.site-footer :deep(.navigation-group li) {
  font-size: inherit;
  font-weight: 400;
}

.site-footer__content {
  display: grid;
  grid-template-columns: minmax(0, 3fr) repeat(2, minmax(0, 1fr));
  align-items: start;
  gap: var(--space-8);
}

.site-footer--joined {
  margin-top: 0;
}

a {
  overflow-wrap: anywhere;
}

a:focus-visible {
  outline: 2px solid currentcolor;
  outline-offset: 4px;
}

@media (width <= 50rem) {
  .site-footer__content {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .site-footer__contact {
    grid-column: 1 / -1;
  }
}

@media (width <= 34rem) {
  .site-footer {
    padding-block: var(--space-8);
  }
}
</style>
