import { create } from "zustand"

/** What the visitor changed. The page writes it and the places in the world act on it. */
type WorldState = {
  /** Terra Krya: 0 nothing, 1 fire seen, 2 agent asks, 3 filed and the truck is on its way, 4 out. */
  fire: 0 | 1 | 2 | 3 | 4
  /** The hour of day the world shows; null follows the clock in Essen. */
  hour: number | null
  /** The place under the pointer, in the scene or on its name. */
  over: string | null
  set: (part: Partial<Omit<WorldState, "set">>) => void
}

export const useWorld = create<WorldState>((set) => ({
  fire: 0,
  hour: null,
  over: null,
  set: (part) => set(part),
}))
