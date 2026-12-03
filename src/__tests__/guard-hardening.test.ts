import { describe, it, expect } from 'bun:test'
import { contrastRatio } from '../designsystem/audit.ts'
import { tokensToCss } from '../export/exportTokens.ts'
import { reorder } from '../schema/nodeOps.ts'
import { applyAutoLayout, DEFAULT_AUTOLAYOUT } from '../schema/layout.ts'
import type { Frame, Node } from '../schema/types.ts'

function ds(partial: { name?: string; family?: string } = {}) {
  return {
    name: partial.name ?? 'Test',
    tokens: {
      colors: { primary: '#112233', 'primary-fg': '#ffffff' },
      radii: { sm: 4 },
      spacing: { s: 8 },
      fonts: { family: partial.family ?? 'Inter', sizes: { sm: 12 } },
    },
  } as Parameters<typeof tokensToCss>[0]
}

function node(partial: Partial<Node> & Pick<Node, 'id'>): Node {
  return {
    type: 'rect',
    name: partial.id,
    x: 0,
    y: 0,
    width: 40,
    height: 20,
    style: {},
    ...partial,
  } as Node
}

describe('openprototype leftover guards', () => {
  it('computes contrast for 3-digit hex colors like #fff and #000', () => {
    const ratio = contrastRatio('#fff', '#000')
    expect(ratio).not.toBeNull()
    expect(ratio!).toBeGreaterThan(20)
    expect(contrastRatio('#000', '#FFF')).toEqual(contrastRatio('#000000', '#FFFFFF'))
  })

  it('quotes font-family values that contain spaces', () => {
    const css = tokensToCss(ds({ family: 'Source Sans 3' }))
    expect(css).toContain('--font-family: "Source Sans 3";')
    expect(css).not.toContain('--font-family: Source Sans 3;')
  })

  it('does not let a design-system name close the generated CSS comment', () => {
    const css = tokensToCss(ds({ name: 'Foo */ hack { color: red }' }))
    expect(css).not.toMatch(/Foo \*\/ /)
    // the declaration block must still start after a well-formed comment
    expect(css.startsWith(':root {')).toBe(true)
    expect(css).toContain('--font-family:')
  })

  it('keeps a node in place when reorder is called with an unknown direction', () => {
    const frame: Frame = {
      id: 'f1',
      name: 'Frame',
      x: 0,
      y: 0,
      width: 400,
      height: 300,
      nodes: [node({ id: 'a' }), node({ id: 'b' }), node({ id: 'c' })],
    }
    const out = reorder(frame, 'b', 'sideways')
    expect(out.nodes.map((n) => n.id)).toEqual(['a', 'b', 'c'])
    expect(out.nodes).toHaveLength(3)
  })

  it('falls back to default padding when auto-layout padding is missing', () => {
    const child = node({ id: 'child', width: 80, height: 30 })
    const container = node({
      id: 'box',
      width: 10,
      height: 10,
      children: [child],
      layout: { mode: 'vertical', gap: 8, align: 'start' } as Node['layout'],
    })
    const out = applyAutoLayout(container)
    expect(Number.isFinite(out.height)).toBe(true)
    expect(out.children![0].y).toBe(DEFAULT_AUTOLAYOUT.padding.top)
    expect(out.children![0].x).toBe(DEFAULT_AUTOLAYOUT.padding.left)
    expect(out.height).toBe(DEFAULT_AUTOLAYOUT.padding.top + 30 + DEFAULT_AUTOLAYOUT.padding.bottom)
  })
})
