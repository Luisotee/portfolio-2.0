import type { Language } from "@/content/types"

/** Dot and bar colors, defined as theme tokens in globals.css. */
export const languageColor: Record<Language, string> = {
  TypeScript: "bg-lang-typescript",
  Python: "bg-lang-python",
  JavaScript: "bg-lang-javascript",
  Go: "bg-lang-go",
}
