import { create } from "zustand"

import type { Season } from "./land"

/** What the visitor changed. The page writes it and the places in the world act on it. */
type WorldState = {
  /** Terra Krya: 0 burning, 1 reported, 2 placed on the map, 3 registered and the brigade is at work, 4 out. */
  fire: 0 | 1 | 2 | 3 | 4
  /** Terra Krya: a sale of Brazil nuts is registered. */
  nuts: boolean
  /** The hour of day the world shows; null follows the clock in Essen. */
  hour: number | null
  /** The season the town has; null follows the calendar in Essen. */
  season: Season | null
  /** The visitor stopped the movement. */
  paused: boolean
  /** How far a pinch has pulled the camera back, 0 to 1. */
  pull: number
  /** The place under the pointer, in the scene or on its name. */
  over: string | null
  set: (part: Partial<Omit<WorldState, "set">>) => void
}

export const useWorld = create<WorldState>((set) => ({
  fire: 0,
  nuts: false,
  hour: null,
  season: null,
  paused: false,
  pull: 0,
  over: null,
  set: (part) => set(part),
}))
