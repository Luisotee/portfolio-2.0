/** TourLore's sample: a real afternoon it planned in Seville. Minutes at each place are the app's own. */
export type Stop = { name: string; minutes: number; walk: number; pin: [number, number, number]; path: [number, number][] }

export const stops: Stop[] = [
  { name: "Royal Alcázar", minutes: 75, walk: 0, pin: [3.4, 2.6, -2.2], path: [[7, 0.9], [5, 0.9], [3.4, 0.9]] },
  { name: "Seville Cathedral", minutes: 60, walk: 7, pin: [-3.8, 4.6, -2.6], path: [[0, 0.9], [-1.4, 0.4], [-1.5, -2.4]] },
  { name: "Bodega Santa Cruz", minutes: 45, walk: 4, pin: [-2.6, 2.8, 3.4], path: [[-1.5, 0.6], [-2.6, 1.9]] },
]

/** Takes stops in walking order while they fit, the way the app fills the time it is given. */
export function planWalk(hours: number) {
  const chosen: Stop[] = []
  let minutes = 0
  for (const s of stops) {
    const extra = s.minutes + (chosen.length ? s.walk : 0)
    if (minutes + extra > hours * 60) continue
    chosen.push(s)
    minutes += extra
  }
  return { stops: chosen, minutes }
}
