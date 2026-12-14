import { describe, expect, it } from "vitest";

import en from "../src/localize/languages/en.json";
import fi from "../src/localize/languages/fi.json";
import { translate } from "../src/localize/localize";

describe("texts", () => {
    it("have the same keys in every language", () => {
        const keys = (table: object): string[] =>
            Object.entries(table).flatMap(([key, value]) =>
                typeof value === "object" ? keys(value).map((inner) => `${key}.${inner}`) : [key],
            );
        expect(keys(fi).sort()).toEqual(keys(en).sort());
    });

    it("are in the viewer’s language", () => {
        expect(translate("fi", "whole_country")).toBe("Koko maa");
        expect(translate("en", "whole_country")).toBe("Whole country");
    });

    it("take the language without its region", () => {
        expect(translate("fi-FI", "year_ago")).toBe("Vuosi sitten");
        expect(translate("en_GB", "year_ago")).toBe("A year ago");
        expect(translate("fi_FI", "year_ago")).toBe("Vuosi sitten");
        expect(translate("xx-YY", "year_ago")).toBe("A year ago");
    });

    it("fall back to English for a language that has no translation", () => {
        expect(translate("sv", "whole_country")).toBe("Whole country");
        expect(translate(undefined, "whole_country")).toBe("Whole country");
    });

    it("fill in what the text asks for", () => {
        expect(translate("en", "entity_not_found", { entity: "sensor.thl_influenssa" })).toBe("There is no entity sensor.thl_influenssa.");
    });

    it("give back the key when there is no such text", () => {
        expect(translate("en", "no_such_key")).toBe("no_such_key");
    });
});
