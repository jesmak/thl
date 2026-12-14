import { WHOLE_COUNTRY } from "./const";
import type { Area, ColorBy } from "./types";

/**
 * The class a county is coloured by, a class of the card's styles too. From `low2` to `high2` a county is under or over
 * the whole country's level, or its cases fell or rose. `none` is no cases at all, and `unknown` a county whose numbers
 * the sensor doesn't carry.
 */
export type Step = "high2" | "high" | "mid" | "low" | "low2" | "none" | "unknown";

/** The bounds of the steps, against the whole country's level, and for the change in percent. */
export const LEVEL_BOUNDS = [0.5, 0.8, 1.25, 2];
export const CHANGE_BOUNDS = [-40, -10, 10, 40];

export function findArea(areas: Area[], id: string): Area | undefined {
    return areas.find((area) => area.area_id === id);
}

/** A wellbeing services county's name without its long last words: "HA" in Finnish, and nothing in English. */
export function shortName(name: string): string {
    return name.replace(/ hyvinvointialue$/, " HA").replace(/ wellbeing services county$/i, "");
}

/** The cases, or the flu-like illness visits, of an area: nothing when the sensor doesn't carry it, or has no figure. */
export function caseCount(area: Area | undefined): number | undefined {
    return area?.amount_last_week ?? area?.visits_last_week ?? undefined;
}

/** Whether the sensor is the flu-like illness visits rather than a disease. */
export function isVisits(areas: Area[]): boolean {
    return findArea(areas, WHOLE_COUNTRY)?.share_last_week !== undefined;
}

/** The figure that compares fairly between areas: incidence per 100 000, or the share of visits. */
export function level(area: Area | undefined): number | undefined {
    return area?.incidence_last_week ?? area?.share_last_week ?? undefined;
}

/** The sensor whose statistics hold the area's level, a county of the flu-like illness visits having only that one. */
export function levelEntity(area: Area | undefined): string | undefined {
    return (area?.share_last_week === undefined ? area?.incidence_entity_id : area.entity_id) ?? undefined;
}

/**
 * The change from the week before in percent, or nothing when there was nothing to compare with. For a disease the
 * integration sends a rounded string, and the number 0 when there were no cases the week before. The flu-like illness
 * visits come without one, so their change is the change of their share.
 */
export function changeOf(area: Area | undefined): number | undefined {
    if (area?.change_percentage !== undefined) {
        const change = Number(area.change_percentage);
        return area.change_percentage === 0 || !Number.isFinite(change) ? undefined : change;
    }
    const now = area?.share_last_week ?? undefined;
    const before = area?.share_two_weeks_ago ?? undefined;
    return now === undefined || !before ? undefined : ((now - before) / before) * 100;
}

export function stepOf(area: Area | undefined, colorBy: ColorBy, whole: Area | undefined): Step {
    return colorBy === "level" ? levelStep(area, whole) : changeStep(area);
}

/** By how the county compares with the whole country. */
function levelStep(area: Area | undefined, whole: Area | undefined): Step {
    const value = level(area);
    const national = level(whole);
    if (value === undefined || national === undefined) {
        return "unknown";
    }
    if (value === 0 || national === 0) {
        return "none";
    }
    const ratio = value / national;
    const [low2, low, high, high2] = LEVEL_BOUNDS;
    return ratio < low2 ? "low2" : ratio < low ? "low" : ratio > high2 ? "high2" : ratio > high ? "high" : "mid";
}

/** By how the county's cases changed from the week before. One with nothing to compare with is in the middle. */
function changeStep(area: Area | undefined): Step {
    // A county of the flu-like illness visits with no visits at all has no share to change.
    if (area === undefined || area.share_last_week === null) {
        return "unknown";
    }
    const change = changeOf(area);
    if (change === undefined) {
        return caseCount(area) === 0 ? "none" : "mid";
    }
    const [low2, low, high, high2] = CHANGE_BOUNDS;
    return change < low2 ? "low2" : change < low ? "low" : change > high2 ? "high2" : change > high ? "high" : "mid";
}

/**
 * The decimals that keep the legend's limits apart, one at least: a whole country's figure of 0.1 needs two, and the
 * share of flu-like illness visits in the summer three.
 */
export function limitDigits(national: number): number {
    for (let digits = 1; digits < 4; digits += 1) {
        const limits = LEVEL_BOUNDS.map((bound) => Number((national * bound).toFixed(digits)));
        if (limits[0] > 0 && new Set(limits).size === limits.length) {
            return digits;
        }
    }
    return 4;
}
