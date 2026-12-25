import { ArrowRight, ExternalLink, LayoutGrid } from "lucide-react"
import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ViewTransition } from "react"

import { ContactLinks } from "@/components/contact-links"
import { DemoPlayer } from "@/components/demos/demo-player"
import { JsonLd } from "@/components/json-ld"
import { RoomList } from "@/components/rooms/room-list"
import { Button } from "@/components/ui/button"
import { demos } from "@/content/demos"
import { labels, site } from "@/content/site"
import { works } from "@/content/works"
import { roomClass } from "@/lib/colors"
import { jsonLdGraph, workPageNode } from "@/lib/json-ld"
import { openGraph } from "@/lib/metadata"
import { cn } from "@/lib/utils"
import { findWork, nextWork, workPath } from "@/lib/works"

export function generateStaticParams() {
  return works.map(({ slug }) => ({ slug }))
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const work = findWork((await params).slug)
  if (!work) return {}
  const title = `${work.name}, by ${site.name}`
  const description = `${work.head}. ${work.what}`
  return {
    title,
    description,
    alternates: { canonical: workPath(work.slug) },
    openGraph: { type: "article", siteName: openGraph.siteName, locale: openGraph.locale, url: workPath(work.slug), title, description },
  }
}

export default async function WorkPage({ params }: PageProps<"/work/[slug]">) {
  const work = findWork((await params).slug)
  if (!work) notFound()
  const demo = demos[work.slug]
  const next = nextWork(work.slug)
  return (
    <div className="lg:grid lg:min-h-svh lg:grid-cols-[18rem_1fr]">
      <JsonLd data={jsonLdGraph(workPageNode(work))} />
      <div className="sticky top-0 z-10 bg-background max-lg:pt-3 lg:flex lg:h-svh lg:flex-col lg:gap-5 lg:py-6">
        <div className="flex items-center justify-between gap-4 px-4 pb-3 lg:block lg:pr-3 lg:pb-0 lg:pl-6">
          <p className="text-2xl leading-none font-black tracking-[-0.045em] lg:text-3xl">{site.name}</p>
          <Link href="/" className="flex h-11 items-center gap-2 text-lg font-bold underline-offset-4 hover:underline lg:mt-2">
            <LayoutGrid className="size-5" />
            {labels.allWork}
          </Link>
        </div>
        <RoomList current={work.slug} />
        <ContactLinks small className="mt-auto pr-3 pl-6 max-lg:hidden" />
      </div>

      <ViewTransition name={`room-${work.slug}`} share="room" default="none">
        <article className={cn("flex min-w-0 flex-col overflow-x-clip p-4 lg:my-3 lg:mr-3 lg:rounded-lg lg:px-10 lg:py-8", roomClass[work.color])}>
          <h1 className="max-w-[30ch] text-title">{work.head}</h1>
          <p className="mt-4 text-lg lg:text-xl">
            <b>{work.role}</b>
            {work.kind === "company" && ` at ${work.name}`}. {work.where}, {work.when}.
          </p>
          <div className="mt-7 grid items-start gap-x-12 gap-y-10 xl:grid-cols-[1.65fr_1fr]">
            {demo && <DemoPlayer slug={work.slug} demo={demo} className="h-[46rem] md:h-[40rem] lg:h-[clamp(28rem,calc(100svh-17rem),46rem)]" />}
            <div className="text-lg leading-snug">
              <p className="text-xl leading-snug">{work.what}</p>
              <h2 className="mt-7 text-xl font-extrabold">{labels.did}</h2>
              <ul className="mt-2 list-disc space-y-2 pl-5">
                {work.did.map((d) => (
                  <li key={d}>{d}</li>
                ))}
              </ul>
              <p className="mt-6 text-xl leading-snug font-bold">{work.result}</p>
              {work.link && (
                <Button nativeButton={false} render={<a href={work.link.href} />} className="mt-6 h-12 gap-2 bg-background px-5 text-lg font-bold text-foreground hover:bg-raised [&_svg]:size-5!">
                  {work.link.label}
                  <ExternalLink />
                </Button>
              )}
            </div>
          </div>
          <h2 className="mt-12 text-xl font-extrabold">{labels.builtWith}</h2>
          <dl className="mt-3 grid gap-x-10 text-lg leading-snug sm:grid-cols-2 2xl:grid-cols-3">
            {work.tools.map((t) => (
              <div key={t.name} className="grid grid-cols-[8.5rem_1fr] gap-4 border-t border-current/25 py-3">
                <dt className="font-bold">{t.name}</dt>
                <dd>{t.use}</dd>
              </div>
            ))}
          </dl>
          <Link href={workPath(next.slug)} className="mt-12 flex items-center gap-3 self-start text-2xl font-extrabold tracking-[-0.02em] underline decoration-2 underline-offset-6">
            {labels.next}: {next.name}
            <ArrowRight className="size-6" />
          </Link>
        </article>
      </ViewTransition>
      <ContactLinks className="p-4 lg:hidden" />
    </div>
  )
}
