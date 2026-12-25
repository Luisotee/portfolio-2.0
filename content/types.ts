export type Link = { href: string; label: string }

/** Room colours. Each one has a ground and an ink in app/globals.css and classes in lib/colors.ts. */
export type RoomColor = "mint" | "coral" | "amber" | "violet" | "lime" | "rose" | "sky" | "sand"

export type Work = {
  /** Also the address: /work/<slug>. */
  slug: string
  name: string
  /** "own" is something Luis made for himself, "company" is work for someone else. */
  kind: "own" | "company"
  color: RoomColor
  role: string
  /** "Open source" or "Before launch" for own products, the country for companies. */
  where: string
  when: string
  /** What Luis did, in one line. */
  head: string
  /** What the product or company is, for someone who has never heard of it. */
  what: string
  did: string[]
  result: string
  /** Each tool with what it does in this piece of work. */
  tools: { name: string; use: string }[]
  link?: Link
}

/** A smaller own project that links straight to its code instead of having a room. */
export type SmallWork = { name: string; text: string; href: string }

export type DemoStep = {
  caption: string
  /** How long each moment of this step stays on screen, in ms. A scene draws moment 0, 1, 2… across all steps. */
  moments: number[]
}
export type Demo = {
  steps: DemoStep[]
  /** Shown under the demo: whether these are real screens or a rebuild. */
  note: string
  /** The moment a closed room shows. */
  still: number
  /** Which edge of the scene a closed room shows. */
  stillEdge?: "top" | "bottom"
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
