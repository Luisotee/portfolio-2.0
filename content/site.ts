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
  pause: "Stop the movement",
  play: "Start the movement",
  sky: { day: "Make it day", dusk: "Make it sunset", night: "Make it night" },
  season: { winter: "Make it winter", spring: "Make it spring", summer: "Make it summer", autumn: "Make it autumn" },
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

export type ChatStep = {
  /** What the visitor presses, when it isn't the message itself. */
  press?: string
  kind?: "voice" | "place"
  say: string
  reply: string
  /** The document and page the answer comes from. */
  source?: string
}
export type AgentChat = {
  id: "curupira" | "castanha"
  agent: string
  /** Who it is for: the name of its tab. */
  tab: string
  title: string
  members: string
  group: boolean
  /** What is already in the chat. Without a name, the agent said it. */
  opening: { from?: string; text: string }[]
  steps: ChatStep[]
  /** Said by a person in the group once the fire is out. */
  after?: { from: string; text: string }
}
/** Terra Krya's two agents, with the steps they really follow and made-up content. The third step registers it. */
export const chats: AgentChat[] = [
  {
    id: "curupira",
    agent: "Curupira",
    tab: "Fire brigades",
    title: "Fire brigade",
    members: "Curupira and 14 others",
    group: true,
    opening: [
      { from: "Ana", text: "I smell smoke near the river. Can anyone see it?" },
      { from: "João", text: "Not from the village. Who is closer?" },
    ],
    steps: [
      { press: "Report it by voice", kind: "voice", say: "“@Curupira, there’s fire in the dry grass by the river.”", reply: "Where is it? Send me the location here in the chat." },
      { press: "Send the location", kind: "place", say: "Dry field by the river", reply: "Nothing is registered yet.\nType: alert\nPlace: the point you sent\nDescription: fire in dry grass by the river\nShall I register it?" },
      { say: "Yes", reply: "Alert registered on the fire map. The area’s brigade has been told." },
      { say: "@Curupira how wide should a firebreak be?", reply: "At least 3 metres, and wider where the grass is tall.", source: "Brigade manual, page 23" },
    ],
    after: { from: "Ana", text: "It’s out. Everyone is fine, we’re walking back." },
  },
  {
    id: "castanha",
    agent: "Castanha",
    tab: "Nut producers",
    title: "Castanha",
    members: "Prices for Brazil nuts",
    group: false,
    opening: [{ text: "Good morning. Last week nuts sold for about R$ 11 a kilo in your region.\nSold some? Tell me how much, and at what price." }],
    steps: [
      { say: "I sold 50 kg at R$ 12", reply: "Is R$ 12 the price of each kilo, or of the whole sale?" },
      { say: "Each kilo", reply: "Nothing is registered yet.\nSale: 50 kg of Brazil nuts\nPrice: R$ 12 a kilo\nShall I register it?" },
      { say: "Yes", reply: "Registered. It now counts in your region’s price." },
      { say: "Which region pays better?", reply: "This week the region downriver pays R$ 13 a kilo, and yours pays R$ 12." },
    ],
  },
]
export const chatCopy = {
  choose: "Which agent",
  today: "Today",
  again: "Start again",
  note: "There is no app to install: people talk to the agents on WhatsApp. This is a replay in English with made-up content.",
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
/** The page for an address that does not exist. */
export const missing = {
  title: "Nothing is built here",
  text: "This address is not on the map. It may have moved, or have a typo in it.",
  back: "Go to the world",
}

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
