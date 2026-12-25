"use client"

import type { SceneProps } from "./parts"
import { FileText, MapPin, Mic } from "lucide-react"
import { FireMap } from "./fire-map"
import { In } from "./parts"

/** A fire report by voice, up to the pin on the map. Rebuilt with sample content. */
// 0 voice note, 1 what it understood, 2 the yes, 3 filed, 4 question, 5 answer from the manual
export function TerraScene({ moment: b }: SceneProps) {
  const mine = "ml-auto w-fit shrink-0 max-w-[88%] rounded-xl rounded-br-sm bg-[#d6f5c8] px-3.5 py-2", its = "w-fit shrink-0 max-w-[92%] rounded-xl rounded-bl-sm bg-white px-3.5 py-2"
  return (
    <div className="flex size-full flex-col gap-3 text-[clamp(15px,min(2.5cqw,3.5cqh),23px)] leading-snug text-[#1b1b1b] @xl:flex-row @xl:gap-5">
      <div className="flex min-h-0 flex-1 flex-col overflow-clip rounded-xl bg-[#efe7dc] shadow-[0_24px_50px_-24px_rgb(0_0_0/.5)] @xl:w-[46%] @xl:flex-none">
        <p className="bg-[#0b6156] px-4 py-2.5 text-white"><b>Fire brigade</b>, WhatsApp group</p>
        <div className="flex min-h-0 flex-1 flex-col justify-end gap-2 overflow-clip p-3">
          <p className={mine}><Mic className="mr-2 inline size-[1.1em]" />“There’s fire in the dry grass by the river, heading for the road.”</p>
          <p className={mine}><MapPin className="mr-2 inline size-[1.1em]" />Location shared</p>
          {b > 0 && <In className={its}><b>Curupira</b><br />Grass fire by the river, moving toward the road, at your pin. Shall I file it?</In>}
          {b > 1 && <In className={mine}>Yes, file it</In>}
          {b > 2 && <In className={its}>Filed. The brigade can see it now.</In>}
          {b > 3 && <In className={mine}>How wide should a firebreak be in tall grass?</In>}
          {b > 4 && <In className={its}>At least twice the height of the grass, and wider when the wind is strong.<span className="mt-2 flex items-center gap-2 border-t border-black/15 pt-2 text-[#0b6156]"><FileText className="size-[1.1em] shrink-0" />Brigade manual, page 23</span></In>}
        </div>
      </div>
      <div className="flex h-36 shrink-0 items-center overflow-clip rounded-xl @xl:h-auto @xl:min-w-0 @xl:flex-1 @xl:overflow-visible"><FireMap filed={b > 2} /></div>
    </div>
  )
}
