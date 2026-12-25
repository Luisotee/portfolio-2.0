"use client"

import { Check, Mic, X } from "lucide-react"

import { controls as copy } from "@/content/site"
import { planWalk } from "@/lib/walk"
import { cn } from "@/lib/utils"

import { useWorld } from "./store"

const choice = "h-12 flex-1 rounded-lg px-4 text-lg font-bold bg-current/12 hover:bg-current/20 active:scale-98 transition-transform"
const on = "aria-pressed:bg-ink aria-pressed:text-paper"
const card = "rounded-xl bg-paper p-5 text-ink"

/** Switch the review off and the red boxes reach the van. */
function Review() {
  const { review, caught, escaped, set } = useWorld()
  return (
    <div className={card}>
      <p className="text-xl leading-snug font-bold">{copy.mesh.ask}</p>
      <div className="mt-4 flex gap-2">
        <button type="button" aria-pressed={review} onClick={() => set({ review: true })} className={cn(choice, on)}>{copy.mesh.on}</button>
        <button type="button" aria-pressed={!review} onClick={() => set({ review: false })} className={cn(choice, on)}>{copy.mesh.off}</button>
      </div>
      <dl className="mt-4 grid grid-cols-2 gap-2 text-lg">
        <div className="rounded-lg bg-mint p-3"><dd className="text-4xl font-black tabular-nums">{caught}</dd><dt>{copy.mesh.caught}</dt></div>
        <div className={cn("rounded-lg p-3", escaped ? "bg-[#ff6b5a]" : "bg-ink/8")}><dd className="text-4xl font-black tabular-nums">{escaped}</dd><dt>{copy.mesh.escaped}</dt></div>
      </dl>
    </div>
  )
}

/** Say how long you have, and the route in the town changes. */
function Walk() {
  const hours = useWorld((s) => s.hours)
  const set = useWorld((s) => s.set)
  const plan = planWalk(hours)
  return (
    <div className={card}>
      <p className="text-xl leading-snug font-bold">{copy.tour.ask}</p>
      <div className="mt-4 flex gap-2">
        {copy.tour.hours.map((h) => (
          <button key={h.value} type="button" aria-pressed={hours === h.value} onClick={() => set({ hours: h.value })} className={cn(choice, on)}>{h.label}</button>
        ))}
      </div>
      <ol className="mt-4 flex flex-col gap-1.5 text-lg">
        {plan.stops.map((s, i) => (
          <li key={s.name} className="flex justify-between gap-4 rounded-lg bg-coral/35 px-3 py-2">
            <b>{i + 1}. {s.name}</b><span className="whitespace-nowrap">{copy.tour.minutes(s.minutes)}</span>
          </li>
        ))}
      </ol>
    </div>
  )
}

/** Report the fire by voice. Nothing goes on the map until the visitor says yes. */
function Fire({ still }: { still?: boolean }) {
  const fire = useWorld((s) => s.fire)
  const set = useWorld((s) => s.set)
  const mine = "self-end rounded-xl rounded-br-sm bg-[#d5f5c4] px-3.5 py-2 max-w-[85%]"
  const theirs = "self-start rounded-xl rounded-bl-sm bg-ink/8 px-3.5 py-2 max-w-[85%]"
  return (
    <div className={cn(card, "flex flex-col gap-2.5 text-lg leading-snug")} aria-live="polite">
      {fire === 0 && (
        <>
          <p className="text-xl font-bold">{copy.fire.ask}</p>
          <button type="button" onClick={() => set({ fire: 2 })} className="mt-2 flex h-14 items-center justify-center gap-3 rounded-lg bg-ink text-lg font-bold text-paper transition-transform active:scale-98"><Mic className="size-5" />{copy.fire.report}</button>
        </>
      )}
      {fire > 1 && <p className={mine}><Mic className="mr-1.5 inline size-4" />{copy.fire.voice}</p>}
      {fire > 1 && <p className={theirs}>{copy.fire.check}</p>}
      {fire === 2 && (
        <div className="flex gap-2">
          <button type="button" onClick={() => set({ fire: still ? 4 : 3 })} className="flex h-12 flex-1 items-center justify-center gap-2 rounded-lg bg-ink font-bold text-paper"><Check className="size-5" />{copy.fire.yes}</button>
          <button type="button" onClick={() => set({ fire: 0 })} className="flex h-12 flex-1 items-center justify-center gap-2 rounded-lg bg-ink/10 font-bold"><X className="size-5" />{copy.fire.no}</button>
        </div>
      )}
      {fire > 2 && <p className={mine}>{copy.fire.yes}</p>}
      {fire > 2 && <p className={theirs}>{fire === 3 ? copy.fire.filed : copy.fire.out}</p>}
      {fire === 4 && <button type="button" onClick={() => set({ fire: 0 })} className="h-12 rounded-lg bg-ink/10 font-bold">{copy.fire.again}</button>}
    </div>
  )
}

const controls: Record<string, React.ComponentType> = { "agent-mesh": Review, tourlore: Walk, "terra-krya": Fire }
export const hasControls = (slug: string) => slug in controls
export function Controls({ slug }: { slug: string }) {
  const Control = controls[slug]
  return Control ? <Control /> : null
}
