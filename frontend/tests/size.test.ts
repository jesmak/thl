import { describe, expect, it } from "vitest";

import { removedOption, rowsOf, validMapRows } from "../src/size";

describe("the card's rows", () => {
    it("follow from its configuration", () => {
        expect(rowsOf({ entity: "sensor.a" })).toBe(9);
        expect(rowsOf({ entity: ["sensor.a"] })).toBe(9);
        expect(rowsOf({ entity: ["sensor.a", "sensor.b"] })).toBe(10);
        expect(rowsOf({ entity: "sensor.a", show_trend: false })).toBe(7);
        expect(rowsOf({ entity: "sensor.a", map_rows: 4 })).toBe(8);
        // The legend and the inset are beside the map.
        expect(rowsOf({ entity: "sensor.a", show_key: false, show_inset: false })).toBe(9);
    });

    it("are one for each disease and one for the header in the list", () => {
        expect(rowsOf({ layout: "list", entity: ["sensor.a", "sensor.b", "sensor.c", "sensor.d"], map_rows: 8 })).toBe(5);
    });
});

describe("the options", () => {
    it("take a map of 4 to 10 whole rows", () => {
        expect([undefined, 4, 10].every(validMapRows)).toBe(true);
        expect([3, 11, 4.5, "5"].some(validMapRows)).toBe(false);
    });

    it("name an option of 2.x that is gone", () => {
        expect(removedOption({ entity: "sensor.a", map_width: 300 })).toBe("map_width");
        expect(removedOption({ entity: "sensor.a" })).toBeUndefined();
    });
});
