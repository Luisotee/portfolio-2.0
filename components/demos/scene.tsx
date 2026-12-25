"use client"

import { AkdoScene } from "./akdo"
import type { SceneProps } from "./parts"
import { AwanaScene, HuaweiScene } from "./small"
import { TapnoteScene } from "./tapnote"
import { TourScene } from "./tour"
import { UnderdogsScene } from "./underdogs"

const scenes: Record<string, React.ComponentType<SceneProps>> = {
  tourlore: TourScene,
  tapnote: TapnoteScene,
  akdo: AkdoScene,
  underdogs: UnderdogsScene,
  "awana-digital": AwanaScene,
  huawei: HuaweiScene,
}

/** One moment of a piece of work's demo. The parent sets the size; scenes lay themselves out by it. */
export function Scene({ slug, moment }: { slug: string; moment: number }) {
  const Drawing = scenes[slug]
  return <div className="@container-size size-full">{Drawing && <Drawing moment={moment} />}</div>
}
