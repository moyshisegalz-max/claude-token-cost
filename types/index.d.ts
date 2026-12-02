export type Totals = {
  input: number
  output: number
  cacheRead: number
  cacheWrite: number
  turns: number
}

declare module 'claude-code' {
  interface PluginState {
    'token-cost': { totals: Totals; usd: number | null }
  }
}
