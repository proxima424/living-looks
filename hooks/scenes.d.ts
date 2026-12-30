export type SceneName =
  | 'neon'
  | 'cyberpunk'
  | 'techno'
  | 'orbit'
  | 'forest'
  | 'tide'
  | 'sunny'
  | 'miami'
  | 'sakura'

export function isScene(name: string): name is SceneName

/** A moving scene: its SVG, and what it shows in words. */
export function sceneOf(name: SceneName): { source: string; alt: string }
