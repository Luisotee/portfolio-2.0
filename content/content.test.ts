// Invariants the types can't express. Plain data, no DOM.
import { describe, expect, it } from "vitest"

import { demos } from "./demos"
import { contacts, resume, site } from "./site"
import { smallWorks, works } from "./works"

describe("works", () => {
  it("have unique slugs that work as addresses", () => {
    const slugs = works.map((w) => w.slug)
    expect(new Set(slugs).size).toBe(slugs.length)
    for (const s of slugs) expect(s).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/)
  })

  // CLAUDE.md: throwaway projects are never shown.
  it("leave out the throwaway projects", () => {
    expect([...works, ...smallWorks].map((w) => w.name).filter((n) => /mindprint|brightconnect/i.test(n))).toEqual([])
  })
})

describe("demos", () => {
  it.each(Object.entries(demos))("%s belongs to a work and its still exists", (slug, demo) => {
    expect(works.map((w) => w.slug)).toContain(slug)
    const moments = demo.steps.flatMap((s) => s.moments)
    expect(demo.still).toBeLessThan(moments.length)
    expect(moments.every((ms) => ms > 0)).toBe(true)
  })
})

describe("links", () => {
  const hrefs = [...works.flatMap((w) => (w.link ? [w.link.href] : [])), ...smallWorks.map((w) => w.href), ...contacts.map((c) => c.href), resume.driveUrl, site.url]

  it.each(hrefs.filter((h) => !h.startsWith("/") && !h.startsWith("mailto:")))("%s parses and is https", (href) => {
    expect(URL.canParse(href)).toBe(true)
    expect(new URL(href).protocol).toBe("https:")
  })

  it("mailto links go to the site email", () => {
    for (const href of hrefs.filter((h) => h.startsWith("mailto:"))) expect(href).toBe(`mailto:${site.email}`)
  })
})
