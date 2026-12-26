"use client"

import { useInView } from "motion/react"
import { useEffect, useRef, useState } from "react"

import { cn } from "@/lib/utils"

/**
 * A real app in a frame. It loads when it comes near, says `<name>:ready` when it can play, and plays once someone can
 * see it. Until then, or if it never answers, `instead` shows.
 */
export function LiveFrame({ name, src, title, instead, className, frameClass }: { name: string; src: string; title: string; instead?: React.ReactNode; className?: string; frameClass?: string }) {
  const box = useRef<HTMLDivElement>(null)
  const frame = useRef<HTMLIFrameElement>(null)
  const near = useInView(box, { once: true, margin: "300px" })
  const seen = useInView(box, { amount: 0.3 })
  const [ready, setReady] = useState(false)
  const origin = src.startsWith("/") ? undefined : new URL(src).origin

  useEffect(() => {
    const hear = (e: MessageEvent) => {
      if (e.source === frame.current?.contentWindow && e.origin === (origin ?? location.origin) && e.data?.type === `${name}:ready`) setReady(true)
    }
    addEventListener("message", hear)
    return () => removeEventListener("message", hear)
  }, [name, origin])

  useEffect(() => {
    if (ready) frame.current?.contentWindow?.postMessage({ type: `${name}:${seen ? "play" : "stop"}` }, origin ?? location.origin)
  }, [name, origin, ready, seen])

  return (
    <div ref={box} className={cn("relative", className)}>
      {near && <iframe ref={frame} src={src} title={title} allow="fullscreen" className={cn("transition-opacity duration-500", !ready && "pointer-events-none opacity-0", frameClass)} />}
      {instead && !ready && <div className="absolute inset-0">{instead}</div>}
    </div>
  )
}
