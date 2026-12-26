"use client"

import { AnimatePresence, motion } from "motion/react"
import { cn } from "@/lib/utils"

/** `moment` counts through the demo’s steps (content/demos.ts). A scene only draws; the player keeps time. */
export type SceneProps = { moment: number }

const pop = { type: "spring", duration: 0.5, bounce: 0.16 } as const

/** Appears in place when its step comes. Keeps its space, so nothing below it jumps. */
export function Show({ when, className, children, from = 14 }: { when: boolean; className?: string; children: React.ReactNode; from?: number }) {
  return <motion.div className={className} aria-hidden={!when} initial={false} animate={{ opacity: when ? 1 : 0, y: when ? 0 : from }} transition={when ? pop : { duration: 0.15 }} style={{ visibility: when ? "visible" : "hidden" }}>{children}</motion.div>
}

/** A chat message that arrives and pushes the older ones up. */
export function In({ className, children }: { className?: string; children: React.ReactNode }) {
  return <motion.div className={className} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={pop}>{children}</motion.div>
}

/** A short text that changes with a small roll, such as an agent's status. */
export function Roll({ text, className }: { text: string; className?: string }) {
  return (
    <span className={cn("relative inline-flex overflow-hidden", className)}>
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span key={text} initial={{ y: "100%", opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: "-100%", opacity: 0 }} transition={{ duration: 0.28, ease: [0.23, 1, 0.32, 1] }}>{text}</motion.span>
      </AnimatePresence>
    </span>
  )
}

/** Text that types itself. The full text always holds the space. */
export function Typed({ text, on, className }: { text: string; on: boolean; className?: string }) {
  return (
    <span className={className}>
      <span className="sr-only">{text}</span>
      {text.split(" ").map((w, i) => (
        <motion.span key={i} aria-hidden initial={false} animate={{ opacity: on ? 1 : 0 }} transition={{ duration: 0.12, delay: on ? i * 0.05 : 0 }}>{w} </motion.span>
      ))}
    </span>
  )
}
