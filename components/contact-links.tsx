import { FileText, Mail } from "lucide-react"

import { GithubIcon } from "@/components/icons/github-icon"
import { LinkedinIcon } from "@/components/icons/linkedin-icon"
import { Button } from "@/components/ui/button"
import { contacts, labels, type ContactKind } from "@/content/site"
import { cn } from "@/lib/utils"

const icons: Record<ContactKind, React.ComponentType<React.ComponentProps<"svg">>> = {
  email: Mail,
  cv: FileText,
  github: GithubIcon,
  linkedin: LinkedinIcon,
}

/** The four things a recruiter looks for. Email is the solid one. */
export function ContactLinks({ small, className }: { small?: boolean; className?: string }) {
  return (
    <nav aria-label={labels.contact} className={cn("grid grid-cols-2 gap-2", className)}>
      {contacts.map(({ kind, label, href }, i) => {
        const Icon = icons[kind]
        return (
          <Button
            key={kind}
            nativeButton={false}
            render={<a href={href} />}
            className={cn(
              "h-14 justify-start gap-3 px-4 text-lg sm:px-5 font-bold [&_svg]:size-5!",
              small && "h-11 gap-1.5 px-2.5 text-base sm:px-2.5 [&_svg]:size-4.5!",
              i > 0 && "bg-raised text-foreground hover:bg-foreground hover:text-background",
              i === 0 && "hover:bg-amber hover:text-amber-ink"
            )}
          >
            <Icon />
            {label}
          </Button>
        )
      })}
    </nav>
  )
}
