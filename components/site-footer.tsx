import { Container } from "@/components/container"
import { UnderlineLink } from "@/components/underline-link"
import { privacy } from "@/content/privacy"
import { labels, site } from "@/content/site"

export function SiteFooter() {
  return (
    <Container as="footer" className="pt-16 pb-14 md:pb-20">
      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-foreground/8 pt-7 font-mono text-xs text-muted-foreground">
        <div className="flex flex-wrap items-center gap-x-6">
          <span>{site.copyright}</span>
          <a href={privacy.path} className="inline-flex min-h-11 items-center hover:text-foreground">
            {labels.privacy}
          </a>
        </div>
        <UnderlineLink href="#top" arrow="up" className="text-xs">
          {labels.backToTop}
        </UnderlineLink>
      </div>
    </Container>
  )
}
