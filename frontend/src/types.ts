import type { ActionConfig, LovelaceCardConfig } from "./hass";

/** `level` compares each county with the whole country; `change` with its own week before. */
export type ColorBy = "level" | "change";
export const COLOR_BY: ColorBy[] = ["level", "change"];

/** `full` is one disease on the map, `list` every disease on a row of its own. */
export type Layout = "full" | "list";
export const LAYOUTS: Layout[] = ["full", "list"];

/** The parts of the full layout that can be left out, in the order the card shows them. */
export type Part = "show_key" | "show_inset" | "show_trend";
export const PARTS: Part[] = ["show_key", "show_inset", "show_trend"];

/** The map's height in a sections view's rows. */
export const MAP_ROWS = { least: 4, most: 10, preferred: 5 };

export interface ActionsConfig {
    tap_action?: ActionConfig;
    hold_action?: ActionConfig;
    double_tap_action?: ActionConfig;
}

export interface ThlCardConfig extends LovelaceCardConfig, ActionsConfig, Partial<Record<Part, boolean>> {
    /** The whole country's sensor of a disease, or several: buttons over the map, or the rows of the list. */
    entity: string | string[];
    layout?: Layout;
    /** Left out, the disease, or in the list the area. Only spaces is no title. */
    title?: string;
    icon?: string;
    /** How the counties are coloured. Left out, by level. */
    color_by?: ColorBy;
    /** The area_id of a county chosen whenever the card loads. Left out, the whole country. */
    default_area?: string;
    map_rows?: number;
}

/**
 * One area, as the thl integration writes it into the whole country's sensor's `values`.
 *
 * A disease has the cases and incidence; the flu-like illness visits have the share and visits.
 */
export interface Area {
    area_id: string;
    name: string;
    amount_last_week?: number;
    /** All three are missing when THL hasn't published the week before. */
    amount_two_weeks_ago?: number;
    change_in_numbers?: number;
    /** A rounded string such as "-15", or the number 0 when there were no cases to compare with. */
    change_percentage?: string | number;
    /** Cases per 100 000 people. */
    incidence_last_week?: number;
    incidence_two_weeks_ago?: number;
    /** Flu-like illness visits as a percentage of all primary care visits. */
    share_last_week?: number | null;
    share_two_weeks_ago?: number | null;
    visits_last_week?: number | null;
    all_visits_last_week?: number | null;
    /** The area's own sensors, whose statistics the trend is drawn from. */
    entity_id?: string | null;
    incidence_entity_id?: string | null;
}
