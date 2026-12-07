// Geometry for the composer's SkillHub popover.
//
// The panel is portaled to <body> and `position: fixed`, so it does not follow
// the composer on its own. CSS `position-try-fallbacks: flip-block` does not
// help here either: it only flips a `position-area`, so a box taller than the
// space left below the trigger keeps its explicit `top: anchor(bottom)` and the
// list runs off the window — which is exactly what the first message of a
// session produces, because the composer sits mid-window before it, then drops
// to the bottom. The placement is therefore measured here and clamped.

/** Space between the composer chip and the popover. */
export const PANEL_GAP = 8
/** Kept free on every viewport edge. */
export const PANEL_MARGIN = 12
/** Tallest the box may ever get; mirrors `.menu` in SkillHubPanel.module.css. */
export const PANEL_MAX_HEIGHT = 640
/** The list area never exceeds this, so the chrome above it stays predictable. */
export const PANEL_LIST_CAP = 480
/** Toolbar, tabs, search row and borders: the non-list part of the box. */
export const PANEL_CHROME = 100
/** A clamped box below this is worse than overlapping, so overlap instead. */
export const PANEL_MIN_HEIGHT = 160

export interface PanelAnchor {
  readonly left: number
  readonly top: number
  readonly bottom: number
}

export interface PanelPlacement {
  readonly left: number
  readonly top: number
  readonly maxHeight: number
}

/** Natural height of the popover box, matching the `height` declared on `.menu`. */
export function preferredPanelHeight(viewportHeight: number): number {
  return Math.min(
    PANEL_MAX_HEIGHT,
    viewportHeight - 2 * PANEL_MARGIN,
    Math.min(PANEL_LIST_CAP, viewportHeight * 0.6) + PANEL_CHROME,
  )
}

/**
 * Places the panel: fully below the trigger when it fits, otherwise fully
 * above, otherwise on the side with more room with its height clamped. The
 * returned box is always inside the viewport.
 */
export function placePanel(
  anchor: PanelAnchor,
  panelWidth: number,
  viewportWidth: number,
  viewportHeight: number,
): PanelPlacement {
  const height = preferredPanelHeight(viewportHeight)
  const spaceBelow = viewportHeight - anchor.bottom - PANEL_GAP - PANEL_MARGIN
  const spaceAbove = anchor.top - PANEL_GAP - PANEL_MARGIN
  const fitsBelow = spaceBelow >= height
  const fitsAbove = spaceAbove >= height
  const below = fitsBelow || (!fitsAbove && spaceBelow >= spaceAbove)
  const available = Math.max(below ? spaceBelow : spaceAbove, PANEL_MIN_HEIGHT)
  const maxHeight = Math.min(height, available)
  const top = below ? anchor.bottom + PANEL_GAP : anchor.top - PANEL_GAP - maxHeight
  return {
    left: Math.min(
      Math.max(PANEL_MARGIN, anchor.left),
      Math.max(PANEL_MARGIN, viewportWidth - panelWidth - PANEL_MARGIN),
    ),
    top: Math.max(PANEL_MARGIN, Math.min(top, viewportHeight - maxHeight - PANEL_MARGIN)),
    maxHeight,
  }
}
