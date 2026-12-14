/**
 * The trend of an area, from the statistics the thl integration keeps for the area's sensor.
 *
 * A week's figure is published during the week after it, so a sensor changes in the middle of a week. Averaging a week
 * would mix two figures; the last value of each week is the newest figure that week had, and it is the figure of the
 * week before.
 */
import type { HomeAssistant } from "./hass";

/** The trend covers a year and the same week a year ago, whichever of 52 and 53 weeks the year has. */
export const TREND_WEEKS = 54;

/** THL may be up to three weeks late, and a figure is shown the week after its own. */
const LATE_WEEKS = 4;

export interface TrendPoint {
    /** The Monday of the week the figure is from, at midnight in the viewer's time. */
    start: number;
    value: number;
}

interface StatisticRow {
    start: number | string;
    mean?: number | null;
}

/**
 * Home Assistant starts a day's statistics at midnight in its own time zone. Counting from the middle of that day
 * puts it on the same date for a viewer up to twelve hours ahead or behind.
 */
const HALF_DAY = 12 * 60 * 60 * 1000;

/** The Monday of the week a moment falls in, at midnight in the viewer's time. */
export function weekStart(moment: number): number {
    const date = new Date(moment);
    date.setHours(0, 0, 0, 0);
    date.setDate(date.getDate() - ((date.getDay() + 6) % 7));
    return date.getTime();
}

/** The same moment some days later, by the calendar, so a clock change in between doesn't move it off its hour. */
export function daysAfter(moment: number, days: number): number {
    const date = new Date(moment);
    date.setDate(date.getDate() + days);
    return date.getTime();
}

/** The same moment some weeks earlier, by the calendar. */
export function weeksBefore(moment: number, weeks: number): number {
    return daysAfter(moment, -7 * weeks);
}

/** The ISO week number of a moment, in the viewer's time. */
export function isoWeek(moment: number): number {
    // The Thursday of the week decides its year, and so its number.
    const thursday = new Date(daysAfter(weekStart(moment), 3));
    const firstThursday = new Date(daysAfter(weekStart(new Date(thursday.getFullYear(), 0, 4).getTime()), 3));
    return 1 + Math.round((thursday.getTime() - firstThursday.getTime()) / (7 * 24 * 60 * 60 * 1000));
}

/** The Monday of the newest week with that number, which the sensor gives without its year. */
export function startOfWeek(week: number, now: number = Date.now()): number | undefined {
    for (let back = 0; back <= 52; back += 1) {
        const start = weeksBefore(weekStart(now), back);
        if (isoWeek(start) === week) {
            return start;
        }
    }
    return undefined;
}

/**
 * The last value of each finished week, oldest first, each with the week its figure is from. The week still running is
 * left out: its figure may not be in the statistics yet.
 */
export function weeklyPoints(rows: StatisticRow[], now: number = Date.now()): TrendPoint[] {
    const running = weekStart(now);
    const byWeek = new Map<number, number>();
    for (const row of rows) {
        if (row.mean === null || row.mean === undefined) {
            continue;
        }
        const start = typeof row.start === "number" ? row.start : Date.parse(row.start);
        const week = weekStart(start + HALF_DAY);
        // The rows come oldest first, so a later row of the same week replaces an earlier one.
        if (week < running) {
            byWeek.set(weeksBefore(week, 1), row.mean);
        }
    }
    return [...byWeek.entries()].sort(([a], [b]) => a - b).map(([start, value]) => ({ start, value }));
}

/**
 * The trend ending in the week the sensor shows, with the figure it shows now. A figure published this week is not in
 * the finished weeks' statistics yet.
 *
 * A finished week is named by the week before it, which is wrong when THL published nothing that week: it kept the
 * figure of a week earlier. Such points, after the week the sensor shows, are left out, as they repeat it.
 */
export function withCurrent(points: TrendPoint[], shown: number | undefined, value: number | undefined): TrendPoint[] {
    if (shown === undefined) {
        return points;
    }
    const earliest = weeksBefore(shown, TREND_WEEKS - 1);
    const known = points.filter((point) => point.start >= earliest && (value === undefined ? point.start <= shown : point.start < shown));
    return value === undefined ? known : [...known, { start: shown, value }];
}

/** The figure of the same week a year ago, by its number, when the trend reaches that far. */
export function yearAgoOf(points: TrendPoint[], shown: number | undefined): number | undefined {
    if (shown === undefined) {
        return undefined;
    }
    const week = isoWeek(shown);
    const recent = weeksBefore(shown, 50);
    return points.find((point) => point.start < recent && isoWeek(point.start) === week)?.value;
}

/** Fetches the finished weeks of several sensors at once. A sensor without statistics has no points. */
export async function fetchTrends(hass: HomeAssistant, ids: string[], now: number = Date.now()): Promise<Record<string, TrendPoint[]>> {
    const result =
        (await hass.callWS?.<Record<string, StatisticRow[] | undefined>>({
            type: "recorder/statistics_during_period",
            start_time: new Date(weeksBefore(weekStart(now), TREND_WEEKS + LATE_WEEKS)).toISOString(),
            statistic_ids: ids,
            period: "day",
            types: ["mean"],
        })) ?? {};
    return Object.fromEntries(ids.map((id) => [id, weeklyPoints(result[id] ?? [], now)]));
}

/** The scale's top: the least of 1, 2, 2.5, 4, 5, 6, 8 and 10 times a power of ten that holds the value. */
export function niceTop(value: number): number {
    if (!(value > 0)) {
        return 1;
    }
    const power = 10 ** Math.floor(Math.log10(value));
    const step = [1, 2, 2.5, 4, 5, 6, 8, 10].find((candidate) => candidate * power >= value * (1 - 1e-9)) ?? 10;
    return Number((step * power).toPrecision(3));
}
