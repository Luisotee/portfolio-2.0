"use client"

import { Maximize2 } from "lucide-react"
import { useRef } from "react"

import { apps } from "@/content/site"

import { LiveFrame } from "./live-frame"

/** The project's page inside the app: the lead and the agents under it. */
const start = `/apps/agent-mesh/index.html#/demo/p/${encodeURIComponent("/home/you/courtside-web")}`

/** The real agent-mesh web app (public/apps/agent-mesh), on a made-up run. */
export function MeshApp() {
  const ref = useRef<HTMLDivElement>(null)
  return (
    <figure>
      <div ref={ref} className="overflow-clip rounded-2xl bg-[#19181d]">
        <LiveFrame name="agent-mesh" src={start} title={apps.mesh.title} className="h-[40rem] in-[:fullscreen]:h-dvh" frameClass="size-full" />
      </div>
      <figcaption className="mt-3 flex items-start justify-between gap-6 text-lg leading-snug">
        <span>{apps.mesh.note}</span>
        <button type="button" onClick={() => void ref.current?.requestFullscreen()} className="hidden h-11 shrink-0 items-center gap-2 rounded-lg bg-ink px-4 font-bold text-paper transition-transform active:scale-98 lg:flex">
          <Maximize2 className="size-5" />
          {apps.mesh.larger}
        </button>
      </figcaption>
    </figure>
  )
}
