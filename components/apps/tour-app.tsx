import { DemoPlayer } from "@/components/demos/demo-player"
import { demos } from "@/content/demos"
import { apps } from "@/content/site"

import { LiveFrame } from "./live-frame"

/**
 * The real TourLore app, served by its own site (402 by 874 pixels, scaled to the phone drawn here). Real screens
 * stand in for it where it can't load. The app's code is private, so it never goes into this repo.
 */
export function TourApp() {
  return (
    <LiveFrame
      name="tourlore"
      src="https://tourlore.co/embed/app?lang=en"
      title={apps.tour.title}
      className="@container mx-auto h-[46rem] max-w-[22rem]"
      frameClass="absolute top-0 left-1/2 h-[874px] w-[402px] origin-top -translate-x-1/2 scale-[0.842] rounded-[3.2rem] border-10 border-[#0b0a09] bg-[#0b0a09] box-content"
      instead={<DemoPlayer slug="tourlore" demo={demos.tourlore} className="h-full" />}
    />
  )
}
