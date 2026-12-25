"use client"

import { Check, GitMerge, Hammer, ListChecks, ScanEye } from "lucide-react"
import { motion } from "motion/react"

import type { SceneProps } from "./parts"
import { cn } from "@/lib/utils"
import { Roll, Show } from "./parts"

const jobs = [
  { name: "Double charge", model: "Gemini", states: ["", "Planning", "Plan in review", "Building", "In review", "Fixing", "Merged"] },
  { name: "Cancel by email", model: "Qwen, on this computer", states: ["", "Building", "Building", "In review", "Merged", "Merged", "Merged"] },
  { name: "Bigger buttons", model: "GLM", states: ["", "Building", "In review", "Merged", "Merged", "Merged", "Merged"] },
]
const icon = { Planning: ListChecks, "Plan in review": ListChecks, Building: Hammer, Fixing: Hammer, "In review": ScanEye, Merged: GitMerge } as Record<string, typeof Hammer>

/** The three tasks and where each one is. */
function Board({ b }: { b: number }) {
  return (
    <>
      {jobs.map((j, i) => {
          const s = j.states[b], Icon = icon[s] ?? Hammer
          return (
            <Show key={j.name} when={b > 0} className={cn("flex items-center gap-3 rounded-lg px-2.5 py-1 @xl:py-1.5 transition-[background-color] duration-300 @xl:py-2.5", s === "Plan in review" && "bg-[#ffc629]/20", i === 0 && b > 2 && b < 6 && "bg-black/25")}>
              <motion.span className="grid size-7 shrink-0 @xl:size-9 place-items-center rounded-full text-[#062b25]" initial={false} animate={{ backgroundColor: s === "Merged" ? "#b79cff" : s === "Plan in review" ? "#ffc629" : "#56dfc4" }}><Icon className="size-4" /></motion.span>
              <span className="flex min-w-0 flex-1 justify-between gap-3 @xl:block"><b className="block">{j.name}</b><span className="block text-white/75 max-@xl:shrink-0"><Roll text={s || "Building"} /><span className="hidden @xl:block">{j.model}</span></span></span>
            </Show>
          )
        })}
    </>
  )
}

/** One agent-mesh run, from the request to the merge. The story is the one on its landing page. */
// 0 request, 1 split, 2 plan, 3 build, 4 review finds a bug, 5 fix, 6 merged
export function MeshScene({ moment: b }: SceneProps) {
  return (
    <div className="flex size-full flex-col overflow-clip rounded-xl bg-[#17161d] text-[clamp(15px,min(2.5cqw,3.5cqh),23px)] leading-snug text-[#f2f0f7] @xl:flex-row">
      <div className="flex flex-col gap-2 bg-[#12403a] p-3 @xl:w-[38%] @xl:gap-3 @xl:p-5">
        <p className="font-bold text-[#56dfc4]">Fix the booking page</p>
        <Board b={b} />
      </div>
      <div className="relative flex min-h-0 flex-1 flex-col gap-3 p-4 @xl:p-6">
        <p className="ml-auto max-w-[88%] rounded-2xl rounded-br-sm bg-[#3c394a] px-4 py-2.5">Some members get charged twice. Find out why and fix it.</p>
        <Show when={b > 0}><b className="text-[#56dfc4]">Lead</b><br />Three tasks. The double charge goes first: it’s about money, so I want a plan before anyone edits.</Show>
        <div className="grid min-h-0 flex-1 *:[grid-area:1/1]">
          <Show when={b === 2} className="flex flex-col items-start justify-center rounded-xl border-2 border-[#ffc629] p-4">
            <b>Plan for the double charge</b>
            <p className="mt-1 text-white/85">Send one payment key with each booking. A repeated key gets the first answer, not a second charge.</p>
            <p className="mt-3 flex items-center gap-2 font-bold text-[#ffc629]"><Check className="size-[1.2em]" />The lead approves it</p>
          </Show>
          <Show when={b === 3} className="flex flex-col justify-center gap-1 rounded-xl bg-black/40 p-4 font-mono text-[0.86em]"><span className="text-white/60">bookings.ts</span><span className="text-[#a5e887]">+ const key = booking.paymentKey</span><span className="text-[#a5e887]">+ if (await seen(key)) return first(key)</span></Show>
          <Show when={b === 4} className="flex flex-col justify-center rounded-xl bg-[#ff8a75] p-4 text-[#360b03]"><b>Claude, reviewing Gemini’s work</b><p className="mt-1">Closing the tab loses the payment key, so the next try charges again. Not ready to merge.</p></Show>
          <Show when={b === 5} className="flex flex-col justify-center gap-1 rounded-xl bg-black/40 p-4 font-mono text-[0.86em]"><span className="text-white/60">bookings.ts</span><span className="text-[#a5e887]">+ await store.save(key) // survives a closed tab</span></Show>
          <Show when={b === 6} className="flex flex-col justify-center rounded-xl bg-[#b79cff] p-4 text-[#1a0b3d]"><b className="flex items-center gap-2"><Check className="size-5" />Merged, all three</b><p className="mt-1">Nobody gets charged twice. The review caught one more way it could happen, and that is fixed too.</p></Show>
        </div>
      </div>
    </div>
  )
}
