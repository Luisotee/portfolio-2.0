import { Suspense } from "react"

import { Controls } from "@/components/world/controls"
import { Stage } from "@/components/world/stage"

/** The world lives here, so opening a project moves the camera and never replaces the scene. */
export default function WorldLayout({ children }: LayoutProps<"/">) {
  return (
    <>
      <Suspense>
        <Stage />
      </Suspense>
      <div className="pointer-events-none relative z-10">{children}</div>
      <Suspense>
        <Controls />
      </Suspense>
    </>
  )
}
