import { notFound } from "next/navigation"

import { site } from "@/content/site"
import { works } from "@/content/works"
import { placeHex } from "@/lib/colors"
import { ogImage, ogSize } from "@/lib/og-image"
import { findWork } from "@/lib/works"

export const alt = `Work by ${site.name}`
export const size = ogSize
export const contentType = "image/png"

export function generateStaticParams() {
  return works.map(({ slug }) => ({ slug }))
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const work = findWork((await params).slug)
  if (!work) notFound()
  return ogImage({ title: work.head, text: `${work.role}. ${work.name}, by ${site.name}`, ...placeHex[work.color] })
}
