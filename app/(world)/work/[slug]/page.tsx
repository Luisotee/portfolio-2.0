import { ArrowLeft, ArrowRight, ExternalLink } from "lucide-react"
import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"

import { ContactLinks } from "@/components/contact-links"
import { DemoPlayer } from "@/components/demos/demo-player"
import { JsonLd } from "@/components/json-ld"
import { GithubIcon } from "@/components/icons/github-icon"
import { Controls } from "@/components/world/controls"
import { demos } from "@/content/demos"
import { labels, site } from "@/content/site"
import { works } from "@/content/works"
import { placeClass } from "@/lib/colors"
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
    <article className={cn("pointer-events-auto mt-[46svh] rounded-t-3xl px-4 pt-5 pb-10 duration-500 ease-out-strong lg:mt-0 lg:min-h-svh lg:w-[42vw] lg:rounded-none lg:px-10 lg:pt-7 motion-safe:animate-in motion-safe:slide-in-from-bottom-16 lg:motion-safe:slide-in-from-bottom-0 lg:motion-safe:slide-in-from-left-24", placeClass[work.color])}>
      <JsonLd data={jsonLdGraph(workPageNode(work))} />
      <Link href="/" className="inline-flex h-11 items-center gap-2 text-lg font-bold underline-offset-4 hover:underline">
        <ArrowLeft className="size-5" />
        {labels.allWork}
      </Link>
      <p className="mt-4 text-2xl font-extrabold tracking-[-0.02em] lg:mt-8">{work.name}</p>
      <h1 className="mt-1 text-title">{work.head}</h1>
      <p className="mt-4 text-lg leading-snug lg:text-xl">
        <b>{work.role}</b>
        {work.kind === "company" && ` at ${work.name}`}. {work.where}, {work.when}.
      </p>
      <div className="mt-7 empty:hidden">
        <Controls slug={work.slug} />
      </div>
      <p className="mt-7 text-xl leading-snug lg:text-2xl">{work.what}</p>
      {work.parts?.map((p) => (
        <a key={p.name} href={p.href} className="group mt-3 block rounded-xl bg-paper p-5 text-ink hover:bg-amber">
          <span className="flex items-start justify-between gap-4 text-2xl leading-tight font-extrabold tracking-[-0.02em]">
            {p.name}
            <GithubIcon className="size-7 shrink-0" />
            <span className="sr-only">{labels.onGithub}</span>
          </span>
          <span className="mt-2 block text-lg leading-snug">{p.text}</span>
        </a>
      ))}
      {work.did.length > 0 && (
        <>
          <h2 className="mt-8 text-2xl font-extrabold tracking-[-0.02em]">{labels.did}</h2>
          <ul className="mt-3 flex flex-col gap-2.5 text-lg leading-snug lg:text-xl">
            {work.did.map((d) => (
              <li key={d}>{d}</li>
            ))}
          </ul>
        </>
      )}
      {work.result && <p className="mt-8 text-2xl leading-[1.15] font-extrabold tracking-[-0.02em] lg:text-3xl">{work.result}</p>}
      {work.link && (
        <a href={work.link.href} className="mt-6 inline-flex h-14 items-center gap-3 rounded-xl bg-ink px-6 text-xl font-bold text-paper transition-transform active:scale-98">
          {work.link.label}
          <ExternalLink className="size-5" />
        </a>
      )}
      {demo && (
        <>
          <h2 className="mt-12 text-2xl font-extrabold tracking-[-0.02em]">{labels.onScreen}</h2>
          <DemoPlayer slug={work.slug} demo={demo} className="mt-4 h-[44rem]" />
        </>
      )}
      {work.tools.length > 0 && (
        <>
          <h2 className="mt-12 text-2xl font-extrabold tracking-[-0.02em]">{labels.builtWith}</h2>
          <dl className="mt-3 text-lg leading-snug">
            {work.tools.map((t) => (
              <div key={t.name} className="grid grid-cols-[8.5rem_1fr] gap-4 py-1.5">
                <dt className="font-bold">{t.name}</dt>
                <dd>{t.use}</dd>
              </div>
            ))}
          </dl>
        </>
      )}
      <Link href={workPath(next.slug)} className="mt-12 flex items-center gap-3 text-3xl font-black tracking-[-0.03em] underline decoration-3 underline-offset-8">
        {labels.next}: {next.name}
        <ArrowRight className="size-7" />
      </Link>
      <ContactLinks className="mt-10" />
    </article>
  )
}
