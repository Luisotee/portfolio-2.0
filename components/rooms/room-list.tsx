"use client"

import Link from "next/link"
import { useEffect, useRef, ViewTransition } from "react"

import { labels } from "@/content/site"
import { roomClass } from "@/lib/colors"
import { cn } from "@/lib/utils"
import { companyWorks, ownWorks, workPath } from "@/lib/works"

const groups = [
  { label: labels.own, works: ownWorks },
  { label: labels.company, works: companyWorks },
]

/**
 * Every room, always in the same order and always all of them. The open one is a tab joined to its page.
 * A column on wide screens, a row that scrolls sideways on narrow ones.
 */
export function RoomList({ current }: { current: string }) {
  const row = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const tab = row.current?.querySelector<HTMLElement>("[aria-current]")
    if (row.current && tab) row.current.scrollLeft = tab.offsetLeft - (row.current.clientWidth - tab.offsetWidth) / 2
  }, [])
  return (
    <nav ref={row} aria-label={labels.workList} className="relative flex gap-1.5 overflow-x-auto px-4 [scrollbar-width:none] lg:min-h-0 lg:flex-col lg:gap-0 lg:overflow-x-visible lg:overflow-y-auto lg:pr-0 lg:pl-6">
      {groups.map(({ label, works }) => (
        <div key={label} className="contents lg:mb-5 lg:block">
          <p className="hidden pb-1.5 text-base lg:block">{label}</p>
          <ul className="contents lg:flex lg:flex-col lg:gap-1.5">
            {works.map((w) => {
              const here = w.slug === current
              const tab = (
                <Link
                  href={workPath(w.slug)}
                  aria-current={here ? "page" : undefined}
                  className={cn(
                    "flex h-11 items-center gap-2.5 rounded-lg px-3 text-lg font-extrabold tracking-[-0.02em] whitespace-nowrap",
                    here ? cn(roomClass[w.color], "max-lg:h-12 max-lg:rounded-b-none lg:rounded-r-none") : "bg-raised hover:bg-foreground hover:text-background"
                  )}
                >
                  {!here && <span className={cn("size-3.5 shrink-0 rounded-sm", roomClass[w.color])} />}
                  {w.name}
                </Link>
              )
              return (
                <li key={w.slug} className={cn("shrink-0", !here && "lg:mr-3")}>
                  {here ? tab : <ViewTransition name={`room-${w.slug}`} share="room" default="none">{tab}</ViewTransition>}
                </li>
              )
            })}
          </ul>
        </div>
      ))}
    </nav>
  )
}
