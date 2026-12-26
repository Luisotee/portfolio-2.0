"use client"

import { FileText, MapPin, Mic, Nut, SendHorizontal, Users } from "lucide-react"
import { motion } from "motion/react"
import { Fragment, useEffect, useState } from "react"

import { chatCopy, chats, type AgentChat } from "@/content/site"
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

/** A location sent in the chat: a scrap of map with a pin. */
function Place({ text }: { text: string }) {
  return (
    <>
      <span aria-hidden className="relative mb-1.5 block h-24 w-56 max-w-full overflow-clip rounded-md bg-[#e8d9a0]">
        <svg viewBox="0 0 224 96" className="absolute inset-0 size-full fill-none"><path d="M0 0h70q-20 40 10 96H0z" className="fill-[#a9d6a0]" /><path d="M176 -6q-34 50 14 108" strokeWidth="18" className="stroke-[#8cc8ee]" /><path d="M0 78 224 40" strokeWidth="5" className="stroke-white" /></svg>
        <MapPin className="absolute top-6 left-1/2 size-9 -translate-x-1/2 fill-[#e8332b] text-white" />
      </span>
      <span className="block">{text}</span>
    </>
  )
}

/** Terra Krya's two agents in WhatsApp, which is their whole interface. What gets registered here happens in the world beside it. */
export function FireChat() {
  const fire = useWorld((s) => s.fire)
  const set = useWorld((s) => s.set)
  const [id, setId] = useState<AgentChat["id"]>("curupira")
  const [at, setAt] = useState({ curupira: 0, castanha: 0 })
  useEffect(() => set({ fire: 0, nuts: false }), [set])
  const chat = chats.find((c) => c.id === id)!
  const step = at[id]
  const next = chat.steps[step]
  const go = (to: number) => {
    setAt({ ...at, [id]: to })
    if (id === "castanha") set({ nuts: to > 2 })
    else if (to < 4) set({ fire: to as 0 | 1 | 2 | 3 })
  }
  const Icon = next?.kind === "voice" ? Mic : next?.kind === "place" ? MapPin : SendHorizontal
  const agent = chat.group && <b className="block text-[#a8480a]">{chat.agent}</b>
  return (
    <figure>
      <div role="group" aria-label={chatCopy.choose} className="mb-3 flex gap-2">
        {chats.map((c) => (
          <button key={c.id} type="button" aria-pressed={c.id === id} onClick={() => setId(c.id)} className="h-11 rounded-xl px-4 text-lg font-bold inset-ring-2 inset-ring-ink aria-pressed:bg-ink aria-pressed:text-paper">
            {c.tab}
          </button>
        ))}
      </div>
      <div className="flex h-[23.5rem] flex-col overflow-clip rounded-2xl bg-[#efeae2] text-[1.0625rem] leading-snug text-[#111b21]">
        <div className="flex items-center gap-3 bg-[#008069] px-4 py-3 text-white">
          <span className="grid size-10 place-items-center rounded-full bg-white/25">{chat.group ? <Users className="size-5" /> : <Nut className="size-5" />}</span>
          <span className="leading-tight"><b className="block">{chat.title}</b>{chat.members}</span>
        </div>
        <div aria-live="polite" className="flex min-h-0 flex-1 flex-col-reverse overflow-y-auto p-3">
          <div key={id} className="flex min-h-full shrink-0 flex-col gap-2">
            <p className="mb-auto self-center rounded-lg bg-white px-3 py-1 text-base">{chatCopy.today}</p>
            {chat.opening.map((o) => (
              <Bubble key={o.text} from={theirs}>
                {o.from && <b className="block text-[#06715d]">{o.from}</b>}
                <span className="whitespace-pre-line">{o.text}</span>
              </Bubble>
            ))}
            {chat.steps.slice(0, step).map((s, i) => (
              <Fragment key={s.say}>
                <Bubble from={mine}>
                  {s.kind === "voice" ? <Voice text={s.say} /> : s.kind === "place" ? <Place text={s.say} /> : s.say}
                </Bubble>
                <Bubble from={theirs}>
                  {agent}
                  <span className="whitespace-pre-line">{s.reply}</span>
                  {s.source && <span className="mt-2 flex items-center gap-2 rounded-md bg-black/6 px-2.5 py-2 font-bold"><FileText className="size-5 shrink-0" />{s.source}</span>}
                </Bubble>
                {i === 2 && chat.after && fire === 4 && <Bubble from={theirs}><b className="block text-[#06715d]">{chat.after.from}</b>{chat.after.text}</Bubble>}
              </Fragment>
            ))}
          </div>
        </div>
        <div className="flex items-center gap-2 p-2.5 pt-0">
          {next ? (
            <button type="button" onClick={() => go(step + 1)} className="group flex min-h-13 flex-1 items-center gap-3 text-left font-bold">
              <span className="flex min-h-13 flex-1 items-center rounded-3xl bg-white px-5 py-2">{next.press ?? next.say}</span>
              <span className="grid size-13 shrink-0 place-items-center rounded-full bg-[#00a884] text-white transition-transform group-active:scale-94 motion-safe:animate-nudge"><Icon className="size-6" /></span>
            </button>
          ) : (
            <button type="button" onClick={() => go(0)} className="min-h-13 flex-1 rounded-3xl bg-white font-bold">{chatCopy.again}</button>
          )}
        </div>
      </div>
      <figcaption className="mt-3 text-lg leading-snug">{chatCopy.note}</figcaption>
    </figure>
  )
}
