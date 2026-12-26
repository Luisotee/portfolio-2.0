"use client"

import { Flower2, Leaf, Moon, Pause, Play, Snowflake, Sun, Sunset, TreePalm } from "lucide-react"
import dynamic from "next/dynamic"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react"

import { labels, world } from "@/content/site"
import { placeClass } from "@/lib/colors"
import { cn } from "@/lib/utils"
import { orderedWorks, workPath } from "@/lib/works"

import { useWorld } from "./store"
import { useWayOut } from "./way-out"
import type { Sky } from "./world"

/** three.js loads after the text is on screen. */
const World = dynamic(() => import("./world"), { ssr: false })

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

/** The world behind every page. It sits in the shared layout, so it stays while the pages change. */
export function Stage() {
  const path = usePathname()
  const router = useRouter()
  const current = orderedWorks.find((w) => path === workPath(w.slug))?.slug
  const calm = useStill()
  const [paused, setPaused] = useState(false)
  const still = calm || paused
  const clock = useClock()
  const now = useSeason()
  const season = useWorld((s) => s.season) ?? now
  const hour = useWorld((s) => s.hour)
  const set = useWorld((s) => s.set)
  const over = useWorld((s) => s.over)
  const pins = useRef<Record<string, HTMLElement | null>>({})
  const find = useCallback((slug: string) => pins.current[slug] ?? null, [])
  const pick = useCallback((slug: string) => router.push(workPath(slug)), [router])
  const scene = useRef<HTMLDivElement>(null)
  const leave = useWayOut(scene, current)
  const [ready, setReady] = useState(false)
  const sky = hour !== null ? skyAt(hour) : clock ? skyAt(Number(clock.slice(0, 2))) : "day"

  useEffect(() => {
    document.documentElement.dataset.sky = sky
  }, [sky])

  return (
    <div className="fixed inset-0 z-0 h-lvh overflow-clip bg-background">
      <div ref={scene} aria-hidden className={cn("size-full transition-opacity duration-500 [&_*]:touch-pan-y!", over && over !== current ? "cursor-pointer" : current ? "cursor-zoom-out" : "lg:cursor-grab lg:active:cursor-grabbing", ready ? "opacity-100" : "opacity-0")}>
        <World current={current} still={still} sky={sky} season={season} find={find} onPick={pick} onLeave={leave} onReady={() => setReady(true)} />
      </div>
      <nav aria-label={labels.workList} className={cn("transition-opacity duration-500", ready ? "opacity-100" : "pointer-events-none opacity-0")}>
        {orderedWorks.map((w) => (
          <Link
            key={w.slug}
            href={workPath(w.slug)}
            ref={(el) => {
              pins.current[w.slug] = el
            }}
            onPointerEnter={() => set({ over: w.slug })}
            onPointerLeave={() => set({ over: null })}
            aria-current={w.slug === current ? "page" : undefined}
            className={cn("absolute top-0 left-0 flex flex-col items-center before:absolute before:-inset-x-1 before:-top-2.5 before:h-11 lg:before:hidden", w.slug === current && "pointer-events-none opacity-0")}
          >
            <span className={cn("rounded-lg px-2 py-1 text-center text-xs leading-tight font-extrabold whitespace-nowrap transition-transform duration-200 ease-out-strong sm:text-sm lg:px-3 lg:py-1.5 lg:text-base", over === w.slug && "-translate-y-1 scale-112", placeClass[w.color])}>
              {w.name}
              {!current && <span className="hidden text-sm leading-tight font-medium lg:block">{w.short}</span>}
            </span>
            <span className={cn("h-3 w-0.5 lg:h-5", placeClass[w.color])} />
          </Link>
        ))}
      </nav>
      {clock && (
        <div className="absolute right-4 bottom-4 hidden items-center gap-1 rounded-xl bg-ink p-1.5 text-paper lg:flex">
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
              <button type="button" onClick={() => setPaused(!paused)} aria-label={paused ? world.play : world.pause} title={paused ? world.play : world.pause} className="grid size-10 place-items-center rounded-lg hover:bg-paper/20">
                {paused ? <Play className="size-5" /> : <Pause className="size-5" />}
              </button>
            </>
          )}
        </div>
      )}
    </div>
  )
}
