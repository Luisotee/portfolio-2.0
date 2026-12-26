"use client"

import { Pause, Play, RotateCcw } from "lucide-react"
import { motion, useInView } from "motion/react"
import { useEffect, useRef, useState, useSyncExternalStore } from "react"

import { labels } from "@/content/site"
import type { Demo } from "@/content/types"
import { cn } from "@/lib/utils"

import { Scene } from "./scene"

const reduced = "(prefers-reduced-motion: reduce)"
const watch = (onChange: () => void) => {
  const query = matchMedia(reduced)
  query.addEventListener("change", onChange)
  return () => query.removeEventListener("change", onChange)
}
/** Unlike Motion's useReducedMotion, false while hydrating, so the first render matches the server's HTML. */
const useStill = () => useSyncExternalStore(watch, () => matchMedia(reduced).matches, () => false)

/**
 * Plays a demo by itself once it is in view, with a line saying what is happening. The bar works like a
 * video's: pause, replay, or jump to a step. With reduced motion it opens on the last step and waits.
 */
export function DemoPlayer({ slug, demo, className }: { slug: string; demo: Demo; className?: string }) {
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { amount: 0.4 })
  const still = useStill()
  const [moment, setMoment] = useState(0)
  const [paused, setPaused] = useState(false)
  const [touched, setTouched] = useState(false)

  const waits = demo.steps.flatMap((s) => s.moments)
  const last = waits.length - 1
  const now = still && !touched ? last : moment
  const starts = demo.steps.map((_, i) => demo.steps.slice(0, i).reduce((n, s) => n + s.moments.length, 0))
  const step = starts.findLastIndex((s) => s <= now)
  const ended = now === last
  const playing = inView && !paused && !ended && !(still && !touched)
  const wait = waits[now]

  useEffect(() => {
    if (!playing) return
    const timer = setTimeout(() => setMoment((m) => Math.min(m + 1, last)), wait)
    return () => clearTimeout(timer)
  }, [playing, now, wait, last])

  const go = (to: number) => {
    setTouched(true)
    setMoment(to)
    setPaused(false)
  }
  const Icon = ended ? RotateCcw : paused ? Play : Pause

  return (
    <figure ref={ref} className={cn("flex min-w-0 flex-col", className)}>
      <div className="min-h-0 flex-1">
        <Scene slug={slug} moment={now} />
      </div>
      <figcaption className="pt-4">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => (ended ? go(0) : setPaused(!paused))}
            aria-label={ended ? labels.replay : paused ? labels.play : labels.pause}
            className="grid size-11 shrink-0 place-items-center rounded-full bg-current/12 transition-transform active:scale-95"
          >
            <Icon className="size-5" />
          </button>
          <div className="flex flex-1 gap-1.5">
            {demo.steps.map((s, i) => {
              const done = now - starts[i] + (ended ? 1 : 0)
              return (
                <button
                  key={s.caption}
                  type="button"
                  onClick={() => go(starts[i])}
                  aria-label={labels.demoStep(i + 1, s.caption)}
                  aria-current={i === step ? "step" : undefined}
                  className="group flex h-11 flex-1 items-center"
                >
                  <span className="h-1.5 w-full overflow-hidden rounded-full bg-current/20 group-hover:bg-current/35">
                    <motion.span
                      className="block size-full origin-left bg-current"
                      initial={false}
                      animate={{ scaleX: i < step ? 1 : i > step ? 0 : Math.min(1, (done + (playing ? 1 : 0)) / s.moments.length) }}
                      transition={{ duration: i === step && playing ? wait / 1000 : 0.15, ease: "linear" }}
                    />
                  </span>
                </button>
              )
            })}
          </div>
        </div>
        <p className="mt-1 min-h-[3lh] text-lg leading-snug font-bold sm:min-h-[1lh]">{demo.steps[step].caption}</p>
        <p className="text-base">{demo.note}</p>
      </figcaption>
    </figure>
  )
}
