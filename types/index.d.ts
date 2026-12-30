export type LookName =
  | 'neon'
  | 'cyberpunk'
  | 'techno'
  | 'orbit'
  | 'forest'
  | 'tide'
  | 'ink'
  | 'sunny'
  | 'miami'
  | 'sakura'
  | 'paper'

declare module 'claude-code' {
  interface PluginState {
    /** The look this session shows, for the catalogue to mark. */
    'living-looks': { look: Shaped<LookName | 'off'> }
  }
}
