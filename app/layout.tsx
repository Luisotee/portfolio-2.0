import { Analytics } from "@vercel/analytics/next"
import { SpeedInsights } from "@vercel/speed-insights/next"
import type { Metadata, Viewport } from "next"
import { Schibsted_Grotesk } from "next/font/google"

import { MotionProvider } from "@/components/motion/motion-provider"
import { labels, site } from "@/content/site"
import { openGraph } from "@/lib/metadata"
import { cn } from "@/lib/utils"

import "./globals.css"

const schibsted = Schibsted_Grotesk({ variable: "--font-schibsted", subsets: ["latin"] })

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: site.title,
  description: site.description,
  authors: [{ name: site.name, url: site.url }],
  openGraph,
  // Title, description and image come from each page's openGraph.
  twitter: { card: "summary_large_image" },
}

export const viewport: Viewport = {
  // Mirrors --background in :root of app/globals.css.
  themeColor: "#32104a",
  colorScheme: "dark",
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={cn("dark antialiased", schibsted.variable)}>
      <body className="min-h-svh">
        <a
          href="#main"
          className="sr-only z-100 rounded-lg bg-primary font-bold text-primary-foreground focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:px-5 focus:py-3"
        >
          {labels.skipToContent}
        </a>
        <MotionProvider>
          {/* Here and not in the pages: cacheComponents keeps visited pages in the DOM, and an id must be unique. */}
          <main id="main">{children}</main>
        </MotionProvider>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  )
}
