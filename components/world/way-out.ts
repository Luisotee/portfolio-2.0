"use client"

import { useRouter } from "next/navigation"
import { useCallback, useEffect, type RefObject } from "react"

import { workPath } from "@/lib/works"

import { useWorld } from "./store"

/**
 * Ways back to the whole world besides the link: click open ground or sky, press Escape, or pinch out on the scene.
 * Pinching in on a place opens it. Plain scrolling always reads the page, wherever the pointer is.
 */
export function useWayOut(scene: RefObject<HTMLDivElement | null>, current: string | undefined) {
  const router = useRouter()
  const leave = useCallback(() => {
    if (current) router.push("/")
  }, [router, current])

  useEffect(() => {
    const el = scene.current
    const { set } = useWorld.getState()
    set({ pull: 0 })
    if (!el) return
    let out = 0
    let rest: ReturnType<typeof setTimeout> | undefined
    let apart = 0
    let done = false
    const settle = () => {
      out = 0
      set({ pull: 0 })
    }
    const pinch = (by: number) => {
      if (done) return
      out = Math.max(-1, Math.min(1, out + by))
      set({ pull: current ? Math.max(0, out) : 0 })
      const over = useWorld.getState().over
      if (out === 1 && current) {
        done = true
        router.push("/")
      } else if (out === -1 && !current && over) {
        done = true
        router.push(workPath(over))
      }
    }
    // A pinch on a trackpad arrives as a wheel with ctrl held.
    const wheel = (e: WheelEvent) => {
      if (!e.ctrlKey) return
      e.preventDefault()
      pinch(e.deltaY / 60)
      // A wheel never says when the fingers lift.
      clearTimeout(rest)
      rest = setTimeout(settle, 250)
    }
    const gap = (t: TouchList) => Math.hypot(t[0].clientX - t[1].clientX, t[0].clientY - t[1].clientY)
    const touch = (e: TouchEvent) => {
      if (e.touches.length !== 2 || !current) return
      e.preventDefault()
      const now = gap(e.touches)
      if (e.type === "touchmove") pinch((apart - now) / 110)
      apart = now
    }
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape" && current && !document.fullscreenElement) router.push("/")
    }
    el.addEventListener("wheel", wheel, { passive: false })
    el.addEventListener("touchstart", touch, { passive: false })
    el.addEventListener("touchmove", touch, { passive: false })
    el.addEventListener("touchend", settle)
    el.addEventListener("touchcancel", settle)
    addEventListener("keydown", key)
    return () => {
      clearTimeout(rest)
      el.removeEventListener("wheel", wheel)
      el.removeEventListener("touchstart", touch)
      el.removeEventListener("touchmove", touch)
      el.removeEventListener("touchend", settle)
      el.removeEventListener("touchcancel", settle)
      removeEventListener("keydown", key)
    }
  }, [scene, current, router])

  return leave
}
