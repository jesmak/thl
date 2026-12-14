import { afterEach, describe, expect, it, vi } from "vitest";

import type { HomeAssistant } from "../src/hass";
import { fetchTrends, isoWeek, niceTop, startOfWeek, weekStart, weeklyPoints, weeksBefore, withCurrent, yearAgoOf } from "../src/trend";

// Week 38 of 2026 starts on Monday 14 September; the tests run in Helsinki's time.
const MONDAY = new Date(2026, 8, 14).getTime();
const NOW = new Date(2026, 8, 16, 12).getTime();

/** Midnight of a day some weeks before week 38's Monday, as Home Assistant starts a day's row. */
const day = (weeks: number, days = 0) => new Date(2026, 8, 14 - 7 * weeks + days).getTime();

afterEach(() => {
    process.env.TZ = "Europe/Helsinki";
});

describe("weeks", () => {
    it("start on their Monday", () => {
        expect(weekStart(day(0, 3) + 5000)).toBe(MONDAY);
        expect(weekStart(MONDAY)).toBe(MONDAY);
        expect(weekStart(MONDAY - 1)).toBe(day(1));
    });

    it("are numbered as ISO does", () => {
        expect(isoWeek(MONDAY)).toBe(38);
        expect(isoWeek(new Date(2026, 0, 1).getTime())).toBe(1);
        expect(isoWeek(new Date(2027, 0, 1).getTime())).toBe(53);
    });

    it("are found by number, the newest one, across the turn of the year", () => {
        expect(startOfWeek(37, NOW)).toBe(day(1));
        expect(startOfWeek(53, new Date(2027, 0, 6).getTime())).toBe(new Date(2026, 11, 28).getTime());
        expect(startOfWeek(54, NOW)).toBeUndefined();
    });
});

describe("the trend", () => {
    it("takes the last value of each finished week, as the figure of the week before", () => {
        const rows = [
            { start: day(2), mean: 4 },
            { start: day(1), mean: 4 },
            { start: day(1, 2), mean: 5 },
            { start: day(1, 3), mean: null },
            // The week still running may not have its figure yet.
            { start: day(0, 1), mean: 6 },
        ];
        expect(weeklyPoints(rows, NOW)).toEqual([
            { start: day(3), value: 4 },
            { start: day(2), value: 5 },
        ]);
    });

    it("keeps its Mondays across a clock change", () => {
        // Clocks go forward on Sunday 29 March 2026.
        const rows = [23, 30].map((date, index) => ({ start: new Date(2026, 2, date).getTime(), mean: index }));
        expect(weeklyPoints(rows, NOW).map(({ start }) => new Date(start).getDate())).toEqual([16, 23]);
    });

    it("counts a day on the same date for a viewer in another time zone", () => {
        const rows = [{ start: day(1), mean: 4 }];
        process.env.TZ = "America/New_York";
        expect(weeklyPoints(rows, NOW).map(({ start }) => isoWeek(start))).toEqual([36]);
    });

    it("ends in the figure the sensor shows, also when THL has corrected it", () => {
        const points = [
            { start: day(3), value: 4 },
            { start: day(2), value: 5 },
        ];
        expect(withCurrent(points, day(1), 7)).toEqual([...points, { start: day(1), value: 7 }]);
        expect(withCurrent(points, day(2), 6)).toEqual([points[0], { start: day(2), value: 6 }]);
    });

    it("leaves out weeks after the one the sensor shows, which only repeat it", () => {
        const points = [
            { start: day(3), value: 4 },
            { start: day(2), value: 4 },
        ];
        expect(withCurrent(points, day(3), 4)).toEqual([{ start: day(3), value: 4 }]);
    });

    it("has the same week a year ago, in a year of 52 weeks and of 53", () => {
        const weekly = (end: number) => Array.from({ length: 54 }, (_, index) => ({ start: weeksBefore(end, 53 - index), value: index }));
        expect(yearAgoOf(weekly(day(1)), day(1))).toBe(1);
        const week10 = new Date(2027, 2, 8).getTime();
        expect(isoWeek(week10)).toBe(10);
        expect(yearAgoOf(weekly(week10), week10)).toBe(0);
        // 2025 had no week 53.
        const week53 = new Date(2026, 11, 28).getTime();
        expect(yearAgoOf(weekly(week53), week53)).toBeUndefined();
    });

    it("is fetched for every sensor at once, empty for one without statistics", async () => {
        const callWS = vi.fn().mockResolvedValue({ "sensor.a": [{ start: day(1), mean: 4 }] });
        const trends = await fetchTrends({ states: {}, callWS } as unknown as HomeAssistant, ["sensor.a", "sensor.b"], NOW);
        expect(callWS).toHaveBeenCalledOnce();
        expect(trends).toEqual({ "sensor.a": [{ start: day(2), value: 4 }], "sensor.b": [] });
    });
});

describe("the scale's top", () => {
    it("is a round number no lower than the highest value", () => {
        expect([0, 0.012, 0.3, 1, 5.1, 22.5, 430].map(niceTop)).toEqual([1, 0.02, 0.4, 1, 6, 25, 500]);
    });
});
