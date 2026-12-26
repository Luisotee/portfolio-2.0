import type { Metadata } from "next"
import Link from "next/link"

import { ContactLinks } from "@/components/contact-links"
import { CopyEmailButton } from "@/components/copy-email-button"
import { JsonLd } from "@/components/json-ld"
import { SiteFooter } from "@/components/site-footer"
import { contact, intro, labels, site } from "@/content/site"
import { placeClass } from "@/lib/colors"
import { jsonLdGraph, profilePageNode } from "@/lib/json-ld"
import { openGraph } from "@/lib/metadata"
import { cn } from "@/lib/utils"
import { companyWorks, ownWorks, workPath } from "@/lib/works"

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  openGraph: { ...openGraph, url: "/" },
}

export default function Home() {
  return (
    <>
      <JsonLd data={jsonLdGraph(profilePageNode())} />
      <header className="flex h-svh flex-col items-start px-4 pt-6 pb-6 lg:justify-between lg:px-10 lg:py-10">
        <h1 className="text-name">
          {site.firstName}
          <br className="max-lg:hidden" /> {site.lastName}
        </h1>
        <div className="mt-5 lg:mt-0 lg:max-w-[29rem]">
          <p className="text-2xl leading-[1.05] font-extrabold tracking-[-0.02em] lg:text-4xl">{intro.title}</p>
          <p className="mt-2.5 text-lg leading-snug lg:mt-4 lg:text-xl">{intro.text}</p>
          <ContactLinks className="pointer-events-auto mt-4 lg:mt-6" />
        </div>
      </header>
      <div className="pointer-events-auto bg-paper text-ink">
        {[
          { label: labels.own, works: ownWorks },
          { label: labels.company, works: companyWorks },
        ].map((group) => (
          <section key={group.label} className="px-4 pt-12 lg:px-10 lg:pt-20">
            <h2 className="text-title">{group.label}</h2>
            <ul className="mt-5 lg:mt-8">
              {group.works.map((w) => (
                <li key={w.slug}>
                  <Link href={workPath(w.slug)} className={cn("group grid gap-x-8 gap-y-1 rounded-xl px-4 py-5 lg:grid-cols-[17rem_1fr_19rem] lg:items-baseline lg:px-6 lg:py-6", "mb-2", placeClass[w.color])}>
                    <span className="text-3xl leading-none font-black tracking-[-0.03em] transition-transform duration-300 ease-out-strong group-hover:translate-x-2 lg:text-4xl">{w.name}</span>
                    <span className="text-xl leading-snug font-bold lg:text-2xl">{w.head}</span>
                    <span className="text-lg leading-snug lg:text-right">
                      {w.role}
                      <br />
                      {w.where}, {w.when}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
        <div className="h-16 lg:h-24" />
      </div>
      <section className="pointer-events-auto grid gap-10 bg-ink px-4 py-14 text-paper lg:grid-cols-[1.7fr_1fr] lg:items-end lg:px-10 lg:py-24">
        <div>
          <h2 className="max-w-[12ch] text-name">{contact.title}</h2>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
            <a href={`mailto:${site.email}`} className="text-[min(1.5rem,6.2vw)] font-bold wrap-anywhere underline decoration-3 underline-offset-8 lg:text-4xl">
              {site.email}
            </a>
            <CopyEmailButton email={site.email} />
          </div>
        </div>
        <dl className="flex flex-col gap-4 text-xl leading-snug">
          {contact.facts.map((f) => (
            <div key={f.name}>
              <dt className="font-extrabold">{f.name}</dt>
              <dd>{f.text}</dd>
            </div>
          ))}
        </dl>
      </section>
      <div className="pointer-events-auto bg-ink text-paper">
        <SiteFooter />
      </div>
    </>
  )
}
