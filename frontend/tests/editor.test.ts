import { beforeEach, describe, expect, it } from "vitest";

import { cardEntities } from "../src/editor";
import type { ThlCardEditor } from "../src/editor";
import type { HomeAssistant } from "../src/hass";
import type { ThlCardConfig } from "../src/types";

const THL = "Data provided by Finnish Institute for Health and Welfare (THL)";
const sensor = (id: string, values?: unknown) => ({ entity_id: id, state: "1", attributes: { values, attribution: THL } });

const hass: HomeAssistant = {
    locale: { language: "fi" },
    states: {
        "sensor.thl_influenssa": sensor("sensor.thl_influenssa", [
            { area_id: "finland", name: "Kaikki hyvinvointialueet" },
            { area_id: "lapin_hyvinvointialue", name: "Lapin hyvinvointialue" },
            { area_id: "etela-karjalan_hyvinvointialue", name: "Etelä-Karjalan hyvinvointialue" },
        ]),
        "sensor.thl_norovirus": sensor("sensor.thl_norovirus", []),
        // A county's sensor has no areas to draw.
        "sensor.thl_influenssa_lappi": sensor("sensor.thl_influenssa_lappi"),
    },
};

interface Field {
    name: string;
    selector?: { select?: { options: { value: string; label: string }[] } };
    schema?: Field[];
}

type Form = HTMLElement & {
    schema: Field[];
    data: Record<string, unknown>;
    computeLabel: (entry: { name: string }) => string;
    computeHelper: (entry: { name: string }) => string | undefined;
};

async function editor(config: Partial<ThlCardConfig> = {}, language = "fi"): Promise<{ form: Form; sent: ThlCardConfig[] }> {
    const element = document.createElement("thl-card-editor") as ThlCardEditor;
    element.setConfig({ type: "custom:thl-card", entity: "sensor.thl_influenssa", ...config } as ThlCardConfig);
    element.hass = { ...hass, locale: { language } };
    const sent: ThlCardConfig[] = [];
    element.addEventListener("config-changed", (event) => sent.push((event as CustomEvent<{ config: ThlCardConfig }>).detail.config));
    document.body.append(element);
    await element.updateComplete;
    return { form: element.shadowRoot?.querySelector("ha-form") as Form, sent };
}

const change = (form: Form, value: Record<string, unknown>) =>
    form.dispatchEvent(new CustomEvent("value-changed", { detail: { value: { ...form.data, ...value } } }));

beforeEach(() => {
    document.body.innerHTML = "";
});

describe("the visual editor", () => {
    it("offers only the sensors that carry every area", () => {
        expect(cardEntities(hass)).toEqual(["sensor.thl_influenssa", "sensor.thl_norovirus"]);
    });

    it("labels every field and choice, in each language", async () => {
        for (const language of ["fi", "en"]) {
            const { form } = await editor({}, language);
            const fields = form.schema.flatMap((field) => [field, ...(field.schema ?? [])]);
            for (const { name, selector } of fields) {
                expect(form.computeLabel({ name }), name).not.toContain("editor.");
                for (const option of selector?.select?.options ?? []) {
                    expect(option.label, name).not.toContain("editor.");
                }
            }
        }
    });

    it("offers the counties by name after the whole country", async () => {
        const { form } = await editor();
        expect(form.schema.find(({ name }) => name === "default_area")?.selector?.select?.options.map(({ label }) => label)).toEqual([
            "Koko maa",
            "Etelä-Karjalan hyvinvointialue",
            "Lapin hyvinvointialue",
        ]);
    });

    it("offers the icon's colour only where there is an icon to colour", async () => {
        const names = async (config: Partial<ThlCardConfig>) => (await editor(config)).form.schema.map(({ name }) => name);
        expect(await names({})).not.toContain("icon_color");
        expect(await names({ icon: "mdi:virus" })).toContain("icon_color");
        expect(await names({ icon: "mdi:virus", layout: "list" })).not.toContain("icon_color");
    });

    it("writes the icon's colour only once it is switched off", async () => {
        const { form, sent } = await editor({ icon: "mdi:virus" });
        expect(form.data.icon_color).toBe(true);
        change(form, { icon_color: false });
        change(form, { icon_color: true });
        expect(sent.map(({ icon_color }) => icon_color)).toEqual([false, undefined]);
    });

    it("says what an empty title shows in each layout", async () => {
        const helper = async (config: Partial<ThlCardConfig>) => (await editor(config)).form.computeHelper({ name: "title" });
        expect(await helper({})).toContain("taudin nimi");
        expect(await helper({ layout: "list" })).toContain("alueen nimi");
    });

    it("leaves the defaults out of the configuration", async () => {
        const { form, sent } = await editor({ color_by: "change", default_area: "lapin_hyvinvointialue" });
        change(form, { color_by: "level", default_area: "" });
        expect(sent).toEqual([{ type: "custom:thl-card", entity: "sensor.thl_influenssa" }]);
    });

    it("turns the ticks to and from the card's options", async () => {
        const { form, sent } = await editor({ show_key: false });
        expect(form.data.shown).toEqual(["show_inset", "show_trend"]);
        change(form, { shown: ["show_key", "show_inset"] });
        expect(sent).toEqual([{ type: "custom:thl-card", entity: "sensor.thl_influenssa", show_trend: false }]);
    });

    it("keeps one sensor as it was written, and several as a list", async () => {
        const { form, sent } = await editor();
        change(form, { entity: ["sensor.thl_norovirus"] });
        change(form, { entity: ["sensor.thl_influenssa", "sensor.thl_norovirus"] });
        expect(sent.map(({ entity }) => entity)).toEqual(["sensor.thl_norovirus", ["sensor.thl_influenssa", "sensor.thl_norovirus"]]);
    });
});
