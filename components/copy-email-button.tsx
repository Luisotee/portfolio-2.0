"use client"

import { Check, Copy } from "lucide-react"
import { useEffect, useRef, useState } from "react"

import { Button } from "@/components/ui/button"
import { labels } from "@/content/site"

export function CopyEmailButton({ email }: { email: string }) {
  const [copied, setCopied] = useState(false)
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined)

  useEffect(() => () => clearTimeout(timer.current), [])

  async function copy() {
    try {
      await navigator.clipboard.writeText(email)
    } catch {
      return
    }
    setCopied(true)
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setCopied(false), 1800)
  }

  return (
    <Button onClick={copy} className="h-12 gap-2 bg-background px-5 text-base font-bold text-foreground hover:bg-raised [&_svg]:size-4.5!">
      {copied ? <Check /> : <Copy />}
      <span aria-live="polite">{copied ? labels.copied : labels.copyEmail}</span>
    </Button>
  )
}
