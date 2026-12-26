"use client"

import { Flower2, Leaf, Moon, Pause, Play, Snowflake, Sun, Sunset, TreePalm } from "lucide-react"

import { world } from "@/content/site"

import { useScene } from "./scene"
import { useWorld } from "./store"

/** The hour, the season and the pause. After the page in the document, so the keyboard reaches the
 * page's links first; it comes to the front while the keyboard is on it, as the page may cover it by then. */
export function Controls() {
  const { calm, paused, clock, season, sky } = useScene()
  const set = useWorld((s) => s.set)
  if (!clock) return null
  return (
    <div className="fixed right-4 bottom-4 z-1 has-focus-visible:z-20 hidden items-center gap-1 rounded-xl bg-ink p-1.5 text-paper lg:flex">
      <span className="px-3 text-base font-bold tabular-nums">{world.clock(clock)}</span>
      {([["day", 12, Sun], ["dusk", 17, Sunset], ["night", 22, Moon]] as const).map(([name, h, Icon]) => (
        <button key={name} type="button" onClick={() => set({ hour: h })} aria-label={world.sky[name]} title={world.sky[name]} aria-pressed={sky === name} className="grid size-10 place-items-center rounded-lg hover:bg-paper/20 aria-pressed:bg-paper aria-pressed:text-ink">
          <Icon className="size-5" />
        </button>
      ))}
      <span className="mx-1 h-6 w-px bg-paper/30" />
      {([["winter", Snowflake], ["spring", Flower2], ["summer", TreePalm], ["autumn", Leaf]] as const).map(([name, Icon]) => (
        <button key={name} type="button" onClick={() => set({ season: name })} aria-label={world.season[name]} title={world.season[name]} aria-pressed={season === name} className="grid size-10 place-items-center rounded-lg hover:bg-paper/20 aria-pressed:bg-paper aria-pressed:text-ink">
          <Icon className="size-5" />
        </button>
      ))}
      {!calm && (
        <>
          <span className="mx-1 h-6 w-px bg-paper/30" />
          <button type="button" onClick={() => set({ paused: !paused })} aria-label={paused ? world.play : world.pause} title={paused ? world.play : world.pause} className="grid size-10 place-items-center rounded-lg hover:bg-paper/20">
            {paused ? <Play className="size-5" /> : <Pause className="size-5" />}
          </button>
        </>
      )}
    </div>
  )
}
