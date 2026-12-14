import { describe, expect, it } from "vitest";

import { changeOf, limitDigits, shortName, stepOf } from "../src/areas";
import type { Area } from "../src/types";

const area = (values: Partial<Area>): Area => ({ area_id: "kainuun_hyvinvointialue", name: "Kainuun hyvinvointialue", ...values });
const whole = area({ area_id: "finland", incidence_last_week: 10 });
const byLevel = (incidence: number | undefined) => stepOf(area({ incidence_last_week: incidence }), "level", whole);

describe("a county's step by level", () => {
    it("goes by the share of the whole country's figure", () => {
        expect([4.9, 5, 7.9, 8, 12.5, 12.6, 20, 20.1].map(byLevel)).toEqual(["low2", "low", "low", "mid", "mid", "high", "high", "high2"]);
    });

    it("is none without cases, and everywhere when the whole country has none", () => {
        expect(byLevel(0)).toBe("none");
        expect(stepOf(area({ incidence_last_week: 0 }), "level", area({ incidence_last_week: 0 }))).toBe("none");
    });

    it("is unknown for a county the sensor doesn't carry, and for one with no visits at all", () => {
        expect(stepOf(undefined, "level", whole)).toBe("unknown");
        expect(stepOf(area({ share_last_week: null }), "level", area({ share_last_week: 0.1 }))).toBe("unknown");
    });

    it("compares the share of flu-like illness visits the same way", () => {
        expect(stepOf(area({ share_last_week: 0.3 }), "level", area({ share_last_week: 0.1 }))).toBe("high2");
    });
});

describe("a county's step by change", () => {
    const byChange = (values: Partial<Area>) => stepOf(area(values), "change", whole);

    it("goes by the change in percent", () => {
        expect(["-41", "-40", "-10", "10", "11", "40", "41"].map((change) => byChange({ change_percentage: change }))).toEqual([
            "low2",
            "low",
            "mid",
            "mid",
            "high",
            "high",
            "high2",
        ]);
    });

    it("tells no cases in either week from cases with nothing to compare with", () => {
        expect(byChange({ change_percentage: 0, amount_last_week: 0 })).toBe("none");
        expect(byChange({ change_percentage: 0, amount_last_week: 3 })).toBe("mid");
        // A string is a real reading of no change.
        expect(byChange({ change_percentage: "0", amount_last_week: 3 })).toBe("mid");
    });

    it("takes the change of the share for the flu-like illness visits, which come without one", () => {
        expect(changeOf(area({ share_last_week: 0.3, share_two_weeks_ago: 0.2 }))).toBeCloseTo(50);
        expect(changeOf(area({ share_last_week: 0.3, share_two_weeks_ago: 0 }))).toBeUndefined();
    });
});

describe("the legend's decimals", () => {
    it("keep the limits apart however small the whole country's figure is", () => {
        expect([180, 4, 0.1, 0.012, 0.0004].map(limitDigits)).toEqual([1, 1, 2, 3, 4]);
    });
});

describe("a county's short name", () => {
    it("leaves out its long last words, in both of THL's languages", () => {
        expect(["Lapin hyvinvointialue", "East Uusimaa wellbeing services county", "Helsingin kaupunki"].map(shortName)).toEqual([
            "Lapin HA",
            "East Uusimaa",
            "Helsingin kaupunki",
        ]);
    });
});
