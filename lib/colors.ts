import type { PlaceColor } from "@/content/types"

/** Written out in full so Tailwind finds them. The colours are tokens in app/globals.css. */
export const placeClass: Record<PlaceColor, string> = {
  mint: "bg-mint text-mint-ink",
  coral: "bg-coral text-coral-ink",
  amber: "bg-amber text-amber-ink",
  violet: "bg-violet text-violet-ink",
  lime: "bg-lime text-lime-ink",
  rose: "bg-rose text-rose-ink",
  sky: "bg-sky text-sky-ink",
  sand: "bg-sand text-sand-ink",
  red: "bg-red text-red-ink",
}

/** The same colours for link previews, which can't read CSS. Mirrors app/globals.css. */
export const placeHex: Record<PlaceColor, { ground: string; ink: string }> = {
  mint: { ground: "#56dfc4", ink: "#062b25" },
  coral: { ground: "#f0946f", ink: "#260f05" },
  amber: { ground: "#ffc629", ink: "#241a00" },
  violet: { ground: "#b79cff", ink: "#1a0b3d" },
  lime: { ground: "#86e35f", ink: "#0b2414" },
  rose: { ground: "#ff8fb8", ink: "#3a0619" },
  sky: { ground: "#8fd0ff", ink: "#04263f" },
  sand: { ground: "#ffe3a8", ink: "#241c10" },
  red: { ground: "#ff8878", ink: "#360700" },
}
