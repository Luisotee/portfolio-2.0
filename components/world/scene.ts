"use client"

import { useSyncExternalStore } from "react"

import { useWorld } from "./store"
import type { Sky } from "./world"

const skyAt = (h: number): Sky => (h >= 9 && h < 16 ? "day" : h >= 7 && h < 18 ? "dusk" : "night")

const reduced = "(prefers-reduced-motion: reduce)"
const useStill = () =>
  useSyncExternalStore(
    (f) => {
      const q = matchMedia(reduced)
      q.addEventListener("change", f)
      return () => q.removeEventListener("change", f)
    },
    () => matchMedia(reduced).matches,
    () => false
  )

const essen = new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/Berlin", hour: "2-digit", minute: "2-digit" })
const tick = (f: () => void) => {
  const id = setInterval(f, 10_000)
  return () => clearInterval(id)
}
const useClock = () => useSyncExternalStore(tick, () => essen.format(Date.now()), () => null)

const month = new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/Berlin", month: "numeric" })
const seasonNow = () => (["winter", "spring", "summer", "autumn"] as const)[Math.floor((Number(month.format(Date.now())) % 12) / 3)]
const useSeason = () => useSyncExternalStore(tick, seasonNow, () => "summer" as const)

/** What the world shows now: the visitor's choices, or else the hour and season in Essen. */
export function useScene() {
  const calm = useStill()
  const clock = useClock()
  const now = useSeason()
  const season = useWorld((s) => s.season) ?? now
  const hour = useWorld((s) => s.hour)
  const paused = useWorld((s) => s.paused)
  const sky = hour !== null ? skyAt(hour) : clock ? skyAt(Number(clock.slice(0, 2))) : "day"
  return { calm, still: calm || paused, paused, clock, season, sky }
}
