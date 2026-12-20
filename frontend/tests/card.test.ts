import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import "../src/thl-card";
import type { ThlCard } from "../src/thl-card";
import type { HassEntity, HomeAssistant } from "../src/hass";
import type { Area, ThlCardConfig } from "../src/types";

// Wednesday of week 38, so week 37 is 7.–13.9.
const NOW = new Date(2026, 8, 16, 12);
const FLU = "sensor.flu";
const VISITS = "sensor.visits";

const area = (id: string, name: string, cases: number, before: number, incidence: number): Area => ({
    area_id: id,
    name,
    amount_last_week: cases,
    amount_two_weeks_ago: before,
    change_in_numbers: cases - before,
    change_percentage: before ? String(Math.round(((cases - before) / before) * 100)) : 0,
    incidence_last_week: incidence,
    entity_id: `${FLU}_${id}`,
    incidence_entity_id: `${FLU}_${id}_incidence`,
});

const AREAS = [
    area("finland", "Kaikki hyvinvointialueet", 170, 200, 3),
    area("lapin_hyvinvointialue", "Lapin hyvinvointialue", 12, 0, 6.8),
    area("kainuun_hyvinvointialue", "Kainuun hyvinvointialue", 0, 9, 0),
    area("helsingin_kaupunki", "Helsingin kaupunki", 41, 30, 6.1),
];

const VISIT_AREAS: Area[] = [
    {
        area_id: "finland",
        name: "Kaikki hyvinvointialueet",
        share_last_week: 0.012,
        share_two_weeks_ago: 0.01,
        visits_last_week: 220,
        all_visits_last_week: 1_900_000,
        entity_id: `${VISITS}_finland`,
    },
];

const entity = (id: string, name: string, values: Area[], week = 37): HassEntity => ({
    entity_id: id,
    state: "1",
    attributes: { disease_name: name, last_week: week, values },
});

/** A row for the week whose figure is from some weeks before week 37. */
const row = (back: number, mean: number) => ({ start: new Date(2026, 8, 14 - 7 * back).getTime(), mean });

function hass(overrides: Partial<HomeAssistant> = {}): HomeAssistant {
    return {
        locale: { language: "fi" },
        states: { [FLU]: entity(FLU, "Influenssa", AREAS), [VISITS]: entity(VISITS, "Influenssankaltaiset käynnit", VISIT_AREAS, 36) },
        callWS: vi.fn(async ({ statistic_ids: ids }: Record<string, unknown>) =>
            Object.fromEntries((ids as string[]).map((id) => [id, [row(52, 22.5), row(2, 4), row(1, 5)]])),
        ) as unknown as HomeAssistant["callWS"],
        ...overrides,
    };
}

async function card(config: Partial<ThlCardConfig> = {}, state = hass()): Promise<ThlCard> {
    const element = document.createElement("thl-card") as ThlCard;
    element.setConfig({ type: "custom:thl-card", entity: FLU, ...config });
    element.hass = state;
    document.body.append(element);
    await settle(element);
    return element;
}

/** Until the trends fetched are drawn. */
async function settle(element: ThlCard): Promise<void> {
    for (let turn = 0; turn < 5; turn += 1) {
        await element.updateComplete;
        await Promise.resolve();
    }
}

const find = (element: ThlCard, selector: string) => element.shadowRoot?.querySelector<HTMLElement>(selector) ?? undefined;
const all = (element: ThlCard, selector: string) => [...(element.shadowRoot?.querySelectorAll<HTMLElement>(selector) ?? [])];
const textOf = (node: Element | undefined) => node?.textContent?.replace(/\s+/g, " ").trim();
const tiles = (element: ThlCard) => all(element, ".tile").map(textOf);
const county = (element: ThlCard, id: string) => find(element, `.map [data-area="${id}"]`);

beforeEach(() => {
    vi.useFakeTimers({ now: NOW });
    document.body.innerHTML = "";
});

afterEach(() => {
    vi.useRealTimers();
});

describe("the configuration", () => {
    it("is refused with what is wrong in it", () => {
        const element = document.createElement("thl-card") as ThlCard;
        const set = (config: object) => () => element.setConfig({ type: "custom:thl-card", entity: FLU, ...config });
        expect(set({ entity: 5 })).toThrow("Invalid configuration");
        expect(set({ entity: [FLU, { entity: VISITS }] })).toThrow("Invalid configuration");
        expect(set({ map_width: 300 })).toThrow(/map_width/);
        expect(set({ layout: "line" })).toThrow(/layout/);
        expect(set({ color_by: "cases" })).toThrow(/color_by/);
        expect(set({ map_rows: 3 })).toThrow(/map_rows/);
    });

    it("decides the card's rows alone", async () => {
        expect((await card()).getGridOptions()).toEqual({
            columns: 12,
            min_columns: 9,
            max_columns: 12,
            rows: 9,
            min_rows: 9,
            max_rows: 9,
        });
    });
});

describe("the full layout", () => {
    it("says the disease, the area and the week with its dates", async () => {
        const element = await card();
        expect(textOf(find(element, ".look-title"))).toBe("Influenssa");
        expect(textOf(find(element, ".heading > .look-sub"))).toBe("Koko maa · Viikko 37, 7.–13.9.");
    });

    it("has a county's name in short, and whole in a tooltip", async () => {
        const under = find(await card({ default_area: "lapin_hyvinvointialue" }), ".heading > .look-sub");
        expect(textOf(under)).toBe("Lapin HA · Viikko 37, 7.–13.9.");
        expect(under?.title).toBe("Lapin hyvinvointialue · Viikko 37, 7.–13.9.");
    });

    it("has the area and the week in the place of a title of only spaces", async () => {
        const element = await card({ title: " " });
        expect(textOf(find(element, ".look-header"))).toBe("Koko maa · Viikko 37, 7.–13.9.");
        expect(find(element, ".heading > .look-sub")).toBeUndefined();
    });

    it("has the incidence, the cases and the same week a year ago", async () => {
        expect(tiles(await card())).toEqual(["Ilmaantuvuus 3 / 100 000", "Tapaukset 170 −15 %", "Vuosi sitten 22,5 / 100 000"]);
    });

    it("has the share and the visits of the flu-like illness visits", async () => {
        const [share, visits] = tiles(await card({ entity: VISITS }));
        expect(share).toBe("Osuus 0,012 % käynneistä");
        expect(visits).toBe("Käynnit 220 +20 %");
    });

    it("keeps the year ago's place with a dash while there is none", async () => {
        const element = await card({}, hass({ callWS: undefined }));
        expect(tiles(element)[2]).toBe("Vuosi sitten – / 100 000");
        expect(find(element, ".plot")).toBeDefined();
    });

    it("colours each county by its step", async () => {
        const element = await card();
        expect(county(element, "lapin_hyvinvointialue")?.classList).toContain("high2");
        expect(county(element, "kainuun_hyvinvointialue")?.classList).toContain("none");
        expect(county(element, "ahvenanmaa")?.classList).toContain("unknown");
        const changed = await card({ color_by: "change" });
        expect(county(changed, "kainuun_hyvinvointialue")?.classList).toContain("low2");
    });

    it("has the limits of the colours as the figures they are", async () => {
        const key = (await card()).shadowRoot?.querySelectorAll(".key > div");
        expect([...(key ?? [])].map(textOf)).toEqual(["> 6", "3,8–6", "2,4–3,8", "1,5–2,4", "< 1,5", "ei tapauksia / 100 000"]);
        const visits = all(await card({ entity: VISITS }), ".key > div").map(textOf);
        expect(visits.at(0)).toBe("> 0,024 %");
        expect(visits.at(-1)).toBe("ei käyntejä");
    });

    it("shows a county's figures once it is pressed, and the whole country's on a second press", async () => {
        const element = await card();
        const lapland = county(element, "lapin_hyvinvointialue");
        const press = async (target: Element | undefined, event: Event) => {
            target?.dispatchEvent(event);
            await settle(element);
            return tiles(element)[1];
        };
        // Nothing to compare the week with, as there were no cases before it.
        expect(await press(lapland, new Event("click"))).toBe("Tapaukset 12 –");
        expect(find(element, ".outline.chosen")).toBeDefined();
        expect(await press(lapland, new KeyboardEvent("keydown", { key: "Enter" }))).toBe("Tapaukset 170 −15 %");
    });

    it("tells a county's figures in a tooltip for a mouse, not for a touch", async () => {
        const element = await card();
        const point = async (pointerType: string) => {
            county(element, "helsingin_kaupunki")?.dispatchEvent(new PointerEvent("pointermove", { pointerType }));
            await element.updateComplete;
            return textOf(find(element, ".map-room .look-tip"));
        };
        expect(await point("touch")).toBeUndefined();
        expect(await point("mouse")).toBe("Helsingin kaupunkiIlmaantuvuus 6,1 / 100 000Tapaukset 41, viikkoa aiemmin 30");
    });

    it("moves the tooltip within a county without drawing the card again", async () => {
        const element = await card();
        const move = async (clientX: number) => {
            county(element, "helsingin_kaupunki")?.dispatchEvent(new PointerEvent("pointermove", { pointerType: "mouse", clientX }));
            await element.updateComplete;
        };
        await move(10);
        const drawn = vi.spyOn(element as unknown as { render: () => unknown }, "render");
        await move(30);
        expect(drawn).not.toHaveBeenCalled();
        expect(find(element, ".map-room .look-tip")?.getAttribute("style")).toContain("left: 30.0px");
    });

    it("draws the whole country's line beside a county's only", async () => {
        expect(all(await card(), ".plot .line")).toHaveLength(1);
        const element = await card({ default_area: "lapin_hyvinvointialue" });
        expect(all(element, ".plot .line")).toHaveLength(2);
        expect(textOf(find(element, ".look-legend"))).toBe("Lapin HA Koko maa");
    });

    it("moves along the trend with the arrow keys", async () => {
        const element = await card({ default_area: "lapin_hyvinvointialue" });
        find(element, ".plot")?.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowLeft" }));
        await element.updateComplete;
        expect(textOf(find(element, ".trend .look-tip"))).toBe("Viikko 36, 31.8.–6.9.Lapin HA 5 Koko maa 5");
    });

    it("asks for each trend once, and again a minute after a failure", async () => {
        const callWS = vi.fn().mockRejectedValueOnce(new Error("no connection")).mockResolvedValue({});
        const state = hass({ callWS: callWS as unknown as HomeAssistant["callWS"] });
        const element = await card({}, state);
        element.requestUpdate();
        await settle(element);
        expect(callWS).toHaveBeenCalledTimes(1);
        vi.advanceTimersByTime(60_000);
        await settle(element);
        element.requestUpdate();
        await settle(element);
        expect(callWS).toHaveBeenCalledTimes(2);
    });

    it("asks again for everything that failed within the minute, not only for the last", async () => {
        const callWS = vi.fn().mockRejectedValue(new Error("no connection"));
        const element = await card({ entity: [FLU, VISITS] }, hass({ callWS: callWS as unknown as HomeAssistant["callWS"] }));
        vi.advanceTimersByTime(30_000);
        all(element, ".look-pill")[1].click();
        await settle(element);
        expect(callWS).toHaveBeenCalledTimes(2);

        callWS.mockResolvedValue({});
        vi.advanceTimersByTime(60_000);
        await settle(element);
        all(element, ".look-pill")[0].click();
        await settle(element);
        expect(callWS.mock.calls.map(([message]) => (message as { statistic_ids: string[] }).statistic_ids[0])).toEqual([
            `${FLU}_finland_incidence`,
            `${VISITS}_finland`,
            `${VISITS}_finland`,
            `${FLU}_finland_incidence`,
        ]);
    });

    it("leaves no timer behind when it is removed, also with a fetch still on its way", async () => {
        const failing = () => hass({ callWS: vi.fn().mockRejectedValue(new Error("no connection")) as unknown as HomeAssistant["callWS"] });
        const waiting = await card({}, failing());
        expect(vi.getTimerCount()).toBe(1);
        waiting.remove();
        expect(vi.getTimerCount()).toBe(0);

        let fail: (reason: Error) => void = () => undefined;
        const callWS = vi.fn(() => new Promise((_, reject) => (fail = reject)));
        const fetching = await card({}, hass({ callWS: callWS as unknown as HomeAssistant["callWS"] }));
        fetching.remove();
        fail(new Error("no connection"));
        await settle(fetching);
        expect(vi.getTimerCount()).toBe(0);
    });

    it("keeps the county chosen when the disease is switched", async () => {
        const state = hass();
        state.states["sensor.noro"] = entity("sensor.noro", "Norovirus", [AREAS[0], { ...AREAS[1], amount_last_week: 4 }]);
        const element = await card({ entity: [FLU, "sensor.noro"] }, state);
        county(element, "lapin_hyvinvointialue")?.dispatchEvent(new Event("click"));
        await settle(element);
        all(element, ".look-pill")[1].click();
        await settle(element);
        expect(textOf(find(element, ".heading > .look-sub"))).toContain("Lapin HA");
        expect(tiles(element)[1]).toContain("Tapaukset 4");
    });

    it("has a dash for visits THL has no count of", async () => {
        const state = hass();
        const county = { ...VISIT_AREAS[0], area_id: "kainuun_hyvinvointialue", share_last_week: null, visits_last_week: null };
        state.states[VISITS] = entity(VISITS, "Influenssankaltaiset käynnit", [...VISIT_AREAS, county]);
        expect(tiles(await card({ entity: VISITS, default_area: "kainuun_hyvinvointialue" }, state))[1]).toMatch(/^Käynnit –/);
    });

    it("writes on the map the numbers that fit, and no zeros", async () => {
        const state = hass();
        const written = async (cases: number) => {
            const areas = AREAS.map((one) => (one.area_id === "lapin_hyvinvointialue" ? { ...one, amount_last_week: cases } : one));
            state.states[FLU] = entity(FLU, "Influenssa", areas);
            const element = await card({ show_inset: false }, { ...state });
            // Nothing has a size here, so the map's is set as a card 9 rows high has it.
            (element as unknown as { mapScale: number }).mapScale = 296 / 2898;
            await settle(element);
            return all(element, ".map-room .amount").map(textOf);
        };
        // Kainuu has no cases, and Helsinki is too small for its 41.
        expect(await written(12)).toEqual(["12"]);
        expect(await written(123_456_789)).toEqual([]);
    });

    it("keeps its buttons while the sensor shown is unavailable", async () => {
        const state = hass();
        state.states["sensor.gone"] = { entity_id: "sensor.gone", state: "unavailable", attributes: { friendly_name: "THL Norovirus" } };
        const element = await card({ entity: ["sensor.gone", FLU] }, state);
        expect(textOf(find(element, ".look-message-words"))).toBe("Tautien lukumäärät eivät ole juuri nyt saatavilla");
        expect(textOf(find(element, ".look-title"))).toBe("Norovirus");
        all(element, ".look-pill")[1].click();
        await settle(element);
        expect(textOf(find(element, ".look-title"))).toBe("Influenssa");
    });

    it("opens the area's own sensor from a tile, by a click and by the keyboard", async () => {
        const element = await card({ default_area: "lapin_hyvinvointialue" });
        const opened: unknown[] = [];
        element.addEventListener("hass-more-info", (event) => opened.push((event as CustomEvent<{ entityId: string }>).detail.entityId));
        all(element, ".tile").forEach((tile) => tile.click());
        all(element, ".tile")[1].dispatchEvent(new KeyboardEvent("keydown", { key: "Enter" }));
        const id = `${FLU}_lapin_hyvinvointialue`;
        expect(opened).toEqual([`${id}_incidence`, id, `${id}_incidence`, id]);
    });
});

describe("the icon", () => {
    const disc = async (config: Partial<ThlCardConfig>) => find(await card({ icon: "mdi:virus", ...config }), ".look-disc")?.classList;
    const lapland = { default_area: "lapin_hyvinvointialue" };

    it("takes the chosen county's colour on the map", async () => {
        expect([...((await disc(lapland)) ?? [])]).toEqual(["look-disc", "filled", "high2"]);
    });

    it("follows the county once another is chosen", async () => {
        const element = await card({ icon: "mdi:virus", ...lapland });
        county(element, "kainuun_hyvinvointialue")?.dispatchEvent(new Event("click"));
        await settle(element);
        expect(find(element, ".look-disc")?.classList).toContain("none");
    });

    it("is plain for the whole country by level, which has nothing to be compared with, and coloured by its change", async () => {
        expect([...((await disc({})) ?? [])]).toEqual(["look-disc"]);
        expect([...((await disc({ color_by: "change" })) ?? [])]).toEqual(["look-disc", "filled", "low"]);
    });

    it("is plain with its colour switched off, and in the list, whose diseases each have their own", async () => {
        expect([...((await disc({ ...lapland, icon_color: false })) ?? [])]).toEqual(["look-disc"]);
        expect([...((await disc({ ...lapland, layout: "list" })) ?? [])]).toEqual(["look-disc"]);
    });
});

describe("a problem", () => {
    const COUNTY = "sensor.flu_county";
    const broken = () => {
        const state = hass();
        state.states["sensor.away"] = { entity_id: "sensor.away", state: "unavailable", attributes: { friendly_name: "THL Norovirus" } };
        state.states["sensor.started"] = { entity_id: "sensor.started", state: "unknown", attributes: { values: [] } };
        state.states[COUNTY] = { entity_id: COUNTY, state: "3", attributes: { friendly_name: "THL Influenssa Lapin hyvinvointialue" } };
        return state;
    };
    const said = async (config: Partial<ThlCardConfig>) => {
        const element = await card(config, broken());
        return {
            text: textOf(find(element, ".look-message-words")),
            icon: find(element, ".look-message > ha-icon")?.getAttribute("icon"),
            ids: all(element, ".look-message .look-ids div").map(textOf),
            header: find(element, ".look-header"),
            rows: all(element, ".row").length,
            pills: all(element, ".look-pill").length,
        };
    };

    it("is told by its kind, in both layouts, with the IDs behind the button alone", async () => {
        for (const layout of ["full", "list"] as const) {
            const none = { header: undefined, rows: 0, pills: 0 };
            expect(await said({ layout, entity: "" })).toEqual({
                ...none,
                text: "Valitse tauti kortin asetuksista",
                icon: "mdi:cog-outline",
                ids: [],
            });
            expect(await said({ layout, entity: "sensor.gone" })).toEqual({
                ...none,
                text: "Anturia ei löydy",
                icon: "mdi:help-circle-outline",
                ids: ["sensor.gone"],
            });
            expect((await said({ layout, entity: ["sensor.gone", "sensor.lost"] })).text).toBe("Antureita ei löydy");
            expect(await said({ layout, entity: COUNTY })).toEqual({
                ...none,
                text: "Valittu anturi ei ole THL:n koko maan anturi",
                icon: "mdi:help-circle-outline",
                ids: [COUNTY],
            });
            expect(await said({ layout, entity: ["sensor.away", "sensor.started"] })).toEqual({
                ...none,
                text: "Tautien lukumäärät eivät ole juuri nyt saatavilla",
                icon: "mdi:cloud-off-outline",
                ids: [],
            });
        }
    });

    it("leaves in the header only the icon and the title of the settings, the icon without a colour", async () => {
        const { header } = await said({ entity: "sensor.gone", icon: "mdi:virus", title: "Taudit", default_area: "lapin_hyvinvointialue" });
        expect(textOf(header)).toBe("Taudit");
        expect(header?.querySelector(".look-disc")?.classList).not.toContain("filled");
        expect(textOf((await said({ entity: "sensor.gone", icon: "mdi:virus", title: " " })).header)).toBe("");
    });

    it("is beside its icon only under a header in a list of one disease, which has no height for more", async () => {
        const beside = async (config: Partial<ThlCardConfig>) =>
            find(await card({ entity: "sensor.gone", ...config }, broken()), ".look-message")?.classList.contains("look-beside");
        expect(await beside({ layout: "list", title: "Taudit" })).toBe(true);
        expect(await beside({ layout: "list", title: "Taudit", entity: "" })).toBe(true);
        expect(await beside({ layout: "list" })).toBe(false);
        expect(await beside({ layout: "list", title: "Taudit", entity: ["sensor.gone", "sensor.lost"] })).toBe(false);
        expect(await beside({ title: "Taudit" })).toBe(false);
    });

    it("of one sensor among several leaves the others to choose, with the buttons where they were", async () => {
        const element = await card({ entity: ["sensor.gone", FLU] }, broken());
        expect(all(element, ".look-pill").map(textOf)).toEqual(["Anturia ei löydy", "Influenssa"]);
        expect(textOf(find(element, ".look-message-words"))).toBe("Anturia ei löydy");
        expect(find(element, ".heading > .look-sub")).toBeDefined();
        all(element, ".look-pill")[1].click();
        await settle(element);
        expect(find(element, ".look-message")).toBeUndefined();
        expect(all(element, ".tile")).toHaveLength(3);
    });

    it("of some diseases in the list is on their rows, which don't open", async () => {
        const element = await card({ layout: "list", entity: [FLU, "sensor.gone", "sensor.away", COUNTY] }, broken());
        const rows = all(element, ".row");
        expect(rows.map((row) => [row.localName, ...[...row.querySelectorAll(".texts > span")].map(textOf)])).toEqual([
            ["button", "Influenssa", "Tapaukset 170 · −15 %"],
            ["div", "Anturia ei löydy"],
            ["div", "Norovirus", "Tautien lukumäärät eivät ole juuri nyt saatavilla"],
            ["div", "Influenssa Lapin hyvinvointialue", "Valittu anturi ei ole THL:n koko maan anturi"],
        ]);
        expect(rows.map((row) => textOf(row.querySelector(".look-ids") ?? undefined))).toEqual([
            undefined,
            "sensor.gone",
            undefined,
            COUNTY,
        ]);
    });
});

describe("the list", () => {
    const config: Partial<ThlCardConfig> = { layout: "list", entity: [FLU, VISITS, "sensor.missing"] };

    it("has a row for each disease, with its week where that isn't the newest", async () => {
        const element = await card(config);
        expect(textOf(find(element, ".heading"))).toBe("Koko maa Viikko 37, 7.–13.9.");
        expect(all(element, ".row").map(textOf)).toEqual([
            "Influenssa Tapaukset 170 · −15 % 3 / 100 000",
            "Influenssankaltaiset käynnit Käynnit 220 · +20 % · Viikko 36 0,012 % käynneistä",
            "Anturia ei löydy sensor.missing",
        ]);
    });

    it("has the step of a county, but not of the whole country against itself", async () => {
        expect(all(await card(config), ".step")).toHaveLength(0);
        const element = await card({ ...config, entity: [FLU], default_area: "lapin_hyvinvointialue" });
        expect(find(element, ".step")?.classList).toContain("high2");
    });

    it("fetches every row's trend at once", async () => {
        const state = hass();
        const element = await card(config, state);
        expect(state.callWS).toHaveBeenCalledOnce();
        expect(all(element, ".spark .line")).toHaveLength(2);
    });

    it("opens the whole card of a row, without the list's own title, and keeps it up to date", async () => {
        const element = await card({ ...config, title: "Taudit" });
        const dialog = find(element, "dialog") as HTMLDialogElement;
        dialog.showModal = () => dialog.setAttribute("open", "");
        all(element, ".row")[0].click();
        const inner = dialog.querySelector("thl-card") as ThlCard;
        await settle(inner);
        expect(textOf(find(inner, ".look-title"))).toBe("Influenssa");
        expect(find(inner, ".close")).toBeDefined();

        const next = hass();
        next.states[FLU] = entity(FLU, "Influenssa", [area("finland", "Kaikki hyvinvointialueet", 99, 170, 1.8)], 38);
        element.hass = next;
        await settle(element);
        await settle(inner);
        expect(tiles(inner)[1]).toBe("Tapaukset 99 −42 %");
    });

    const opened = async (state = hass()) => {
        const element = await card(config, state);
        const dialog = find(element, "dialog") as HTMLDialogElement;
        dialog.showModal = () => dialog.setAttribute("open", "");
        all(element, ".row")[0].click();
        const inner = dialog.querySelector("thl-card") as ThlCard;
        await settle(inner);
        return { element, dialog, inner };
    };

    it("is dimmed itself under the dialog, which is inside the card", async () => {
        const { dialog } = await opened();
        expect(dialog.closest("ha-card")?.classList).toContain("look-dims");
        expect(find(await card(), "ha-card")?.classList).not.toContain("look-dims");
    });

    it("closes the dialog as it leaves the page", async () => {
        const { element, dialog } = await opened();
        element.remove();
        expect(dialog.open).toBe(false);
    });

    it("leaves the dialog its button when the sensor goes missing under it", async () => {
        const state = hass();
        const { element, dialog, inner } = await opened(state);
        element.hass = { ...state, states: {} };
        await settle(element);
        await settle(inner);
        expect(find(element, "dialog")).toBe(dialog);
        expect(textOf(find(inner, ".look-message-words"))).toBe("Anturia ei löydy");
        find(inner, ".close")?.click();
        expect(dialog.open).toBe(false);
    });
});
