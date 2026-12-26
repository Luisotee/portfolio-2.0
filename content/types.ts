export type Link = { href: string; label: string }

/** The colour of a place and its page. Each one has a ground and an ink in app/globals.css and classes in lib/colors.ts. */
export type PlaceColor = "mint" | "coral" | "amber" | "violet" | "lime" | "rose" | "sky" | "sand" | "red"

export type Work = {
  /** Also the address: /work/<slug>. */
  slug: string
  name: string
  /** "own" is something Luis made for himself, "company" is work for someone else. */
  kind: "own" | "company"
  color: PlaceColor
  role: string
  /** "Open source" or "Before launch" for own products, the country for companies. */
  where: string
  when: string
  /** Three or four words under the name in the world. */
  short: string
  /** What Luis did, in one line. */
  head: string
  /** What the product or company is, for someone who has never heard of it. */
  what: string
  did: string[]
  result: string
  /** Each tool with what it does in this piece of work. */
  tools: { name: string; use: string }[]
  link?: Link
  /** Smaller projects shown together in one place, each linking to its code. */
  parts?: { name: string; text: string; href: string }[]
}

export type DemoStep = {
  caption: string
  /** How long each moment of this step stays on screen, in ms. A scene draws moment 0, 1, 2… across all steps. */
  moments: number[]
}
export type Demo = {
  steps: DemoStep[]
  /** Shown under the demo: whether these are real screens or a rebuild. */
  note: string
}

export type PrivacyPolicy = {
  path: string
  title: string
  description: string
  /** The day the policy took effect, YYYY-MM-DD. Update it whenever the wording changes. */
  effective: `${number}-${number}-${number}`
  intro: string
  sections: {
    title: string
    paragraphs: string[]
    link?: Link
  }[]
}
