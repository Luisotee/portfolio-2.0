import { intro, site } from "@/content/site"
import { houseHex } from "@/lib/colors"
import { ogImage, ogSize } from "@/lib/og-image"

export const alt = site.title
export const size = ogSize
export const contentType = "image/png"

export default function Image() {
  return ogImage({ title: site.name, text: `${intro.title} ${site.description}`, ...houseHex })
}
