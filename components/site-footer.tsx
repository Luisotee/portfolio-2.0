import Link from "next/link"

import { privacy } from "@/content/privacy"
import { labels, site } from "@/content/site"

export function SiteFooter() {
  return (
    <footer className="flex justify-between gap-6 px-4 py-6 text-base lg:px-6">
      <p>{site.copyright}</p>
      <Link href={privacy.path} className="underline underline-offset-4">
        {labels.privacy}
      </Link>
    </footer>
  )
}
