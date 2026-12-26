/** The walk in Seville that TourLore's own example plans, as it crosses the old town in the world. */
export type Stop = { name: string; pin: [number, number, number]; path: [number, number][] }

export const stops: Stop[] = [
  { name: "Royal Alcázar", pin: [3.4, 2.6, -2.2], path: [[7, 0.9], [5, 0.9], [3.4, 0.9]] },
  { name: "Seville Cathedral", pin: [-3.8, 4.6, -2.6], path: [[0, 0.9], [-1.4, 0.4], [-1.5, -2.4]] },
  { name: "Bodega Santa Cruz", pin: [-2.6, 2.8, 3.4], path: [[-1.5, 0.6], [-2.6, 1.9]] },
]
