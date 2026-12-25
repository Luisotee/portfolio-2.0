"use client"

import { FileText, Mic, Users } from "lucide-react"
import { motion } from "motion/react"
import { useState } from "react"

import { fire as copy } from "@/content/site"
import { useWorld } from "@/components/world/store"
import { cn } from "@/lib/utils"

const mine = "self-end rounded-lg rounded-tr-none bg-[#d9fdd3]"
const theirs = "self-start rounded-lg rounded-tl-none bg-white"

function Bubble({ from, children }: { from: string; children: React.ReactNode }) {
  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ type: "spring", duration: 0.45, bounce: 0.15 }} className={cn("max-w-[84%] px-3 py-2 shadow-[0_1px_0.5px_rgb(11_20_26/.13)]", from)}>
      {children}
    </motion.div>
  )
}

/** A voice note as WhatsApp draws one. */
function Voice({ text }: { text: string }) {
  return (
    <>
      <span aria-hidden className="flex h-7 items-center gap-[3px]">
        <Mic className="mr-1.5 size-5 text-[#25a366]" />
        {[5, 9, 14, 8, 17, 22, 12, 7, 15, 20, 11, 6, 13, 18, 9, 5, 12, 16, 8, 5].map((h, i) => (
          <svg key={i} width="3" height="24" className="fill-[#6f8171]"><rect y={12 - h / 2} width="3" height={h} rx="1.5" /></svg>
        ))}
      </span>
      <span className="block">{text}</span>
    </>
  )
}

/** The brigade's WhatsApp group, which is the agent's whole interface. What gets filed here happens in the world beside it. */
export function FireChat() {
  const fire = useWorld((s) => s.fire)
  const set = useWorld((s) => s.set)
  const [asked, setAsked] = useState(false)
  const next = fire === 0 ? { text: copy.report, go: () => set({ fire: 2 }) } : fire === 2 ? { text: copy.yes, go: () => set({ fire: 3 }) } : fire > 2 && !asked ? { text: copy.question, go: () => setAsked(true) } : undefined
  return (
    <figure>
      <div className="flex h-[27rem] flex-col overflow-clip rounded-2xl bg-[#efeae2] text-[1.0625rem] leading-snug text-[#111b21]">
        <div className="flex items-center gap-3 bg-[#008069] px-4 py-3 text-white">
          <span className="grid size-10 place-items-center rounded-full bg-white/25"><Users className="size-5" /></span>
          <span className="leading-tight"><b className="block">{copy.group}</b>{copy.members}</span>
        </div>
        <div aria-live="polite" className="flex min-h-0 flex-1 flex-col-reverse overflow-y-auto p-3">
          <div className="flex flex-col gap-2">
          <Bubble from={theirs}><b className="block text-[#06715d]">{copy.someone}</b>{copy.smoke}</Bubble>
          {fire > 1 && <Bubble from={mine}><Voice text={copy.voice} /></Bubble>}
          {fire > 1 && <Bubble from={theirs}><b className="block text-[#a8480a]">{copy.agent}</b>{copy.check}</Bubble>}
          {fire > 2 && <Bubble from={mine}>{copy.yes}</Bubble>}
          {fire > 2 && <Bubble from={theirs}><b className="block text-[#a8480a]">{copy.agent}</b>{copy.filed}</Bubble>}
          {asked && <Bubble from={mine}>{copy.question}</Bubble>}
          {asked && (
            <Bubble from={theirs}>
              <b className="block text-[#a8480a]">{copy.agent}</b>
              {copy.answer}
              <span className="mt-2 flex items-center gap-2 rounded-md bg-black/6 px-2.5 py-2 font-bold"><FileText className="size-5 shrink-0" />{copy.source}</span>
            </Bubble>
          )}
          </div>
        </div>
        <div className="flex items-center gap-2 p-2.5 pt-0">
          {next ? (
            <button type="button" onClick={next.go} className="group flex min-h-13 flex-1 items-center gap-3 text-left font-bold">
              <span className="flex min-h-13 flex-1 items-center rounded-3xl bg-white px-5 py-2">{next.text}</span>
              <span className="grid size-13 shrink-0 place-items-center rounded-full bg-[#00a884] text-white transition-transform group-active:scale-94 motion-safe:animate-nudge"><Mic className="size-6" /></span>
            </button>
          ) : (
            <button type="button" onClick={() => { set({ fire: 0 }); setAsked(false) }} className="min-h-13 flex-1 rounded-3xl bg-white font-bold">{copy.again}</button>
          )}
        </div>
      </div>
      <figcaption className="mt-3 text-lg leading-snug">{copy.note}</figcaption>
    </figure>
  )
}
