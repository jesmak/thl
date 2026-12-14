import { describe, expect, it } from "vitest";

import { COUNTIES } from "../src/map/counties";
import { SPOTS, STRIPS, spotFor } from "../src/map/labels";

/** The areas the thl integration publishes; the map has to match them exactly. */
const AREA_IDS = [
    "ita-uudenmaan_hyvinvointialue",
    "keski-uudenmaan_hyvinvointialue",
    "lansi-uudenmaan_hyvinvointialue",
    "vantaan_ja_keravan_hyvinvointialue",
    "varsinais-suomen_hyvinvointialue",
    "satakunnan_hyvinvointialue",
    "kanta-hameen_hyvinvointialue",
    "pirkanmaan_hyvinvointialue",
    "paijat-hameen_hyvinvointialue",
    "kymenlaakson_hyvinvointialue",
    "etela-karjalan_hyvinvointialue",
    "etela-savon_hyvinvointialue",
    "pohjois-savon_hyvinvointialue",
    "pohjois-karjalan_hyvinvointialue",
    "keski-suomen_hyvinvointialue",
    "etela-pohjanmaan_hyvinvointialue",
    "pohjanmaan_hyvinvointialue",
    "keski-pohjanmaan_hyvinvointialue",
    "pohjois-pohjanmaan_hyvinvointialue",
    "kainuun_hyvinvointialue",
    "lapin_hyvinvointialue",
    "helsingin_kaupunki",
    "ahvenanmaa",
];

describe("the map", () => {
    it("has a shape for every area the integration reports", () => {
        expect(COUNTIES.map((county) => county.id).sort()).toEqual([...AREA_IDS].sort());
    });

    it("knows the room for a number in every shape, never wider for a higher number", () => {
        expect(Object.keys(SPOTS).sort()).toEqual([...AREA_IDS].sort());
        expect(Object.values(SPOTS).every((spots) => spots.length === STRIPS.length)).toBe(true);
        for (const [id, spots] of Object.entries(SPOTS)) {
            const widths = spots.map(([, , half]) => half);
            expect(widths, id).toEqual([...widths].sort((a, b) => b - a));
        }
    });

    it("takes the lowest strip that holds the number, and none for a number higher than every strip", () => {
        const spots = SPOTS["lapin_hyvinvointialue"];
        expect(spotFor("lapin_hyvinvointialue", 20)).toBe(spots[0]);
        expect(spotFor("lapin_hyvinvointialue", 41)).toBe(spots[1]);
        expect(spotFor("lapin_hyvinvointialue", 61)).toBeUndefined();
        expect(spotFor("helsingin_kaupunki", 20)).toBeUndefined();
    });

    it("gives every shape path data", () => {
        for (const county of COUNTIES) {
            expect(county.d.length, county.id).toBeGreaterThan(100);
            expect(county.d.startsWith("m") || county.d.startsWith("M"), county.id).toBe(true);
        }
    });
});
