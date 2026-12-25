import { create } from "zustand"

/** What the visitor changed. The panels write it and the places in the world act on it. */
type WorldState = {
  /** agent-mesh: whether another model reviews the work before it ships. */
  review: boolean
  caught: number
  escaped: number
  /** TourLore: hours the visitor has for a walk. */
  hours: number
  /** Terra Krya: 0 nothing, 1 fire seen, 2 agent asks, 3 filed and the truck is on its way, 4 out. */
  fire: 0 | 1 | 2 | 3 | 4
  /** The hour of day the world shows; null follows the clock in Essen. */
  hour: number | null
  /** The place under the pointer, in the scene or on its name. */
  over: string | null
  set: (part: Partial<Omit<WorldState, "set">>) => void
}

export const useWorld = create<WorldState>((set) => ({
  review: true,
  caught: 0,
  escaped: 0,
  hours: 2.5,
  fire: 0,
  hour: null,
  over: null,
  set: (part) => set(part),
}))
