"use client"

import { Check, Mic } from "lucide-react"
import { motion } from "motion/react"

import type { SceneProps } from "./parts"
import { cn } from "@/lib/utils"
import { Show, Typed } from "./parts"

const options = ["Its army lost a war", "Generals had more power than the Senate", "It ran out of land"]

/** The tutor answers from the student's own note, then checks they got it. Rebuilt with sample content. */
// 0 note, 1 question, 2 answer, 3 the source lights up, 4 quiz, 5 the student picks the right one
export function TapnoteScene({ moment: b }: SceneProps) {
  return (
    <div className="flex size-full flex-col overflow-clip rounded-xl border border-white/15 bg-[#120d24] text-[clamp(15px,min(2.5cqw,3.5cqh),23px)] leading-snug text-[#f1ecff] shadow-[0_24px_50px_-24px_rgb(0_0_0/.6)] @xl:flex-row">
      <div className="p-4 @xl:w-[46%] @xl:p-6">
        <p className="flex items-center gap-2 text-[#b79cff]"><Mic className="size-4" />From your lecture recording</p>
        <p className="mt-1 text-[1.35em] leading-tight font-bold">The fall of the Roman Republic</p>
        <p className="mt-3 hidden text-white/80 @xl:block">By 100 BC the Republic ruled most of the Mediterranean, with laws written for a single city.</p>
        <p className="mt-2 @xl:mt-3"><span className="relative rounded px-0.5"><motion.span aria-hidden className="absolute inset-0 origin-left rounded bg-[#6636f0]" initial={false} animate={{ scaleX: b > 2 ? 1 : 0 }} transition={{ duration: 0.5, ease: [0.77, 0, 0.175, 1] }} /><span className="relative">Soldiers were loyal to the general who paid them, not to the Senate.</span></span></p>
        <p className="mt-3 hidden text-white/80 @xl:block">In 49 BC Caesar crossed the Rubicon with his army, and the civil war began.</p>
      </div>
      <div className="flex min-h-0 flex-1 flex-col gap-2.5 bg-white/[0.07] p-4 @xl:gap-3 @xl:p-6">
        <b>Tutor</b>
        <Show when={b > 0} className="ml-auto max-w-[88%] rounded-2xl rounded-br-sm bg-[#6636f0] px-4 py-2">Why did the Republic actually fall?</Show>
        <Show when={b > 1}><Typed on={b > 1} text="Your professor’s point: the army answered to its generals. So when Caesar and the Senate disagreed, he had the soldiers." /></Show>
        <Show when={b > 3} className="mt-auto">
          <b>Quick check: what weakened the Republic most?</b>
          <div className="mt-2 flex flex-col gap-1.5">
            {options.map((o, i) => {
              const right = i === 1 && b > 4
              return <p key={o} className={cn("flex items-center justify-between gap-2 rounded-lg border border-white/25 px-3 py-1.5", right && "border-transparent bg-[#86e35f] text-[#0b2414]")}>{o}{right && <Check className="size-4 shrink-0" />}</p>
            })}
          </div>
        </Show>
      </div>
    </div>
  )
}
