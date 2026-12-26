"use client"

import { FileText, Lock, Star } from "lucide-react"
import { motion } from "motion/react"

import type { SceneProps } from "./parts"
import { cn } from "@/lib/utils"
import { Roll, Show } from "./parts"

/** A procedure becomes a course, an expert corrects it, and only that client can see it. Rebuilt with sample content. */
// 0 document, 1-3 lessons drafted, 4 expert’s comment, 5 lesson corrected, 6 published, 7 another company signs in
export function AkdoScene({ moment: b }: SceneProps) {
  const other = b > 6
  const lessons = ["Lock and tag the isolator", b > 4 ? "Check the indicator reads zero, twice" : "Check the indicator", "Clear the blockage"]
  return (
    <div className="flex size-full flex-col overflow-clip rounded-xl bg-white text-[clamp(15px,min(2.5cqw,3.5cqh),23px)] leading-snug text-[#0b2414] shadow-[0_24px_50px_-24px_rgb(0_0_0/.5)]">
      <div className="flex items-center gap-1 bg-[#0c2b22] p-2 text-white @xl:px-5">
        <span className="mr-2 hidden @xl:inline">Signed in as</span>
        {["Plant in Essen", "Another company"].map((n, i) => <span key={n} className={cn("rounded-full px-4 py-1.5 font-bold", other === !!i ? "bg-[#86e35f] text-[#0b2414]" : "opacity-70")}>{n}</span>)}
      </div>
      <div className="grid min-h-0 flex-1 *:[grid-area:1/1]">
        <motion.div className="flex min-h-0 flex-col gap-4 p-4 @xl:flex-row @xl:gap-6 @xl:p-6" initial={false} animate={{ opacity: other ? 0 : 1, x: other ? -24 : 0 }} transition={{ duration: 0.25 }} aria-hidden={other}>
          <div className="@xl:w-[34%]">
            <p className="flex items-center gap-2 font-bold"><FileText className="size-4" />Conveyor procedure.pdf</p>
            <p className="mt-2 hidden space-y-3 rounded-lg bg-[#eef3ef] p-3 @xl:block text-[0.92em]"><span className="block">3.1 Isolate and lock the conveyor.</span><span className="block">3.2 Confirm zero energy at the indicator.</span><span className="block">3.3 Remove the obstruction.</span><span className="block">3.4 Two people must be present.</span></p>
          </div>
          <div className="flex min-w-0 flex-1 flex-col gap-2 @xl:gap-3">
            <p className="text-[1.35em] leading-tight font-bold">Clearing a jammed conveyor</p>
            <p><Roll text={b < 4 ? "Drafting the course" : b < 6 ? "With a reviewer" : "Published to 3 production lines"} className={cn("rounded-full px-3 py-0.5 font-bold transition-colors duration-300", b < 4 ? "bg-[#ffe08a]" : b < 6 ? "bg-[#cfe3ff]" : "bg-[#86e35f]")} /></p>
            {lessons.map((l, i) => <Show key={i} when={b > i} className={cn("flex flex-1 flex-wrap content-center items-center gap-x-1.5 rounded-lg border-2 px-3 py-1.5 font-bold @xl:px-4", i === 1 && b > 4 ? "border-[#2fae5a] bg-[#e6f8df]" : "border-[#0b2414]/15")}>Lesson {i + 1}. {i === 1 ? <Roll text={l} className="align-bottom" /> : l}</Show>)}
            <Show when={b > 3} className="mt-1 rounded-lg bg-[#cfe3ff] px-3 py-2"><b>Safety lead</b><span className="ml-2 inline-flex translate-y-0.5 gap-0.5">{[1, 2, 3, 4, 5].map((s) => <Star key={s} className={cn("size-4", s < (b > 4 ? 6 : 4) && "fill-current")} />)}</span><br />Say what it should read. After thirty years I still check it twice.</Show>
          </div>
        </motion.div>
        <motion.div className="grid place-items-center p-6 text-center" initial={false} animate={{ opacity: other ? 1 : 0, x: other ? 0 : 24 }} transition={{ duration: 0.25 }} aria-hidden={!other}>
          <p className="max-w-[30ch] text-lg"><Lock className="mx-auto mb-3 size-8" /><b className="block">No courses here yet</b>This company can’t see the Essen plant’s courses, people or documents.</p>
        </motion.div>
      </div>
    </div>
  )
}
