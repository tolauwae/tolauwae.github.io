import {loadPapers} from "../data/papers"

export default {
  paths() {
    return loadPapers().map(paper => ({params: {paper: paper.url.slice("/papers/".length, -".html".length), title: paper.title}}))
  },
}
