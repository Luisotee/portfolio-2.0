import type { Metadata } from "next"
import Link from "next/link"

import { JsonLd } from "@/components/json-ld"
import { SiteFooter } from "@/components/site-footer"
import { privacy } from "@/content/privacy"
import { labels, site } from "@/content/site"
import { jsonLdGraph, privacyPageNode } from "@/lib/json-ld"
import { openGraph } from "@/lib/metadata"

const title = `${privacy.title} · ${site.name}`

export const metadata: Metadata = {
  title,
  description: privacy.description,
  alternates: { canonical: privacy.path },
  // Not the shared object: its type and name fields describe the profile page.
  openGraph: {
    type: "website",
    siteName: openGraph.siteName,
    locale: openGraph.locale,
    url: privacy.path,
    title,
    description: privacy.description,
    // The root card (app/opengraph-image.tsx) isn't inherited once a page sets openGraph.
    images: [{ url: "/opengraph-image.png", width: 1200, height: 630, alt: site.title }],
  },
}

export default function PrivacyPage() {
  return (
    <>
      <JsonLd data={jsonLdGraph(privacyPageNode())} />
      <div className="max-w-3xl px-4 pt-6 text-lg leading-snug lg:px-6">
        <Link href="/" className="inline-flex min-h-11 items-center text-2xl font-black tracking-[-0.045em]">
          {site.name}
        </Link>
        <article className="pt-10">
          <h1 className="text-title">{privacy.title}</h1>
          <p className="mt-6 font-bold">
            {labels.effective} <time dateTime={privacy.effective}>{privacy.effective}</time>
          </p>
          <p className="mt-4">{privacy.intro}</p>
          {privacy.sections.map((section) => (
            <section key={section.title} className="mt-9">
              <h2 className="text-2xl font-extrabold tracking-[-0.02em]">{section.title}</h2>
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph} className="mt-2">
                  {paragraph}
                </p>
              ))}
              {section.link && (
                <a href={section.link.href} className="mt-2 inline-block py-1 font-bold wrap-anywhere underline underline-offset-4">
                  {section.link.label}
                </a>
              )}
            </section>
          ))}
        </article>
      </div>
      <SiteFooter />
    </>
  )
}
