// next.config.ts loads this file: keep its imports relative and dependency-free (no `@/` aliases,
// React or packages), or the config fails to load.
const name = "Luis Otavio"
const jobTitle = "Full-stack and AI engineer"
/** The one canonical origin. Metadata, the sitemap and the domain redirect derive from it. */
const url = "https://www.luisotee.com"

export const site = {
  name,
  firstName: "Luis",
  lastName: "Otavio",
  handle: "luisotee",
  email: "luisotaviomgrcont@gmail.com",
  url,
  /** The bare domain, e.g. for display: "luisotee.com". */
  domain: new URL(url).hostname.replace(/^www\./, ""),
  jobTitle,
  title: `${name}, ${jobTitle}`,
  description: "I build AI agents and the web and mobile apps around them, mostly in TypeScript and Python.",
  copyright: "© 2026 Luis Otavio",
}

/**
 * The résumé PDF on Google Drive, kept in sync with the LaTeX source. The site links to the stable
 * `/resume` path, which next.config.ts redirects here, so the Drive link can change without touching links.
 */
export const resume = {
  path: "/resume",
  driveUrl: "https://drive.google.com/file/d/1R4Tk9eBK8dUH-Q48YtPgJLPymRXUyJUM/view",
}

/** Link previews and structured data. */
export const seo = {
  locale: "en_US",
  location: { locality: "Essen", countryCode: "DE" },
}

export const intro = {
  title: "I build AI agents, and the apps around them.",
  text: "Full-stack and AI engineer in Essen, Germany. EU citizen, happy to relocate.",
  hint: "Every place here is something I built. Pick one.",
}

export const world = {
  clock: (time: string) => `${time} in Essen`,
  sky: { day: "Make it day", dusk: "Make it sunset", night: "Make it night" },
}

/** The apps that run inside the project pages. */
export const apps = {
  mesh: {
    title: "The agent-mesh app, with a lead and its agents at work",
    note: "This is the real app, on a saved example. Open any agent to read what it is doing.",
    larger: "Full screen",
  },
  tour: { title: "The TourLore app, planning a walk in Seville" },
}

/** The brigade's group chat on Terra Krya's page. Sample content. */
export const fire = {
  group: "Fire brigade",
  members: "Curupira and 14 others",
  someone: "Ana",
  smoke: "I smell smoke near the river. Can anyone see it?",
  report: "Report it by voice",
  voice: "“There’s fire in the dry grass by the river, heading for the road.”",
  agent: "Curupira",
  check: "Grass fire by the river, moving toward the road, at your location. Shall I file it?",
  yes: "Yes, file it",
  filed: "Filed. It’s on the map, and the truck is on its way.",
  question: "How wide should a firebreak be in tall grass?",
  answer: "At least twice the height of the grass, and wider when the wind is strong.",
  source: "Brigade manual, page 23",
  again: "Start again",
  note: "There is no app to install: the agent lives in the WhatsApp group. Rebuilt with sample content.",
}

export type ContactKind = "email" | "cv" | "github" | "linkedin"
/** The first one is the main button. */
export const contacts: { kind: ContactKind; label: string; href: string }[] = [
  { kind: "email", label: "Email", href: `mailto:${site.email}` },
  { kind: "cv", label: "CV", href: resume.path },
  { kind: "github", label: "GitHub", href: "https://github.com/Luisotee" },
  { kind: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com/in/luisotee" },
]

/** The end of the home page. */
export const contact = {
  title: "Have something to build?",
  facts: [
    { name: "Work", text: "Full-time or contract. Remote, hybrid or on-site." },
    { name: "Languages", text: "Portuguese (native), English (C2), Spanish (A2), German (A1)." },
  ],
}

/** Interface copy that isn't tied to a single entry. */
export const labels = {
  skipToContent: "Skip to content",
  contact: "Contact",
  own: "My own products",
  company: "Built for companies",
  allWork: "Back to the world",
  workList: "Work",
  did: "What I did",
  builtWith: "Built with",
  next: "Next",
  onGithub: "on GitHub",
  play: "Play",
  pause: "Pause",
  replay: "Play again",
  demoStep: (n: number, caption: string) => `Step ${n}: ${caption}`,
  privacy: "Privacy",
  effective: "Effective",
  copyEmail: "Copy address",
  copied: "Copied",
}
