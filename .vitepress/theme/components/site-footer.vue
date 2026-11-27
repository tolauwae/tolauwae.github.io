<template>
  <footer class="site-footer patterned-surface">
    <div class="site-footer__content prose-container">
      <div class="site-footer__group site-footer__contact">
        <h2>Contact</h2>

        <ul>
          <li><a href="mailto:tom.lauwaerts@vub.be">tom.lauwaerts@vub.be</a></li>
          <li>Pleinlaan 2, 1050 Brussels, Belgium</li>
        </ul>
      </div>

      <div class="site-footer__group">
        <h2>Elsewhere</h2>
        <ul>
          <li><a href="https://scholar.google.com/citations?user=uHdt08sAAAAJ&hl=en&oi=ao">Google Scholar</a></li>
          <li><a href="https://github.com/tolauwae">GitHub</a></li>
          <li><a href="https://orcid.org/0000-0003-1262-8893">ORCID</a></li>
        </ul>
      </div>

      <div class="site-footer__group">
        <h2>About</h2>
        <ul>
          <li>
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener"
            >Curriculum vitae</a>
          </li>
          <li><a href="/colophon">Colophon</a></li>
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
  border-top: 1px solid var(--lines);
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

.site-footer__group {
  min-width: 0;
}

a {
  color: var(--subtext);
  background: transparent;
  border: 0;
  text-decoration: none;
  text-underline-offset: 0.25em;
  overflow-wrap: anywhere;
}

a:hover {
  color: var(--surface);
  background: transparent;
  text-decoration: underline;
}

a:focus-visible {
  outline: 2px solid currentcolor;
  outline-offset: 4px;
}

h2 {
  margin: 0 0 var(--space-4);
  color: var(--surface);
  font-family: var(--serif);
  font-size: 1.125rem;
  font-weight: 600;
  line-height: 1.3;
}

ul {
  display: grid;
  gap: var(--space-2);
  margin: 0;
  padding: 0;
  list-style: none;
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
