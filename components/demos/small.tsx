"use client"

import { motion } from "motion/react"

import type { SceneProps } from "./parts"
import { Show, Typed } from "./parts"

const reports = [[430, 120, 1], [500, 150, 1], [470, 205, 1], [560, 110, 1], [545, 190, 1], [610, 160, 1], [505, 90, 1], [150, 110, 0], [210, 240, 0], [110, 250, 0], [260, 90, 0]]

/** A question about the territory, answered from its data. Rebuilt with sample content. */
export function AwanaScene({ moment: b }: SceneProps) {
  return (
    <div className="flex size-full flex-col overflow-clip rounded-xl bg-[#0f3b2c] text-[clamp(15px,min(2.5cqw,3.5cqh),23px)] leading-snug text-white shadow-[0_24px_50px_-24px_rgb(0_0_0/.5)]">
      <svg viewBox="0 -50 700 420" className="w-full flex-none @xl:min-h-0 @xl:flex-1" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Map of a river with reports on both banks, sample data">
        <rect y="-50" width="700" height="420" fill="#1c6146" /><path d="M0 60C80 20 160 80 240 40V-50H0ZM700 370V230C620 210 560 290 440 370Z" fill="#237a57" />
        <path d="M310 -60L300 -20C260 80 390 130 350 210S300 300 330 350L335 380" fill="none" stroke="#7fd0ff" strokeWidth="34" />
        <text x="70" y="44" fill="#fff" fontSize="20" fontWeight="700">West bank</text><text x="560" y="300" fill="#fff" fontSize="20" fontWeight="700">East bank</text>
        <motion.ellipse cx="518" cy="148" rx="128" ry="92" fill="none" stroke="#ffd23f" strokeWidth="5" initial={false} animate={{ pathLength: b > 2 ? 1 : 0, opacity: b > 2 ? 1 : 0 }} transition={{ duration: 0.8, ease: [0.77, 0, 0.175, 1] }} />
        {reports.map(([x, y, east], i) => <motion.circle key={i} cx={x} cy={y} r="11" fill={east ? "#ffd23f" : "#ffffff"} style={{ transformBox: "fill-box", transformOrigin: "center" }} initial={false} animate={{ scale: b > 1 ? 1 : 0.5, opacity: b > 1 ? 1 : 0 }} transition={{ type: "spring", duration: 0.5, bounce: 0.3, delay: b > 1 ? i * 0.06 : 0 }} />)}
      </svg>
      <div className="flex flex-col gap-2 p-4 @xl:p-6">
        <Show when={b > 0} className="ml-auto max-w-[90%] rounded-2xl rounded-br-sm bg-[#d6f5c8] px-4 py-2 text-[#0f3b2c]">Where were new clearings reported this month?</Show>
        <Show when={b > 2}><Typed on={b > 2} text="Mostly on the east bank: 7 of the 11 reports. Want the photos?" /></Show>
      </div>
    </div>
  )
}

const rows = [["SOR-114", "Tower ready", "12 May"], ["SOR-115", "Waiting for power", "14 May"], ["SOR-121", "Installed", "15 May"], ["SOR-130", "Tower ready", "19 May"], ["SOR-133", "Installed", "20 May"]]

/** Data collected from the carrier's portal, row by row. Rebuilt with sample content. */
export function HuaweiScene({ moment: b }: SceneProps) {
  return (
    <div className="flex size-full flex-col rounded-xl bg-white p-4 text-[clamp(15px,min(2.5cqw,3.5cqh),23px)] text-[#241c10] shadow-[0_24px_50px_-24px_rgb(0_0_0/.5)] @xl:p-8">
      <p className="text-[1.35em] leading-tight font-bold">5G sites, collected from the portal</p>
      <div className="mt-2 h-1.5 overflow-hidden rounded bg-[#241c10]/12"><motion.div className="size-full origin-left bg-[#d0202c]" initial={false} animate={{ scaleX: Math.min(1, (b + 1) / 5) }} transition={{ duration: 0.4 }} /></div>
      <div className="mt-3 flex flex-1 flex-col justify-evenly">
        {rows.map(([id, s, d], i) => (
          <div key={id} className="grid border-t border-[#241c10]/15 py-2.5 *:[grid-area:1/1]">
            <motion.span aria-hidden className="flex items-center gap-6" initial={false} animate={{ opacity: b >= i ? 0 : 1 }} transition={{ duration: 0.15 }}>
              <span className="h-3 w-1/5 rounded-full bg-[#241c10]/10" />
              <span className="h-3 w-2/5 rounded-full bg-[#241c10]/10" />
            </motion.span>
            <Show when={b >= i} from={0} className="grid grid-cols-[1fr_1.6fr_auto] gap-3"><b>{id}</b><span>{s}</span><span>{d}</span></Show>
          </div>
        ))}
      </div>
    </div>
  )
}
