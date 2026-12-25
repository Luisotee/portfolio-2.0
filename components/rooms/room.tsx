import Link from "next/link"
import { ViewTransition } from "react"

import { Scene } from "@/components/demos/scene"
import { demos } from "@/content/demos"
import type { Work } from "@/content/types"
import { roomClass } from "@/lib/colors"
import { cn } from "@/lib/utils"
import { workPath } from "@/lib/works"

/** A closed room: what it is, and a window onto its demo. `wide` puts the window beside the text. */
export function Room({ work, wide }: { work: Work; wide?: boolean }) {
  const demo = demos[work.slug]
  return (
    <ViewTransition name={`room-${work.slug}`} share="room" default="none">
      <Link
        href={workPath(work.slug)}
        className={cn(
          "group flex min-h-full flex-col overflow-clip rounded-lg focus-visible:rounded-lg",
          wide && "lg:grid lg:min-h-96 lg:grid-cols-[1fr_1.15fr]",
          roomClass[work.color]
        )}
      >
        <span className={cn("flex flex-col p-5 lg:p-6", wide && "lg:justify-between")}>
          <span>
            <span className="block text-room">{work.name}</span>
            <span className="mt-2 block text-base leading-snug lg:text-lg">
              {work.role}
              <br />
              {work.where}, {work.when}
            </span>
          </span>
          <span className={cn("mt-4 block text-xl leading-tight font-bold tracking-[-0.01em]", wide && "lg:text-2xl")}>{work.head}</span>
        </span>
        {demo && (
          <span
            aria-hidden
            inert
            className={cn(
              "relative mx-5 mt-auto block h-52 overflow-clip rounded-t-xl transition-transform duration-300 ease-out-strong motion-safe:group-hover:-translate-y-1.5 lg:mx-6",
              wide && "h-72 lg:mt-6 lg:ml-0 lg:h-auto"
            )}
          >
            <span className={cn("absolute inset-x-0 block h-[30rem]", demo.stillEdge === "bottom" ? "bottom-0" : "top-0")}>
              <Scene slug={work.slug} moment={demo.still} />
            </span>
          </span>
        )}
      </Link>
    </ViewTransition>
  )
}
