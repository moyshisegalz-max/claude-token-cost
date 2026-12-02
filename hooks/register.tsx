import { atom, read, update } from 'claude-code'
import type { EngineInterface, Register } from 'claude-code'

import type { Totals } from '../types'

const ZERO: Totals = { input: 0, output: 0, cacheRead: 0, cacheWrite: 0, turns: 0 }

const totals = atom({ plugin: 'token-cost', key: 'totals' } as const, ZERO)
const usd = atom({ plugin: 'token-cost', key: 'usd' } as const, null)

const fmt = (n: number): string =>
  n >= 1_000_000 ? `${(n / 1_000_000).toFixed(2)}M` : n >= 1_000 ? `${(n / 1_000).toFixed(1)}k` : `${n}`

const money = (v: number | null): string => (v === null ? '—' : `$${v.toFixed(v < 1 ? 3 : 2)}`)

const line = (t: Totals, cost: number | null): string =>
  `💰 ~${money(cost)} · in ${fmt(t.input + t.cacheRead + t.cacheWrite)} · out ${fmt(t.output)} · cache read ${fmt(t.cacheRead)}`

async function refresh($: EngineInterface): Promise<void> {
  const usage = await $.session.usage()
  const cost = usage.cost?.usd ?? null
  await update($, usd, () => cost)
  $.ui.status(line(await read($, totals), cost))
}

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    const result = await next(e)
    await refresh($)
    return result
  })

  on('turn.complete', async ($, e, next) => {
    const result = await next(e)
    const u = e.usage
    if (u) {
      await update($, totals, t => ({
        input: t.input + u.input_tokens,
        output: t.output + u.output_tokens,
        cacheRead: t.cacheRead + u.cache_read_input_tokens,
        cacheWrite: t.cacheWrite + u.cache_creation_input_tokens,
        turns: e.agentId === undefined ? t.turns + 1 : t.turns,
      }))
    }
    await refresh($)
    return result
  })

  on('ui.render', { component: 'AbovePrompt' }, async ($, e, next) => {
    if (e.props.hasSurvey) return next(e)
    const t = await read($, totals)
    const cost = await read($, usd)
    const { Box, Text } = $.ui.resolve(e)
    return (
      <Box>
        <Text dimColor>
          {line(t, cost)} · {t.turns} turns (estimate)
        </Text>
      </Box>
    )
  })
}
