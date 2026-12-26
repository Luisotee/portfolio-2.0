import { ArrowLeft } from "lucide-react"
import type { Metadata } from "next"
import Link from "next/link"

import { missing, site } from "@/content/site"

export const metadata: Metadata = { title: `${missing.title} · ${site.name}` }

export default function NotFound() {
  return (
    <div className="flex min-h-svh flex-col justify-center gap-5 px-4 py-10 lg:px-6">
      <h1 className="max-w-4xl text-title">{missing.title}</h1>
      <p className="max-w-xl text-lg leading-snug lg:text-xl">{missing.text}</p>
      <Link href="/" className="inline-flex h-13 items-center gap-2 self-start rounded-xl bg-primary px-5 text-lg font-bold text-primary-foreground">
        <ArrowLeft className="size-5" />
        {missing.back}
      </Link>
    </div>
  )
}
