import assert from 'node:assert/strict'
import test from 'node:test'
import {
  PANEL_GAP,
  PANEL_MARGIN,
  PANEL_MAX_HEIGHT,
  PANEL_MIN_HEIGHT,
  placePanel,
  preferredPanelHeight,
} from '../lib/types/placement.js'

/** Bottom of the placed box, for containment assertions. */
const bottom = placed => placed.top + placed.maxHeight

test('a composer in the middle of a tall window shows the panel above it', () => {
  // The reported case: a fresh session puts the composer in the middle of a
  // 1478px window, so the full box never fits below it.
  const viewportHeight = 1478
  const anchor = { left: 560, top: 900, bottom: 932 }
  const placed = placePanel(anchor, 420, 1512, viewportHeight)
  const natural = preferredPanelHeight(viewportHeight)
  assert.equal(natural, 580)
  assert.equal(placed.maxHeight, natural, 'the full box fits, so it is not clamped')
  assert.ok(bottom(placed) <= anchor.top - PANEL_GAP, 'the panel sits above the chip')
  assert.ok(placed.top >= PANEL_MARGIN, 'and stays inside the window')
})

test('a bottom-docked composer shows the full panel above it', () => {
  const placed = placePanel({ left: 120, top: 1368, bottom: 1400 }, 420, 1512, 1478)
  assert.equal(placed.maxHeight, preferredPanelHeight(1478))
  assert.equal(bottom(placed), 1368 - PANEL_GAP)
})

test('a composer with room below keeps the panel below it', () => {
  // Classic short conversation: the chip sits near the top of the viewport.
  const placed = placePanel({ left: 120, top: 200, bottom: 232 }, 420, 1512, 1478)
  assert.equal(placed.top, 232 + PANEL_GAP)
  assert.equal(placed.maxHeight, preferredPanelHeight(1478))
})

test('a viewport too short for the box clamps it to the roomier side', () => {
  const placed = placePanel({ left: 40, top: 100, bottom: 132 }, 420, 320, 240)
  assert.ok(placed.maxHeight >= PANEL_MIN_HEIGHT)
  assert.ok(placed.maxHeight <= preferredPanelHeight(240))
  assert.ok(placed.top >= PANEL_MARGIN)
  assert.ok(bottom(placed) <= 240 - PANEL_MARGIN)
})

test('a chip near the right edge keeps the panel inside the window', () => {
  const placed = placePanel({ left: 1100, top: 200, bottom: 232 }, 420, 1512, 1478)
  assert.equal(placed.left, 1512 - 420 - PANEL_MARGIN)
})

test('a panel wider than the window still starts at the margin', () => {
  const placed = placePanel({ left: 900, top: 200, bottom: 232 }, 420, 380, 700)
  assert.equal(placed.left, PANEL_MARGIN)
})

test('the placed box never leaves the viewport, for any trigger or window size', () => {
  const sizes = [[1512, 1478], [1280, 800], [900, 600], [420, 320], [320, 240]]
  for (const [viewportWidth, viewportHeight] of sizes) {
    for (let top = 0; top <= viewportHeight; top += 37) {
      const placed = placePanel({ left: 16, top, bottom: top + 32 }, 420, viewportWidth, viewportHeight)
      assert.ok(placed.top >= PANEL_MARGIN, `${viewportWidth}x${viewportHeight} @${top}: top ${placed.top}`)
      assert.ok(bottom(placed) <= viewportHeight - PANEL_MARGIN,
        `${viewportWidth}x${viewportHeight} @${top}: bottom ${bottom(placed)}`)
      assert.ok(placed.maxHeight <= PANEL_MAX_HEIGHT)
      assert.ok(placed.maxHeight >= PANEL_MIN_HEIGHT)
      assert.ok(placed.left >= PANEL_MARGIN)
    }
  }
})
