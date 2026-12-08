import { site } from "./site"
import type { PrivacyPolicy } from "./types"

export const privacy: PrivacyPolicy = {
  path: "/privacy",
  title: "Privacy policy",
  description: "How Luis Otavio's personal tools that use Google sign-in handle Google account data.",
  effective: "2026-12-08",
  intro:
    "This policy covers my personal tools that use Google sign-in: Hermes Gmail (a personal assistant) and an rclone client for Google Drive. It does not cover analytics on this website.",
  sections: [
    {
      title: "Who uses them",
      paragraphs: ["Only I, Luis Otavio, use these tools, and only with my own Google accounts."],
    },
    {
      title: "What they access",
      paragraphs: [
        "They read and change my own Gmail, Google Drive, Calendar, Docs and Sheets data, to do what I ask.",
      ],
    },
    {
      title: "How the data is used",
      paragraphs: [
        "The data is not sold, used for advertising or used to train models.",
        "It is not shared with anyone, except that the assistant sends what a request needs to the AI model providers that process it (Anthropic and Google).",
      ],
    },
    {
      title: "Storage and revoking access",
      paragraphs: [
        "Sign-in tokens are kept on my own machines. Access can be revoked at any time in the Google account's permissions.",
      ],
      link: { href: "https://myaccount.google.com/permissions", label: "myaccount.google.com/permissions" },
    },
    {
      title: "Google API data",
      paragraphs: [
        "The use of information received from Google APIs follows the Google API Services User Data Policy, including the Limited Use requirements.",
      ],
      link: {
        href: "https://developers.google.com/terms/api-services-user-data-policy",
        label: "Google API Services User Data Policy",
      },
    },
    {
      title: "Contact",
      paragraphs: ["Questions about this policy go to the address below."],
      link: { href: `mailto:${site.email}`, label: site.email },
    },
  ],
}
