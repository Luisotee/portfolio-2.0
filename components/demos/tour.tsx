"use client"

import { motion } from "motion/react"
import Image from "next/image"

import ask from "@/assets/tourlore/tour-ask.webp"
import ready from "@/assets/tourlore/tour-ready.webp"
import route from "@/assets/tourlore/tour-route.webp"
import story from "@/assets/tourlore/tour-story.webp"

import type { SceneProps } from "./parts"

const screens = [
  { img: ask, alt: "TourLore chat with a request for two hours in Seville" },
  { img: ready, alt: "TourLore listing the stops it found" },
  { img: route, alt: "TourLore map with the walking route" },
  { img: story, alt: "TourLore telling the story of the Royal Alcázar" },
]

/** Four real screens from the app, dealt like cards. */
export function TourScene({ moment }: SceneProps) {
  return (
    <div className="relative size-full">
      {screens.map(({ img, alt }, i) => {
        const d = i - moment
        return (
          <motion.div
            key={alt}
            aria-hidden={d !== 0}
            className="absolute top-1/2 left-1/2 aspect-[9/19.5] h-full rounded-[12%/5.6%] bg-black p-[0.6%] shadow-[0_30px_60px_-20px_rgb(0_0_0/.45)]"
            initial={false}
            animate={{ x: `${-50 + d * 72}%`, y: `${-50 + Math.abs(d) * 4}%`, rotate: d * 5, scale: d ? 0.86 : 1, opacity: Math.abs(d) > 1 ? 0 : 1, zIndex: 5 - Math.abs(d) }}
            transition={{ type: "spring", duration: 0.8, bounce: 0.14 }}
          >
            <Image src={img} alt={alt} sizes="300px" className="size-full rounded-[10.5%/4.9%] object-cover" />
          </motion.div>
        )
      })}
    </div>
  )
}
