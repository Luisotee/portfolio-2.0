import { CopyEmailButton } from "@/components/copy-email-button"
import { freeRoom, site } from "@/content/site"

/** The last room: the way in for whoever is hiring. */
export function FreeRoom() {
  return (
    <section id="contact" className="grid gap-10 rounded-lg bg-foreground p-5 text-background lg:grid-cols-[1.6fr_1fr] lg:p-10">
      <div>
        <h2 className="text-name">{freeRoom.title}</h2>
        <p className="mt-5 text-2xl font-bold tracking-[-0.015em]">{freeRoom.text}</p>
        <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
          <a href={`mailto:${site.email}`} className="text-xl font-bold wrap-anywhere underline decoration-2 underline-offset-6 lg:text-3xl">
            {site.email}
          </a>
          <CopyEmailButton email={site.email} />
        </div>
      </div>
      <dl className="flex flex-col justify-end gap-4 text-lg leading-snug">
        {freeRoom.facts.map((f) => (
          <div key={f.name}>
            <dt className="font-bold">{f.name}</dt>
            <dd>{f.text}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
