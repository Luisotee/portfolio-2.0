"use client"

import { AkdoScene } from "./akdo"
import { MeshScene } from "./mesh"
import type { SceneProps } from "./parts"
import { AwanaScene, HuaweiScene } from "./small"
import { TapnoteScene } from "./tapnote"
import { TerraScene } from "./terra"
import { TourScene } from "./tour"
import { UnderdogsScene } from "./underdogs"

const scenes: Record<string, React.ComponentType<SceneProps>> = {
  "agent-mesh": MeshScene,
  tourlore: TourScene,
  "terra-krya": TerraScene,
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
