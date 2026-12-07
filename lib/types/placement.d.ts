/** Space between the composer chip and the popover. */
export declare const PANEL_GAP = 8;
/** Kept free on every viewport edge. */
export declare const PANEL_MARGIN = 12;
/** Tallest the box may ever get; mirrors `.menu` in SkillHubPanel.module.css. */
export declare const PANEL_MAX_HEIGHT = 640;
/** The list area never exceeds this, so the chrome above it stays predictable. */
export declare const PANEL_LIST_CAP = 480;
/** Toolbar, tabs, search row and borders: the non-list part of the box. */
export declare const PANEL_CHROME = 100;
/** A clamped box below this is worse than overlapping, so overlap instead. */
export declare const PANEL_MIN_HEIGHT = 160;
export interface PanelAnchor {
    readonly left: number;
    readonly top: number;
    readonly bottom: number;
}
export interface PanelPlacement {
    readonly left: number;
    readonly top: number;
    readonly maxHeight: number;
}
/** Natural height of the popover box, matching the `height` declared on `.menu`. */
export declare function preferredPanelHeight(viewportHeight: number): number;
/**
 * Places the panel: fully below the trigger when it fits, otherwise fully
 * above, otherwise on the side with more room with its height clamped. The
 * returned box is always inside the viewport.
 */
export declare function placePanel(anchor: PanelAnchor, panelWidth: number, viewportWidth: number, viewportHeight: number): PanelPlacement;
//# sourceMappingURL=placement.d.ts.map