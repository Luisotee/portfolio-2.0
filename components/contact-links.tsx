import { FileText, Mail } from "lucide-react"

import { GithubIcon } from "@/components/icons/github-icon"
import { LinkedinIcon } from "@/components/icons/linkedin-icon"
import { contacts, labels, type ContactKind } from "@/content/site"
import { cn } from "@/lib/utils"

const look: Record<ContactKind, { Icon: React.ComponentType<React.ComponentProps<"svg">>; hover: string }> = {
  email: { Icon: Mail, hover: "hover:bg-coral" },
  cv: { Icon: FileText, hover: "hover:bg-amber" },
  github: { Icon: GithubIcon, hover: "hover:bg-violet" },
  linkedin: { Icon: LinkedinIcon, hover: "hover:bg-mint" },
}

/** The four things a recruiter looks for, as one bar. */
export function ContactLinks({ className }: { className?: string }) {
  return (
    <nav aria-label={labels.contact} className={cn("inline-grid grid-cols-4 overflow-clip rounded-2xl bg-paper text-ink", className)}>
      {contacts.map(({ kind, label, href }) => {
        const { Icon, hover } = look[kind]
        return (
          <a key={kind} href={href} className={cn("group flex flex-col items-center gap-1.5 px-3 py-3 text-base font-bold focus-visible:outline-offset-[-4px] sm:px-6 sm:py-4 sm:text-lg", hover)}>
            <Icon className="size-6 transition-transform duration-200 ease-out-strong group-hover:-translate-y-0.5 group-hover:scale-112 sm:size-7" />
            {label}
          </a>
        )
      })}
    </nav>
  )
}
