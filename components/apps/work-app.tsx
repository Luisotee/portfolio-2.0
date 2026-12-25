import { DemoPlayer } from "@/components/demos/demo-player"
import { demos } from "@/content/demos"

import { FireChat } from "./fire-chat"
import { MeshApp } from "./mesh-app"
import { TourApp } from "./tour-app"

const live: Record<string, React.ComponentType> = { "agent-mesh": MeshApp, tourlore: TourApp, "terra-krya": FireChat }

/** What the work looks like in use: the real app where it can run here, else its screens replayed. */
export function WorkApp({ slug }: { slug: string }) {
  const App = live[slug]
  if (App) return <App />
  const demo = demos[slug]
  return demo ? <DemoPlayer slug={slug} demo={demo} className="h-[40rem]" /> : null
}
