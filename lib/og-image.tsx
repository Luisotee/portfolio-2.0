import { readFile } from "node:fs/promises"
import { join } from "node:path"

import { ImageResponse } from "next/og"

import { site } from "@/content/site"

export const ogSize = { width: 1200, height: 630 }

const fontDir = join(process.cwd(), "assets/fonts")
const [heavy, medium] = await Promise.all([
  readFile(join(fontDir, "SchibstedGrotesk-900.ttf")),
  readFile(join(fontDir, "SchibstedGrotesk-500.ttf")),
])

/** A link preview: big line, small line, domain. ImageResponse reads style objects only, so no Tailwind here. */
export function ogImage({ title, text, ground, ink }: { title: string; text: string; ground: string; ink: string }) {
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "70px 76px", backgroundColor: ground, color: ink, fontFamily: "Schibsted", fontWeight: 500 }}>
      <div style={{ display: "flex", fontSize: title.length > 24 ? 92 : 170, fontWeight: 900, lineHeight: 0.96, letterSpacing: "-0.05em" }}>{title}</div>
      <div style={{ display: "flex", flexDirection: "column", gap: 18, fontSize: 36, lineHeight: 1.3 }}>
        <div style={{ display: "flex", maxWidth: 980 }}>{text}</div>
        <div style={{ display: "flex", fontWeight: 900 }}>{site.domain}</div>
      </div>
    </div>,
    {
      ...ogSize,
      fonts: [
        { name: "Schibsted", data: heavy, weight: 900, style: "normal" },
        { name: "Schibsted", data: medium, weight: 500, style: "normal" },
      ],
    }
  )
}
