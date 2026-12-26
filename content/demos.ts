import type { Demo } from "./types"

const rebuilt = "Rebuilt with sample content."

/** Keyed by the work's slug. Every demo plays by itself, so no step may need a click. */
export const demos: Record<string, Demo> = {
  tourlore: {
    note: "Real screens from the app.",
    steps: [
      { caption: "Ask in your own words: two hours in Seville, history and local food.", moments: [3200] },
      { caption: "An agent searches the map and picks stops that fit the time.", moments: [3400] },
      { caption: "They become a route, in walking order.", moments: [3000] },
      { caption: "At each stop it tells you the story of the place.", moments: [1500] },
    ],
  },
  tapnote: {
    note: rebuilt,
    steps: [
      { caption: "A recorded lecture becomes a note.", moments: [2200] },
      { caption: "The student asks the AI tutor what they didn’t understand.", moments: [1500, 2800] },
      { caption: "The answer comes from their own note, and shows where.", moments: [3000] },
      { caption: "A quick question checks that it stuck.", moments: [2600, 1500] },
    ],
  },
  akdo: {
    note: rebuilt,
    steps: [
      { caption: "A safety procedure becomes a drafted course.", moments: [1300, 600, 600, 1900] },
      { caption: "An expert reads it, comments and rates it.", moments: [3400] },
      { caption: "The lesson gets corrected, and the course goes out.", moments: [2000, 2200] },
      { caption: "Another company signs in and sees none of it.", moments: [1500] },
    ],
  },
  underdogs: {
    note: rebuilt,
    steps: [
      { caption: "A new client signs up. This used to start an afternoon of copying.", moments: [2600] },
      { caption: "Now the routine runs by itself.", moments: [950, 950, 950, 950, 2000] },
      { caption: "And anyone can ask the company’s own documents.", moments: [1500, 1500] },
    ],
  },
  "awana-digital": {
    note: rebuilt,
    steps: [
      { caption: "Someone asks about their territory in a chat.", moments: [900, 2000] },
      { caption: "The agent looks through the reports.", moments: [2400] },
      { caption: "It answers, and shows the place on the map.", moments: [1500] },
    ],
  },
  huawei: {
    note: rebuilt,
    steps: [{ caption: "The tool reads the carrier’s portal, so nobody copies it by hand.", moments: [900, 700, 700, 700, 700, 1500] }],
  },
}
