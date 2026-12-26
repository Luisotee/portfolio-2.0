import type { Vec } from "./kit"

/** Where each place stands, how high its label floats and how close the camera comes. */
export const places: Record<string, { at: Vec; label: number; near: number }> = {
  "agent-mesh": { at: [0.5, 0, 0], label: 4.6, near: 21 },
  tourlore: { at: [21, 0, 13], label: 7, near: 22 },
  "open-source": { at: [0.5, 0, 13.5], label: 4.6, near: 18 },
  "terra-krya": { at: [-22, 0, -10], label: 4.2, near: 24 },
  tapnote: { at: [6.5, 0, -13], label: 4.6, near: 18 },
  akdo: { at: [21, 0, -13], label: 10.4, near: 22 },
  underdogs: { at: [21, 0, 0], label: 11, near: 23 },
  "awana-digital": { at: [-22.5, 0, 11], label: 3.4, near: 22 },
  huawei: { at: [-5.5, 0, -13.5], label: 10.6, near: 22 },
}
