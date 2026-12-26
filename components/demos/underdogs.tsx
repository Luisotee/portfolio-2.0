"use client"

import { CalendarClock, Check, FileSignature, MessageCircle, UserPlus } from "lucide-react"
import { motion } from "motion/react"

import type { SceneProps } from "./parts"
import { Show, Typed } from "./parts"

const steps = [
  { Icon: UserPlus, text: "Added to the CRM", old: "Typed by hand" },
  { Icon: FileSignature, text: "Contract filled in and sent", old: "Copied from the last one" },
  { Icon: MessageCircle, text: "Team told in the chat", old: "Whoever remembered" },
  { Icon: CalendarClock, text: "First call booked for Thursday", old: "Three emails" },
]

/** One routine running by itself, then a question to the company chatbot. Rebuilt with sample content. */
// 0 waits a moment, 1-4 one step each, 5 done, 6 question, 7 answer
export function UnderdogsScene({ moment: b }: SceneProps) {
  return (
    <div className="flex size-full flex-col gap-3 text-[clamp(15px,min(2.5cqw,3.5cqh),23px)] leading-snug text-[#2a0512] @xl:flex-row @xl:gap-5">
      <div className="flex shrink-0 flex-col rounded-xl bg-white @xl:shrink p-4 shadow-[0_24px_50px_-24px_rgb(0_0_0/.5)] @xl:flex-[1.35] @xl:p-6">
        <p className="text-[1.35em] leading-tight font-bold">Marta signs up as a client</p>
        <ol className="relative mt-3 flex flex-1 flex-col justify-between gap-2">
          <span aria-hidden className="absolute top-4 bottom-4 left-[17px] w-1 rounded bg-[#2a0512]/12"><motion.span className="block size-full origin-top rounded bg-[#d3215f]" initial={false} animate={{ scaleY: Math.min(1, Math.max(0, b - 1) / 3) }} transition={{ duration: 0.6, ease: [0.77, 0, 0.175, 1] }} /></span>
          {steps.map(({ Icon, text, old }, i) => {
            const done = b > i
            return (
              <li key={text} className="relative flex items-center gap-3">
                <motion.span className="grid size-[38px] shrink-0 place-items-center rounded-full" initial={false} animate={{ backgroundColor: done ? "#d3215f" : "#f3e3e9", color: done ? "#ffffff" : "#2a0512", scale: done ? [1, 1.18, 1] : 1 }} transition={{ duration: 0.35 }}>{done ? <Check className="size-5" /> : <Icon className="size-5" />}</motion.span>
                <span className="grid min-w-0 flex-1 *:[grid-area:1/1]">
                  <motion.span initial={false} animate={{ opacity: done ? 0 : 1 }} className="opacity-70">Before: {old.toLowerCase()}</motion.span>
                  <motion.b initial={false} animate={{ opacity: done ? 1 : 0, x: done ? 0 : -8 }} aria-hidden={!done}>{text}</motion.b>
                </span>
              </li>
            )
          })}
        </ol>
        <Show when={b > 4} className="mt-3 hidden rounded-lg bg-[#ffe0ea] px-3 py-2 font-bold @xl:block">Done in seconds. Nobody had to do anything.</Show>
      </div>
      <div className="flex flex-1 flex-col justify-end gap-2 rounded-xl bg-[#3a0619] p-4 text-white @xl:p-6">
        <b>Ask the company</b>
        <Show when={b > 5} className="ml-auto max-w-[90%] rounded-2xl rounded-br-sm bg-[#ff8fb8] px-4 py-2 text-[#2a0512]">Where’s the contract template for partners?</Show>
        <Show when={b > 6}><Typed on={b > 6} text="In the shared drive, under Legal. Use the version from March: the older one has the wrong address." /></Show>
      </div>
    </div>
  )
}
