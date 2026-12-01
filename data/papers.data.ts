import {loadPapers} from "./papers"
import type {Paper} from "./papers"

declare const data: Paper[]
export {data}

export default {
  watch: ["./personal.bib"],
  load: loadPapers,
}
