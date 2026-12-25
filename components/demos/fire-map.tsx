"use client"

import { motion } from "motion/react"

/** The brigade's map, drawn, with sample data. `filed` drops the reported fire on it. */
export function FireMap({ filed }: { filed: boolean }) {
  return (
    <svg viewBox="0 0 800 500" className="block w-full rounded-xl shadow-[0_40px_80px_-24px_rgb(0_0_0/.5)]" role="img" aria-label="Fire map, drawn with sample data: the reported fire appears near the river">
      <rect width="800" height="500" fill="#dfe9c4" />
      <path d="M0 0H330C300 90 210 120 160 210S60 330 0 350Z" fill="#b9d194" /><path d="M800 500H470C520 420 610 400 660 320S760 230 800 220Z" fill="#c6d9a0" />
      <path d="M-20 420C120 400 170 300 300 310S470 400 580 320S720 120 830 90" fill="none" stroke="#6db7d8" strokeWidth="30" strokeLinecap="round" />
      <path d="M60 -20C120 130 330 160 420 220S600 430 640 530" fill="none" stroke="#fff" strokeWidth="13" /><path d="M420 220C520 170 640 200 820 150" fill="none" stroke="#fff" strokeWidth="9" />
      {[[130, 120], [660, 400], [690, 60]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="13" fill="#0b6156" stroke="#fff" strokeWidth="5" />)}
      {[0, 1].map((i) => <motion.circle key={i} cx="372" cy="268" r="44" fill="none" stroke="#e8441c" strokeWidth="6" style={{ transformBox: "fill-box", transformOrigin: "center" }} initial={false} animate={filed ? { scale: [0.5, 2.4], opacity: [0.9, 0] } : { scale: 0.5, opacity: 0 }} transition={filed ? { duration: 2.2, delay: 0.7 + i * 1.1, repeat: Infinity, ease: "easeOut" } : { duration: 0.2 }} />)}
      <motion.g initial={false} animate={{ y: filed ? 0 : -380, opacity: filed ? 1 : 0 }} transition={{ type: "spring", duration: 0.8, bounce: 0.28, delay: filed ? 0.45 : 0 }}>
        <path d="M372 172C412 172 440 202 440 238C440 284 372 340 372 340S304 284 304 238C304 202 332 172 372 172Z" fill="#e8441c" />
        <path d="M372 268C348 268 340 248 351 228C355 238 363 236 364 228C366 214 376 208 373 194C394 212 402 230 397 248C394 262 386 268 372 268Z" fill="#ffd23f" />
      </motion.g>
      <g transform="translate(270 0)"><rect x="24" y="24" width="300" height="64" rx="14" fill="#fff" /><circle cx="56" cy="56" r="10" fill="#e8441c" /><text x="80" y="64" fontSize="23" fontWeight="700" fill="#1b1b1b">Fires, sample data</text></g>
    </svg>
  )
}
