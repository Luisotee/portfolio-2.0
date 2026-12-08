import type { Metadata } from "next"

import { Container } from "@/components/container"
import { JsonLd } from "@/components/json-ld"
import { SiteFooter } from "@/components/site-footer"
import { UnderlineLink } from "@/components/underline-link"
import { privacy } from "@/content/privacy"
import { labels, seo, site } from "@/content/site"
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
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: seo.ogImageAlt }],
  },
}

export default function PrivacyPage() {
  return (
    <>
      <JsonLd data={jsonLdGraph(privacyPageNode())} />
      <main id="main">
        <Container className="pt-6">
          {/* The site header's links are anchors on the home page, so this page only links back. A full
              load, not next/link: cacheComponents would keep this page, and a second #main, in the DOM. */}
          {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
          <a href="/" className="inline-flex min-h-11 items-center font-mono text-sm text-soft hover:text-foreground">
            {site.domain}
          </a>
          <article className="max-w-2xl pt-12 md:pt-20">
            <h1 className="font-display text-section">{privacy.title}</h1>
            <p className="mt-6 font-mono text-sm text-primary">
              {labels.effective} <time dateTime={privacy.effective}>{privacy.effective}</time>
            </p>
            <p className="mt-6 text-lg text-soft">{privacy.intro}</p>
            {privacy.sections.map((section) => (
              <section key={section.title} className="mt-10">
                <h2 className="font-display text-2xl font-semibold tracking-tight">{section.title}</h2>
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph} className="mt-3 text-soft">
                    {paragraph}
                  </p>
                ))}
                {section.link && (
                  <UnderlineLink href={section.link.href} className="mt-1 wrap-anywhere">
                    {section.link.label}
                  </UnderlineLink>
                )}
              </section>
            ))}
          </article>
        </Container>
      </main>
      <SiteFooter />
    </>
  )
}
