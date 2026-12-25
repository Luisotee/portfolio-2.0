import { MapPin } from "lucide-react"
import type { Metadata } from "next"

import { ContactLinks } from "@/components/contact-links"
import { GithubIcon } from "@/components/icons/github-icon"
import { JsonLd } from "@/components/json-ld"
import { FreeRoom } from "@/components/rooms/free-room"
import { Room } from "@/components/rooms/room"
import { SiteFooter } from "@/components/site-footer"
import { intro, labels, site } from "@/content/site"
import { smallWorks } from "@/content/works"
import { jsonLdGraph, profilePageNode } from "@/lib/json-ld"
import { openGraph } from "@/lib/metadata"
import { companyWorks, ownWorks } from "@/lib/works"

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  openGraph: { ...openGraph, url: "/" },
}

export default function Home() {
  return (
    <>
      <JsonLd data={jsonLdGraph(profilePageNode())} />
      <header className="flex flex-col justify-between gap-6 px-4 pt-6 pb-8 lg:flex-row lg:items-end lg:px-6 lg:pt-8">
        <div>
          <h1 className="text-name">{site.name}</h1>
          <p className="mt-4 text-xl leading-snug font-bold tracking-[-0.01em] lg:text-2xl">{intro.title}</p>
          <p className="max-w-[52ch] text-xl leading-snug lg:text-2xl">{site.description}</p>
          <p className="mt-3 flex items-center gap-2 text-lg lg:text-xl">
            <MapPin className="size-5 shrink-0 text-amber" />
            {intro.place}
          </p>
        </div>
        <ContactLinks className="shrink-0 lg:w-84" />
      </header>

      <div className="flex flex-col gap-10 px-4 lg:px-6">
        <section>
          <h2 className="pb-3 text-2xl font-extrabold tracking-[-0.02em]">{labels.own}</h2>
          <div className="grid gap-2.5 xl:grid-cols-2">
            {ownWorks.map((w) => (
              <Room key={w.slug} work={w} wide />
            ))}
          </div>
          <ul className="mt-2.5 grid gap-2.5 md:grid-cols-3">
            {smallWorks.map((w) => (
              <li key={w.name}>
                <a href={w.href} className="flex h-full flex-col rounded-lg bg-raised p-5 hover:bg-foreground hover:text-background focus-visible:rounded-lg">
                  <span className="flex items-start justify-between gap-4 text-xl leading-tight font-extrabold tracking-[-0.02em]">
                    {w.name}
                    <GithubIcon className="size-6 shrink-0" />
                    <span className="sr-only">{labels.onGithub}</span>
                  </span>
                  <span className="mt-2 block text-base leading-snug lg:text-lg">{w.text}</span>
                </a>
              </li>
            ))}
          </ul>
        </section>
        <section>
          <h2 className="pb-3 text-2xl font-extrabold tracking-[-0.02em]">{labels.company}</h2>
          <div className="grid gap-2.5 md:grid-cols-2 xl:grid-cols-3">
            {companyWorks.map((w) => (
              <Room key={w.slug} work={w} />
            ))}
          </div>
        </section>
        <FreeRoom />
      </div>
      <SiteFooter />
    </>
  )
}
