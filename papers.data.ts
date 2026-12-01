import {Parser} from "htmlparser2"

const scholarProfile = "https://scholar.google.com/citations?user=uHdt08sAAAAJ&hl=en&view_op=list_works&sortby=pubdate"

type Paper = {title: string, url: string, authors: string, year: string}

// Used when Scholar is unavailable during a build; ordered as on the profile.
const fallbackPapers: Paper[] = [
  {
    title: "Remote Concolic Multiverse Debugging--Extended Version with Additional Appendices",
    url: "https://scholar.google.com/citations?view_op=view_citation&user=uHdt08sAAAAJ&citation_for_view=uHdt08sAAAAJ:Y0pCki6q_DkC",
    authors: "M Steevens, T Lauwaerts, C Scholliers",
    year: "2026",
  },
  {
    title: "DEBT 2025–Third Workshop on Future Debugging Techniques Preface",
    url: "https://scholar.google.com/citations?view_op=view_citation&user=uHdt08sAAAAJ&citation_for_view=uHdt08sAAAAJ:eQOLeE2rZwMC",
    authors: "BK Ozkan, T Lauwaerts",
    year: "2026",
  },
  {
    title: "Remote Concolic Multiverse Debugging (Artifact)",
    url: "https://doi.org/10.4230/DARTS.12.1.11",
    authors: "M Steevens, T Lauwaerts, C Scholliers",
    year: "2026",
  },
]

function parsePapers(html: string): Paper[] {
  const papers: Paper[] = []
  let paper: Paper | undefined
  let capture: "title" | "authors" | "year" | undefined
  let inYearCell = false
  let hasAuthors = false

  const parser = new Parser({
    onopentag(name, attributes) {
      const classes = (attributes.class || "").split(/\s+/)
      if (name === "tr" && classes.includes("gsc_a_tr")) {
        paper = {title: "", url: "", authors: "", year: ""}
        hasAuthors = false
      } else if (paper && name === "a" && classes.includes("gsc_a_at")) {
        const url = new URL(attributes.href, "https://scholar.google.com")
        if (url.origin === "https://scholar.google.com") paper.url = url.href
        capture = "title"
      } else if (paper && name === "div" && classes.includes("gs_gray") && !hasAuthors) {
        capture = "authors"
        hasAuthors = true
      } else if (paper && name === "td" && classes.includes("gsc_a_y")) {
        inYearCell = true
      } else if (paper && inYearCell && name === "span") {
        capture = "year"
      }
    },
    ontext(text) {
      if (paper && capture) paper[capture] += text
    },
    onclosetag(name) {
      if ((name === "a" && capture === "title") || (name === "div" && capture === "authors") || (name === "span" && capture === "year")) capture = undefined
      if (name === "td") inYearCell = false
      if (name === "tr" && paper) {
        if (paper.title.trim() && paper.url && paper.year.trim()) {
          papers.push({title: paper.title.trim(), url: paper.url, authors: paper.authors.trim(), year: paper.year.trim()})
        }
        paper = undefined
      }
    },
  }, {decodeEntities: true})
  parser.end(html)
  return papers.slice(0, 3)
}

export default {
  async load(): Promise<Paper[]> {
    try {
      const response = await fetch(scholarProfile, {signal: AbortSignal.timeout(10000)})
      if (!response.ok) throw new Error(`Scholar returned HTTP ${response.status}`)
      const papers = parsePapers(await response.text())
      if (papers.length < 3) throw new Error("Scholar returned fewer than three dated entries")
      return papers
    } catch (error) {
      console.warn("Could not load Google Scholar; using saved publication details:", error)
      return fallbackPapers
    }
  },
}
