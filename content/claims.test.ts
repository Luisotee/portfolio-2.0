// Every figure in a piece of work must be on the résumé.
// The résumé repo is private, so this reads a local checkout and skips when there is none (CI, Vercel).
// It proves the site agrees with the résumé, not that either is true. Limits: figures match by value alone, so a
// small number (a lone 5) matches loosely and "+" is ignored; a year is stripped only after a month name or in a
// range, so a bare year elsewhere ("since 2023") counts as a figure.
import { existsSync, readFileSync } from "node:fs"
import { resolve } from "node:path"
import { fileURLToPath } from "node:url"

import { describe, expect, it } from "vitest"

import { smallWorks, works } from "./works"

const repoRoot = fileURLToPath(new URL("..", import.meta.url))

function resumePath() {
  const fromEnv = process.env.RESUME_TEX
  if (fromEnv) {
    if (!existsSync(fromEnv)) throw new Error(`RESUME_TEX points at a missing file: ${fromEnv}`)
    return fromEnv
  }
  const sibling = resolve(repoRoot, "../Resume/resume.tex")
  return existsSync(sibling) ? sibling : undefined
}

const year = String.raw`(?:19|20)\d{2}`
/** A year after a month name ("May 2024"), or a year range ("2025–26", "2019 -- 2023", "Jul 2026 -- Present"). */
const dates = new RegExp(
  String.raw`\b(?:(?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*\.?\s+${year}|${year}\s*(?:–|—|-{1,3})\s*(?:${year}|\d{2}|Present))\b`,
  "g"
)

/** Number tokens with dates and thousands commas removed: "8,500+ in 2025–26" → ["8500"], "2,000 users" → ["2000"]. */
const figures = (text: string) =>
  (text.replace(dates, " ").match(/\d+(?:[.,]\d+)*/g) ?? []).map((t) => t.replace(/,/g, ""))

const tex = resumePath()

describe.skipIf(!tex)("figures match the résumé (runs only with RESUME_TEX or ../Resume/resume.tex)", () => {
  // The body only: the preamble's 10pt/12pt would match anything.
  const body = tex ? readFileSync(tex, "utf8").split("\\begin{document}")[1] ?? "" : ""
  const onResume = new Set(figures(body))

  it.each(works)("$name", ({ head, what, did, result, tools }) => {
    const missing = [head, what, ...did, result, ...tools.map((t) => t.use)].flatMap((line) =>
      figures(line)
        .filter((n) => !onResume.has(n))
        .map((n) => `${n} in "${line}"`)
    )
    expect(missing, "add the figure to the résumé or take it out").toEqual([])
  })

  it.each(smallWorks)("$name", ({ text }) => {
    expect(figures(text).filter((n) => !onResume.has(n))).toEqual([])
  })
})

describe("figures()", () => {
  it("strips dates but keeps figures that look like years", () => {
    expect(figures("8,500+ messages in 2025–26")).toEqual(["8500"])
    expect(figures("merged May 2024, since Jan 2023")).toEqual([])
    expect(figures("2019 -- 2023 and Jul 2026 -- Present")).toEqual([])
    expect(figures("2000+ users")).toEqual(["2000"])
  })
})
