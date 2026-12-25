import { works } from "@/content/works"

export const ownWorks = works.filter((w) => w.kind === "own")
export const companyWorks = works.filter((w) => w.kind === "company")
/** The one order used everywhere, on every page. */
export const orderedWorks = [...ownWorks, ...companyWorks]

export const findWork = (slug: string) => works.find((w) => w.slug === slug)
export const workPath = (slug: string) => `/work/${slug}`
export const nextWork = (slug: string) => orderedWorks[(orderedWorks.findIndex((w) => w.slug === slug) + 1) % orderedWorks.length]
