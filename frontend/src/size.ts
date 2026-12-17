/**
 * The card's height in a sections view's rows, from its configuration alone: the parts it shows and the number of
 * diseases, never its width or its data. The map takes what the rows leave over the other parts.
 */
import { MAP_ROWS } from "./types";
import type { ThlCardConfig } from "./types";

/** A sections view's row and the gap between two, in pixels. */
const ROW = 56;
const ROW_GAP = 8;

/** The header with the week under it, and the figures, take a row each. */
const FIXED_ROWS = 2;
const PILLS_ROWS = 1;
const TREND_ROWS = 2;

/** The configured sensors, one or several. */
export function entitiesOf(config: Partial<ThlCardConfig>): string[] {
    return [config.entity ?? []].flat().filter(Boolean);
}

/** One sensor or a list of them. None at all is valid, as the card then asks for one. */
export function validEntity(entity: unknown): boolean {
    return [entity ?? []].flat().every((id) => typeof id === "string");
}

/** The list has a row for each disease under its header. */
export function rowsOf(config: Partial<ThlCardConfig>): number {
    const count = entitiesOf(config).length;
    if (config.layout === "list") {
        return 1 + Math.max(1, count);
    }
    return (
        FIXED_ROWS + (count > 1 ? PILLS_ROWS : 0) + (config.map_rows ?? MAP_ROWS.preferred) + (config.show_trend === false ? 0 : TREND_ROWS)
    );
}

/** The height of that many rows in pixels, the gaps between them included. */
export function heightOf(rows: number): number {
    return rows * (ROW + ROW_GAP) - ROW_GAP;
}

export function validMapRows(rows: unknown): boolean {
    return (
        rows === undefined || rows === null || (Number.isInteger(rows) && Number(rows) >= MAP_ROWS.least && Number(rows) <= MAP_ROWS.most)
    );
}

/** The options the card had for its size before 3.0. */
const REMOVED_OPTIONS = ["map_width", "height_mode", "height", "max_height", "row_step"];

/** The first removed option a configuration still has. */
export function removedOption(config: object): string | undefined {
    return REMOVED_OPTIONS.find((name) => name in config);
}
