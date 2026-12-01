import {readFileSync} from "node:fs"
import {createRequire} from "node:module"
import {initSync, parse, type Name} from "@retorquere/bibtex-parser"

export interface Paper {
  key: string
  url: string
  title: string
  authors: string
  type: string
  year: string
  month: number
  venue: string
  abstract: string
  publisher: string
  keywords: string[]
  externalUrl: string
}

const require = createRequire(import.meta.url)
function formatName(name: Name): string {
  return name.name || [name.firstName, name.prefix, name.lastName, name.suffix].filter(Boolean).join(" ")
}

export function loadPapers(): Paper[] {
  initSync({module: readFileSync(require.resolve("@retorquere/bibtex-parser/bibtex_parser_bg.wasm"))})
  const bibliography = parse(readFileSync("data/personal.bib", "utf8"), {fieldMode: {title: "literal"}})
  if (bibliography.errors.length) throw new Error(`Could not parse bibliography: ${bibliography.errors.map(error => error.error).join("; ")}`)
  const slugs = new Set<string>()
  return bibliography.entries.map(({key, type, fields}) => {
    const slug = key.toLowerCase().replace(/[^a-z0-9-]+/g, "-").replace(/^-|-$/g, "")
    if (!slug || slugs.has(slug)) throw new Error(`Duplicate or invalid paper URL for ${key}`)
    slugs.add(slug)
    if (!fields.title) throw new Error(`Missing title for ${key}`)
    const label: Record<string, string> = {article: "Journal article", inproceedings: "Conference paper", phdthesis: "PhD thesis"}
    const subtypeLabel: Record<string, string> = {demo: "Demo paper", workshop: "Workshop paper"}
    return {
      key,
      url: `/papers/${slug}.html`,
      title: fields.title,
      authors: (fields.author || []).map(formatName).join(", "),
      type: subtypeLabel[fields.entrysubtype?.trim().toLowerCase()] || label[type] || type,
      year: fields.year || "",
      month: Number(fields.month) || 0,
      venue: fields.journal || fields.series || fields.booktitle || fields.school?.join(", ") || "",
      abstract: fields.abstract || "",
      publisher: fields.publisher?.join(", ") || "",
      keywords: fields.keywords || [],
      externalUrl: fields.doi ? `https://doi.org/${fields.doi}` : fields.url || (fields.eprinttype === "hdl" && fields.eprint ? `https://hdl.handle.net/${fields.eprint}` : ""),
    }
  }).sort((a, b) => Number(b.year) - Number(a.year) || b.month - a.month || a.key.localeCompare(b.key))
}
