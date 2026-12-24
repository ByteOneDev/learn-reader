import { describe, expect, it } from 'vitest'
import { LearnCore } from '../src/main/core'
import { openDatabase } from '../src/main/db'

const RSS = (n: number): string =>
  `<?xml version="1.0"?><rss version="2.0"><channel><title>R</title><link>https://r.example/</link>${Array.from(
    { length: n },
    (_, i) => `<item><title>A${i}</title><link>https://r.example/${i}</link><guid>g${i}</guid></item>`
  ).join('')}</channel></rss>`

describe('source supprimée pendant une actualisation', () => {
  it('ne compte pas d’erreur et n’écrit rien pour la source disparue', async () => {
    let release: () => void = () => {}
    let slow = false
    const store = await openDatabase(null)
    const core = new LearnCore(store, async (url) => {
      if (url.includes('favicon') || !url.includes('feed')) return new Response('', { status: 404 })
      if (slow) await new Promise<void>((r) => (release = r))
      return new Response(RSS(slow ? 5 : 2), { headers: { 'Content-Type': 'application/rss+xml' } })
    })
    const source = await core.addSource({ input: 'https://r.example/feed.xml' })
    slow = true
    const running = core.refresh()
    await new Promise((r) => setTimeout(r, 20))
    core.removeSource(source.id)
    release()
    const result = await running
    expect(result.errors).toEqual([])
    expect(store.getSource(source.id)).toBeUndefined()
    expect(store.listItems({ view: { type: 'source', sourceId: source.id }, showHidden: true }).length).toBe(0)
  })
})
