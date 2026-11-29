<script setup lang="ts">
import EssayList from "./components/essay-list.vue"
import PageHeader from "./components/page-header.vue"
import ArrowLink from "./components/arrow-link.vue"
import PresentationList from "./components/presentation-list.vue"
</script>

<template>
  <section class="home">
    <PageHeader variant="overview">
      <div class="home__intro">
        <div>
          <h1>Tom Lauwaerts</h1>
          <p>          I am a postdoctoral researcher at the Software Languages Lab (SOFT) of the Vrije Universiteit Brussel.</p>
        </div>
      </div>
    </PageHeader>

    <div class="home__content prose-container">
      <section class="portrait-cell section__fullwidth">
        <div
          id="resume"
          class="glass"
        >
          <div>
            <h3>I build tools for understanding software.</h3>
            <p>
              My research explores programming languages, testing, and debugging,
              with a focus on making complex software easier to reason about.
            </p>
            <a
              class="resume-button underline-link"
              href="/resume.pdf"
              target="_blank"
            >
              Curriculum Vitae
              <svg
                class="button__icon"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path d="M14 6 20 12l-6 6M4 12h16" />
              </svg>
            </a>
          </div>
          <img
            class="portrait"
            src="/portrait.png"
            alt="Portrait of Tom Lauwaerts"
            width="256"
            height="384"
          >
        </div>
      </section>

      <section
        class="home__section section__fullwidth"
        aria-labelledby="essays-heading"
      >
        <span
          id="essays-heading"
          class="section-heading"
        ><h3>Latest Essays</h3><ArrowLink
          class="home__more"
          href="/essays/"
        >All essays</ArrowLink></span>
        <EssayList :limit="2" />
      </section>
      <section
        class="home__section section__fullwidth"
        aria-labelledby="presentations-heading"
      >
        <span
          id="presentations-heading"
          class="section-heading"
        ><h3>Latest Presentations</h3><ArrowLink
          class="home__more"
          href="/presentations/"
        >All presentations</ArrowLink></span>
        <PresentationList :limit="2" />
      </section>
    </div>
  </section>
</template>

<style scoped>
#resume {
    display: grid;
    grid-template-columns: minmax(0, 1fr) auto;
    align-items: center;
    gap: var(--space-8);
    color: var(--text);
    padding: var(--space-8);
}

#resume h3 {
    margin: 0 0 var(--space-4);
    font-family: var(--serif);
    font-size: var(--font-size-resume-heading);
    line-height: 1.3;
}

.resume-button {
    --underline-thickness: 2px;

    display: inline-flex;
    align-items: center;
    gap: var(--space-2);
    color: var(--text);
    font-weight: bold;
    background-color: transparent;
    border: none;
}

.button__icon {
    width: 1.1em;
    height: 1.1em;
    fill: none;
    stroke: currentcolor;
    stroke-width: 2.5;
    stroke-linecap: round;
    stroke-linejoin: round;
}

.resume-button:hover {
    background: transparent;
    color: var(--text);
}

section {
    margin-bottom: var(--space-8);
}

.portrait {
    anchor-name: --portrait;
    border-radius: var(--space-2);
}

.portrait-cell {
    position: relative;
    z-index: 1;
    display: grid;
    place-items: center;
    margin-top: calc(-1 * var(--space-16));
}

.home__intro {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-8);
  padding-bottom: var(--space-16);
}

.home__intro h1 {
  margin: 0;
  font-family: var(--serif);
  font-size: var(--title);
  line-height: 1.2;
}

.home__intro p {
  margin: var(--space-4) 0 0;
  color: var(--subtext);
}

#resume p {
  color: var(--subtext);
}

img.portrait {
  object-fit: cover;
  object-position: center top;
}

.home__content {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--space-2);
  padding-bottom: var(--space-24);
  color: var(--text);
}

.section__fullwidth {
  grid-column: 1 / -1;
}

.home__links {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-6);
}

.home__links a {
  background: transparent;
  font-size: var(--tiny);
  border-bottom: none;
  border-bottom: 1px solid white;
}

.home__more {
  margin: auto 0;
  justify-self: end;
}

@media (width <= 34rem) {
  #resume {
    grid-template-columns: 1fr;
  }

  .portrait {
    grid-row: 1;
    width: 100%;
    height: 16rem;
  }

  img.portrait {
      margin: 0 auto;
    }
}

@media (width <= 62rem) {
.home__intro {
    align-items: flex-start;
  }

  .home__intro h1 {
    font-size: var(--font-size-title-mobile);
  }


  img.portrait {
      max-width: min(100%, 256px);
      height: auto;
      aspect-ratio: 1 / 1;
  }
}
</style>
