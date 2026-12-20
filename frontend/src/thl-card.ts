/**
 * A dashboard card for the thl integration: the weekly numbers of one disease, or of the flu-like illness visits, drawn
 * on a map of Finland. Each wellbeing services county is coloured by how it compares with the whole country, or by how
 * its cases changed from the week before. Choosing a county shows its own figures and trend. The list layout has every
 * disease of one area on a row of its own, which opens the whole card over the list.
 */
import { LitElement, html, nothing, svg } from "lit";
import type { PropertyValues, TemplateResult } from "lit";
import { property, state } from "lit/decorators.js";
import { ifDefined } from "lit/directives/if-defined.js";

import {
    CHANGE_BOUNDS,
    LEVEL_BOUNDS,
    caseCount,
    changeOf,
    findArea,
    isVisits,
    level,
    levelEntity,
    limitDigits,
    shortName,
    stepOf,
} from "./areas";
import type { Step } from "./areas";
import { cardEntities } from "./editor";
import { CARD_VERSION, WHOLE_COUNTRY } from "./const";
import { formatDays, formatMonth, formatNumber, languageOf, percentSign } from "./format";
import type { HassEntity, HomeAssistant } from "./hass";
import { browserLanguage, translate } from "./localize/localize";
import { idsInfo, placeDialog, problem } from "./look";
import { COUNTIES, MAP_GROUP_TRANSFORM, MAP_VIEW_BOX } from "./map/counties";
import type { CountyShape } from "./map/counties";
import { CAPITAL_REGION, INSET_COUNTIES, INSET_VIEW_BOX, spotFor } from "./map/labels";
import { SideScroll } from "./side-scroll";
import { entitiesOf, heightOf, removedOption, rowsOf, validEntity, validMapRows } from "./size";
import { styles } from "./styles";
import { TREND_WEEKS, daysAfter, fetchTrends, isoWeek, niceTop, startOfWeek, weeksBefore, withCurrent, yearAgoOf } from "./trend";
import type { TrendPoint } from "./trend";
import { COLOR_BY, LAYOUTS } from "./types";
import type { Area, ColorBy, ThlCardConfig } from "./types";

const [, , VIEW_WIDTH, VIEW_HEIGHT] = MAP_VIEW_BOX.split(" ").map(Number);
/** The capital region's frame on the map, around what the inset shows. */
const [FRAME_X, FRAME_Y, FRAME_WIDTH, FRAME_HEIGHT] = INSET_VIEW_BOX.split(" ").map(Number);

/** Figures that couldn't be fetched, such as while the websocket reconnects, are tried again after this long. */
const RETRY = 60 * 1000;

/** Half the height of a digit at the map's 11 px, and a digit's width with its share of the room at the sides. */
const HALF_DIGIT = 4;
const DIGIT_WIDTH = 6.6;

/** The legend's steps over the one for no cases. */
const STEPS: Step[] = ["high2", "high", "mid", "low", "low2"];

/** One configured sensor as the card reads it, for the area chosen. */
interface Reading {
    id: string;
    name: string;
    areas: Area[];
    whole?: Area;
    /** The area chosen, or the whole country. */
    area?: Area;
    visits: boolean;
    /** The week the figures are from, and its Monday. */
    week?: number;
    start?: number;
}

/** Why a sensor has nothing to show: it doesn't exist, it isn't one that carries every area, or it has no figures now. */
type Trouble = "missing" | "wrong" | "unavailable";

/** A county the pointer or the keyboard is on, and where in the map's room its tooltip points. */
interface Pointed {
    id: string;
    x: number;
    y: number;
    keyboard: boolean;
}

interface CardRegistration {
    type: string;
    name: string;
    description: string;
    documentationURL?: string;
    preview?: boolean;
}

export class ThlCard extends LitElement {
    static styles = styles;

    @property({ attribute: false }) public hass?: HomeAssistant;
    @property({ attribute: false }) public layout?: string;
    @state() private config?: ThlCardConfig;
    @state() private selected?: string;
    /** Which of the configured sensors is shown, when there are several. */
    @state() private shown = 0;
    /** The trends fetched, by what each was fetched for. */
    @state() private trends = new Map<string, TrendPoint[]>();
    /** The week of the trend the pointer is over. */
    @state() private hovered?: number;
    @state() private pointed?: Pointed;
    /** Pixels to a unit of the map, which say which counties have room for their number. */
    @state() private mapScale = 0;

    private readonly asked = new Set<string>();
    /** What couldn't be fetched, all of it asked for again when the one timer runs out. */
    private readonly failed = new Set<string>();
    private retry?: number;
    private inner?: ThlCard;
    private readonly resizes = typeof ResizeObserver === "undefined" ? undefined : new ResizeObserver(() => this.measure());
    private observed?: Element;

    constructor() {
        super();
        new SideScroll(this, () => this.renderRoot?.querySelectorAll<HTMLElement>(".look-side-scroll") ?? []);
    }

    public static getConfigElement(): HTMLElement {
        return document.createElement("thl-card-editor");
    }

    /** Offers the first disease of the thl integration when the card is added from the picker. */
    public static getStubConfig(hass?: HomeAssistant): Record<string, unknown> {
        return { entity: (hass ? cardEntities(hass)[0] : undefined) ?? "" };
    }

    public setConfig(config: ThlCardConfig): void {
        const fail = (key: string, replacements?: Record<string, string>) => {
            throw new Error(translate(browserLanguage(), key, replacements));
        };
        if (!validEntity(config?.entity)) {
            fail("invalid_configuration");
        }
        const removed = removedOption(config);
        if (removed) {
            fail("removed_option", { option: removed });
        }
        if (!LAYOUTS.includes(config.layout ?? "full")) {
            fail("invalid_layout");
        }
        if (!COLOR_BY.includes(config.color_by ?? "level")) {
            fail("invalid_color_by");
        }
        if (!validMapRows(config.map_rows)) {
            fail("invalid_map_rows");
        }
        // A changed list of sensors starts again from its first.
        if (String(entitiesOf(config)) !== String(entitiesOf(this.config ?? {}))) {
            this.shown = 0;
        }
        // The default county is chosen whenever the card loads or its configuration changes.
        if (this.config === undefined || this.config.default_area !== config.default_area) {
            this.selected = config.default_area || undefined;
        }
        this.config = { ...config };
    }

    // ---- The height ----

    public getCardSize(): number {
        return Math.ceil(heightOf(rowsOf(this.config ?? {})) / 50);
    }

    /** The height follows from the configuration alone, so a sections view's layout tab can change only the width. */
    public getGridOptions(): Record<string, unknown> {
        const rows = rowsOf(this.config ?? {});
        return { columns: 12, min_columns: 9, max_columns: 12, rows, min_rows: rows, max_rows: rows };
    }

    private measure(): void {
        this.mapScale = (this.renderRoot.querySelector(".map")?.clientHeight ?? 0) / VIEW_HEIGHT;
    }

    // ---- The card's life ----

    public connectedCallback(): void {
        super.connectedCallback();
        // Back on the page, such as after a change of view: the size is watched again, and a fetch left waiting is tried.
        if (this.hass) {
            this.requestUpdate();
        }
    }

    public disconnectedCallback(): void {
        super.disconnectedCallback();
        this.resizes?.disconnect();
        this.observed = undefined;
        this.stopFollowing();
        // Off the page a dialog keeps its open attribute, and would come back open but no longer placed over the card.
        this.renderRoot.querySelector<HTMLDialogElement>("dialog[open]")?.close();
        if (this.retry !== undefined) {
            window.clearTimeout(this.retry);
            this.retry = undefined;
            this.failed.clear();
            this.asked.clear();
        }
    }

    protected shouldUpdate(changed: PropertyValues): boolean {
        if ([...changed.keys()].some((key) => key !== "hass") || !this.config) {
            return true;
        }
        const previous = changed.get("hass") as HomeAssistant | undefined;
        // Redraw whenever a sensor itself changed, not only when the week did, and when the language, the number format or
        // the theme's ground did.
        return (
            !previous ||
            entitiesOf(this.config).some((id) => previous.states[id] !== this.hass?.states[id]) ||
            previous.locale !== this.hass?.locale ||
            previous.language !== this.hass?.language ||
            previous.themes?.darkMode !== this.hass?.themes?.darkMode
        );
    }

    protected updated(): void {
        if (this.inner) {
            this.inner.hass = this.hass;
        }
        void this.refreshTrends();
        const room = this.renderRoot.querySelector(".map-room") ?? undefined;
        if (room !== this.observed) {
            this.resizes?.disconnect();
            if (room) {
                this.resizes?.observe(room);
            }
            this.observed = room;
        }
    }

    // ---- What the sensors say ----

    private troubleOf(id: string): Trouble | undefined {
        const entity = this.hass?.states[id];
        if (!entity) {
            return "missing";
        }
        if (entity.state === "unavailable" || entity.state === "unknown") {
            return "unavailable";
        }
        return Array.isArray(entity.attributes.values) ? undefined : "wrong";
    }

    /** A sensor's figures, or nothing when it has none to show. */
    private read(id: string): Reading | undefined {
        const entity = this.hass?.states[id];
        if (!entity || this.troubleOf(id)) {
            return undefined;
        }
        const areas = entity.attributes.values as Area[];
        const whole = findArea(areas, WHOLE_COUNTRY);
        const week = Number(entity.attributes.last_week ?? NaN);
        return {
            id,
            name: this.name(entity),
            areas,
            whole,
            area: (this.selected && findArea(areas, this.selected)) || whole,
            visits: isVisits(areas),
            week: Number.isFinite(week) ? week : undefined,
            start: Number.isFinite(week) ? startOfWeek(week) : undefined,
        };
    }

    private troubleText(trouble: Trouble, several = false): string {
        return this.text(several && trouble !== "unavailable" ? `${trouble}_several` : trouble);
    }

    private problem(trouble: Trouble, ids: string[], beside = false): TemplateResult {
        const text = this.troubleText(trouble, ids.length > 1);
        return trouble === "unavailable" ? problem("unavailable", text, { beside }) : problem("missing", text, { ids, beside });
    }

    /** Why the card has nothing to show: no sensors, or the same fault in each of them. */
    private nothingToDraw(): TemplateResult | undefined {
        const ids = entitiesOf(this.config ?? {});
        // A list of one disease is too low for the icon over the text under a header.
        const beside = this.config?.layout === "list" && ids.length < 2 && this.ownHeader() !== nothing;
        if (ids.length === 0) {
            return problem("setup", this.text("no_entity"), { beside });
        }
        const [trouble, ...others] = ids.map((id) => this.troubleOf(id));
        return trouble && others.every((other) => other === trouble) ? this.problem(trouble, ids, beside) : undefined;
    }

    /**
     * The disease, or for a sensor without it, such as one that is unavailable, the sensor's name as Home Assistant
     * composes it, less the "THL " the integration starts its devices' names with.
     */
    private name(entity: HassEntity): string {
        const disease = entity.attributes.disease_name as string | undefined;
        const name = this.hass?.formatEntityName?.(entity, [{ type: "device" }, { type: "entity" }]) || entity.attributes.friendly_name;
        return disease ?? String(name ?? "").replace(/^THL\s+/, "");
    }

    /** The name of a sensor, or nothing for one that doesn't exist. */
    private nameOf(id: string): string {
        const entity = this.hass?.states[id];
        return entity ? this.name(entity) : "";
    }

    private areaName(area: Area | undefined): string {
        return area === undefined || area.area_id === WHOLE_COUNTRY ? this.text("whole_country") : area.name;
    }

    /** The area's name as it fits on the card, whose whole name is in a tooltip. */
    private shortName(area: Area | undefined): string {
        return shortName(this.areaName(area));
    }

    private weekText(start: number | undefined, week: number | undefined): string {
        if (week === undefined) {
            return "";
        }
        return start === undefined
            ? this.text("week", { week: String(week) })
            : this.text("week_days", { week: String(week), days: formatDays(this.hass, start, daysAfter(start, 6)) });
    }

    private get colorBy(): ColorBy {
        return this.config?.color_by ?? "level";
    }

    private step(area: Area | undefined, whole: Area | undefined): Step {
        return stepOf(area, this.colorBy, whole);
    }

    /** The step of the area chosen. Against itself the whole country is always in the middle, which says nothing. */
    private ownStep({ area, whole }: Reading): Step | undefined {
        return this.colorBy === "level" && area === whole ? undefined : this.step(area, whole);
    }

    // ---- Drawing ----

    protected render(): TemplateResult | typeof nothing {
        if (!this.hass || !this.config) {
            return nothing;
        }
        const list = this.config.layout === "list";
        const classes = `${this.hass.themes?.darkMode ? "dark" : ""} ${this.colorBy} ${list ? "look-dims" : ""}`;
        const trouble = this.nothingToDraw();
        return html`
            <ha-card class=${classes} style="height: ${heightOf(rowsOf(this.config))}px">
                <div class="card">${trouble ? html`${this.ownHeader()} ${trouble}` : list ? this.list() : this.full()}</div>
                ${list ? html`<dialog class="look-dialog" @close=${this.wholeClosed} @click=${this.wholeClicked}></dialog>` : nothing}
            </ha-card>
        `;
    }

    /** The header over a problem, with only the icon and the title that the configuration itself has, and a dialog's button. */
    private ownHeader(): TemplateResult | typeof nothing {
        const { title: own, icon } = this.config ?? {};
        const title = own?.trim();
        return icon || title || this.inDialog()
            ? html`<div class="look-header">
                  ${this.disc(undefined)}
                  <span class="look-title" title=${title || nothing}>${title}</span>
                  ${this.closeButton()}
              </div>`
            : nothing;
    }

    /** Whether this is the whole card in a list's dialog, which then has the dialog's close button in its header. */
    private inDialog(): boolean {
        return this.hasAttribute("in-dialog");
    }

    private closeButton(): TemplateResult | typeof nothing {
        return this.inDialog()
            ? html`<button
                  class="close"
                  title=${this.text("close")}
                  aria-label=${this.text("close")}
                  @click=${() => this.closest("dialog")?.close()}
              >
                  <ha-icon icon="mdi:close"></ha-icon>
              </button>`
            : nothing;
    }

    /** The icon, in the colour the chosen area has on the map. */
    private disc(reading: Reading | undefined): TemplateResult | typeof nothing {
        const { icon, icon_color } = this.config ?? {};
        if (!icon) {
            return nothing;
        }
        const step = reading && icon_color !== false ? this.ownStep(reading) : undefined;
        return html`<div class="look-disc ${step ? `filled ${step}` : ""}"><ha-icon .icon=${icon}></ha-icon></div>`;
    }

    /**
     * The header row, with the area and the week under it. A title of only spaces is none, and then they take its place.
     * Without a title of its own or by default, the area is the title, and isn't said again.
     * A missing sensor has none of them, and the line under the title keeps its height, so the buttons stay where they are.
     */
    private header(byDefault: string | undefined, area: Area | undefined, week: string, disc: unknown): TemplateResult {
        const own = this.config?.title;
        const name = area ? this.shortName(area) : "";
        const title = own ? own.trim() : (byDefault ?? name);
        const whole = [area ? this.areaName(area) : "", week].filter(Boolean).join(" · ");
        const under = !own && byDefault === undefined ? week : html`<b>${name}</b>${week ? ` · ${week}` : ""}`;
        return html`<div class="heading">
            <div class="look-header">
                ${disc}
                ${
                    title
                        ? html`<span class="look-title" title=${title === name ? this.areaName(area) : title}>${title}</span>`
                        : html`<span class="look-title look-sub" title=${whole}>${under}</span>`
                }
                ${this.closeButton()}
            </div>
            ${title || !own ? html`<div class="look-sub" title=${whole}>${under}</div>` : nothing}
        </div>`;
    }

    private full(): TemplateResult {
        const entities = entitiesOf(this.config ?? {});
        const id = entities[Math.min(this.shown, entities.length - 1)];
        const reading = this.read(id);
        const trouble = this.troubleOf(id);
        return html`
            ${this.header(
                reading?.name ?? this.nameOf(id),
                reading?.area,
                this.weekText(reading?.start, reading?.week),
                this.disc(reading),
            )}
            ${entities.length > 1 ? this.pills(entities) : nothing}
            ${
                reading
                    ? html`${this.tiles(reading)} ${this.mapRoom(reading)}
                      ${this.config?.show_trend === false ? nothing : this.trend(reading)}`
                    : trouble && this.problem(trouble, [id])
            }
        `;
    }

    /** A button for each sensor when there are several, to switch between them. The chosen county stays chosen. */
    private pills(entities: string[]): TemplateResult {
        return html`<div class="look-pills look-side-scroll">
            ${entities.map((id, index) => {
                const on = index === this.shown;
                return html`<button
                    class="look-pill ${on ? "on" : ""}"
                    aria-pressed=${on ? "true" : "false"}
                    @click=${() => {
                        this.shown = index;
                        this.hovered = undefined;
                    }}
                >
                    ${this.nameOf(id) || this.text("missing")}
                </button>`;
            })}
        </div>`;
    }

    // ---- The figures ----

    private tiles(reading: Reading): TemplateResult {
        const { area, visits } = reading;
        const unit = visits ? this.text("of_visits") : this.perPeople();
        const own = levelEntity(area);
        const cases = caseCount(area);
        const yearAgo = yearAgoOf(this.trendOf(reading, area), reading.start);
        return html`<div class="tiles">
            ${this.tile(this.text(visits ? "share" : "incidence"), this.levelText(level(area), visits), unit, own)}
            ${this.tile(
                this.text(visits ? "visits" : "cases"),
                cases === undefined ? "–" : this.number(cases, 0),
                this.changeText(area),
                area?.entity_id ?? undefined,
            )}
            ${this.tile(this.text("year_ago"), this.levelText(yearAgo, visits), unit, own)}
        </div>`;
    }

    /** A figure with its name over it and what it is of under it. A tap opens its sensor. */
    private tile(name: string, value: string | TemplateResult, more: string, entity: string | undefined): TemplateResult {
        const inside = html`<span class="tile-name" title=${name}>${name}</span>
            <span class="tile-value">${value}</span>
            <span class="tile-more" title=${more}>${more}</span>`;
        if (!entity) {
            return html`<div class="tile">${inside}</div>`;
        }
        const open = () =>
            this.dispatchEvent(new CustomEvent("hass-more-info", { detail: { entityId: entity }, bubbles: true, composed: true }));
        return html`<div
            class="tile"
            role="button"
            tabindex="0"
            @click=${open}
            @keydown=${(event: KeyboardEvent) => {
                if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    open();
                }
            }}
        >
            ${inside}
        </div>`;
    }

    /** An incidence, or a share with its percent sign. */
    private levelText(value: number | undefined, visits: boolean): string | TemplateResult {
        if (value === undefined) {
            return "–";
        }
        return visits ? html`${this.number(value, 3)}<small>${percentSign(this.hass)}</small>` : this.number(value, 1);
    }

    private changeText(area: Area | undefined): string {
        const change = changeOf(area);
        return change === undefined ? "–" : `${formatNumber(this.hass, change, 0, true)}${percentSign(this.hass)}`;
    }

    private perPeople(): string {
        return `/ ${this.number(100000, 0)}`;
    }

    // ---- The map ----

    private mapRoom(reading: Reading): TemplateResult {
        const { areas, whole } = reading;
        const inset = this.config?.show_inset !== false;
        return html`<div class="map-room" @pointerleave=${() => this.leaveCounty()}>
            <div class="map-parts">
                ${this.config?.show_key === false ? nothing : this.key(reading)}
                <div class="map">
                    <svg viewBox="${MAP_VIEW_BOX}">
                        <g transform="${MAP_GROUP_TRANSFORM}">
                            ${COUNTIES.map((county) => this.county(county, reading, true))} ${this.outlines(COUNTIES)}
                        </g>
                        ${
                            inset
                                ? svg`<rect class="frame" x="${FRAME_X}" y="${FRAME_Y}" width="${FRAME_WIDTH}" height="${FRAME_HEIGHT}" rx="12" />`
                                : nothing
                        }
                    </svg>
                    ${COUNTIES.filter(({ id }) => !(inset && id in CAPITAL_REGION)).map(({ id }) => {
                        const area = findArea(areas, id);
                        const cases = caseCount(area);
                        // A county with no cases says so by its colour.
                        const text = cases ? this.number(cases, 0) : "";
                        const spot = this.mapScale ? spotFor(id, HALF_DIGIT / this.mapScale) : undefined;
                        if (!text || !spot || spot[2] * 2 * this.mapScale < text.length * DIGIT_WIDTH) {
                            return nothing;
                        }
                        return this.amount(text, this.step(area, whole), spot[0] / VIEW_WIDTH, spot[1] / VIEW_HEIGHT);
                    })}
                </div>
                ${inset ? this.inset(reading) : nothing}
            </div>
            ${this.countyTip(reading)}
        </div>`;
    }

    private amount(text: string, step: Step, x: number, y: number): TemplateResult {
        return html`<span class="amount ${step}" style="left: ${(x * 100).toFixed(2)}%; top: ${(y * 100).toFixed(2)}%">${text}</span>`;
    }

    /** A county on the map, which the keyboard reaches too, or its copy in the inset, which only the pointer does. */
    private county(county: CountyShape, { areas, whole }: Reading, onMap: boolean) {
        const area = findArea(areas, county.id);
        const chosen = this.selected === county.id;
        return svg`<path
            class="county ${this.step(area, whole)}"
            d="${county.d}"
            transform="${ifDefined(county.transform)}"
            data-area="${county.id}"
            tabindex="${ifDefined(onMap ? "0" : undefined)}"
            role="${ifDefined(onMap ? "button" : undefined)}"
            aria-label="${ifDefined(onMap ? (area?.name ?? county.id) : undefined)}"
            aria-pressed="${ifDefined(onMap ? (chosen ? "true" : "false") : undefined)}"
            @click="${() => this.select(chosen ? undefined : county.id)}"
            @keydown="${(event: KeyboardEvent) => this.press(event, chosen ? undefined : county.id)}"
            @pointermove="${(event: PointerEvent) => this.pointAt(event, county.id)}"
            @focus="${(event: FocusEvent) => this.focusOn(event, county.id)}"
            @blur="${() => this.leaveCounty(true)}"
        />`;
    }

    /**
     * The outlines of the county pointed at and the chosen one, drawn after every county so its neighbours don't cover
     * them. They are copies of the shapes, so the counties keep their order and the one the keyboard is on stays the one
     * it chose.
     */
    private outlines(counties: CountyShape[]) {
        const draw = (id: string | undefined, kind: string) => {
            const county = counties.find((shape) => shape.id === id);
            return county
                ? svg`<path class="outline ${kind} ${county.id in CAPITAL_REGION ? "small" : ""}" d="${county.d}" transform="${ifDefined(county.transform)}" />`
                : nothing;
        };
        return svg`${draw(this.selected, "chosen")}${
            this.pointed && (this.pointed.keyboard || this.pointed.id !== this.selected)
                ? draw(this.pointed.id, this.pointed.keyboard ? "focused" : "")
                : nothing
        }`;
    }

    /**
     * The capital region again, larger: Helsinki and Vantaa and Kerava are a few pixels each on the map. The keyboard
     * chooses them on the map, so the inset is hidden from screen readers.
     */
    private inset(reading: Reading): TemplateResult {
        const counties = COUNTIES.filter((county) => INSET_COUNTIES.includes(county.id));
        return html`<div class="inset" aria-hidden="true">
            <svg viewBox="${INSET_VIEW_BOX}">
                <g transform="${MAP_GROUP_TRANSFORM}">
                    ${counties.map((county) => this.county(county, reading, false))} ${this.outlines(counties)}
                </g>
            </svg>
            ${Object.entries(CAPITAL_REGION).map(([id, [x, y]]) => {
                const area = findArea(reading.areas, id);
                const cases = caseCount(area);
                return !cases
                    ? nothing
                    : this.amount(
                          this.number(cases, 0),
                          this.step(area, reading.whole),
                          (x - FRAME_X) / FRAME_WIDTH,
                          (y - FRAME_Y) / FRAME_HEIGHT,
                      );
            })}
        </div>`;
    }

    /**
     * The colours with their real limits. A percent sign is on each, as it is short. The longer unit of the incidence is
     * once at the end, on the last line where it fits.
     */
    private key({ whole, visits }: Reading): TemplateResult {
        const change = this.colorBy === "change";
        const national = level(whole) ?? 0;
        const digits = change ? 0 : limitDigits(national);
        const limits = (change ? CHANGE_BOUNDS : LEVEL_BOUNDS.map((bound) => bound * national)).map((limit) => this.number(limit, digits));
        const sign = change || visits ? percentSign(this.hass) : "";
        const between = (from: number, to: number) => `${limits[from]}${change ? "…" : "–"}${limits[to]}${sign}`;
        const texts = [`> ${limits[3]}${sign}`, between(2, 3), between(1, 2), between(0, 1), `< ${limits[0]}${sign}`];
        const known = change || national > 0;
        return html`<div class="key">
            ${STEPS.map((step, index) => html`<div><i class=${step}></i><span>${known ? texts[index] : "–"}</span></div>`)}
            <div>
                <i class="none"></i>
                <span
                    ><span>${this.text(visits ? "no_visits" : "no_cases")}</span>
                    ${sign ? nothing : html`<span>${this.perPeople()}</span>`}</span
                >
            </div>
        </div>`;
    }

    private select(id: string | undefined): void {
        this.selected = id;
        this.hovered = undefined;
    }

    private press(event: KeyboardEvent, id: string | undefined): void {
        if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            this.select(id);
        }
    }

    /** A touch chooses the county, whose figures are then in the tiles, so only a mouse or a pen gets the tooltip. */
    private pointAt(event: PointerEvent, id: string): void {
        if (event.pointerType !== "touch") {
            this.pointTo(id, event.clientX, event.clientY, false);
        }
    }

    private focusOn(event: FocusEvent, id: string): void {
        const path = event.currentTarget as SVGElement;
        if (path.matches(":focus-visible")) {
            const box = path.getBoundingClientRect();
            this.pointTo(id, box.left + box.width / 2, box.top + box.height / 2, true);
        }
    }

    private pointTo(id: string, x: number, y: number, keyboard: boolean): void {
        const room = this.renderRoot.querySelector(".map-room")?.getBoundingClientRect();
        if (!room) {
            return;
        }
        const pointed = { id, x: x - room.left, y: y - room.top, keyboard };
        const tip = this.renderRoot.querySelector(".map-room > .look-tip");
        if (tip && this.pointed?.id === id && this.pointed.keyboard === keyboard) {
            // Within the same county only the tooltip moves, which needs no redraw.
            Object.assign(this.pointed, pointed);
            tip.setAttribute("style", this.tipPlace(pointed));
            return;
        }
        this.pointed = pointed;
    }

    private leaveCounty(keyboard = false): void {
        if (this.pointed && this.pointed.keyboard === keyboard) {
            this.pointed = undefined;
        }
    }

    /** A county's name, its level, and its cases against the week before, over the pointer or under it near the top. */
    private countyTip({ areas, visits }: Reading): TemplateResult | typeof nothing {
        if (!this.pointed) {
            return nothing;
        }
        const { id } = this.pointed;
        const area = findArea(areas, id);
        const cases = caseCount(area);
        const before = area?.amount_two_weeks_ago;
        const figures =
            level(area) === undefined
                ? html`<br />${this.text("no_data")}`
                : html`<br />${this.text(visits ? "share" : "incidence")} ${this.levelText(level(area), visits)}
                      ${visits ? "" : this.perPeople()}<br />${this.text(visits ? "visits" : "cases")}
                      ${cases === undefined ? "–" : this.number(cases, 0)}${
                          before === undefined ? "" : `, ${this.text("week_before", { value: this.number(before, 0) })}`
                      }`;
        return html`<div class="look-tip" style=${this.tipPlace(this.pointed)} aria-hidden="true">
            <b>${area?.name ?? id}</b>${figures}
        </div>`;
    }

    /** The tooltip's place: over the pointer, or under it near the top, and shifted along as the pointer crosses the map. */
    private tipPlace({ x, y }: Pointed): string {
        const room = this.renderRoot.querySelector(".map-room");
        const across = Math.min(Math.max(x / (room?.clientWidth || 1), 0), 1);
        const above = y > 72;
        return (
            `left: ${x.toFixed(1)}px; transform: translateX(${(-across * 100).toFixed(1)}%); ` +
            (above ? `bottom: calc(100% - ${(y - 12).toFixed(1)}px)` : `top: ${(y + 18).toFixed(1)}px`)
        );
    }

    // ---- The trend ----

    /** What an area's trend is fetched for. The figure is part of it, as THL may correct the week it has published. */
    private trendKey(reading: Reading, area: Area | undefined): string | undefined {
        const id = levelEntity(area);
        return id && `${id}|${reading.start}|${level(area)}`;
    }

    private trendOf(reading: Reading, area: Area | undefined): TrendPoint[] {
        return this.trends.get(this.trendKey(reading, area) ?? "") ?? [];
    }

    private async refreshTrends(): Promise<void> {
        if (!this.hass?.callWS || !this.config) {
            return;
        }
        const entities = entitiesOf(this.config);
        const list = this.config.layout === "list";
        const wanted = new Map<string, { id: string; reading: Reading; area: Area }>();
        for (const sensor of list ? entities : [entities[Math.min(this.shown, entities.length - 1)]]) {
            const reading = this.read(sensor);
            for (const area of reading ? [reading.area, list ? undefined : reading.whole] : []) {
                const id = levelEntity(area);
                const key = reading && this.trendKey(reading, area);
                if (reading && area && id && key && !this.asked.has(key)) {
                    wanted.set(key, { id, reading, area });
                }
            }
        }
        if (wanted.size === 0) {
            return;
        }
        wanted.forEach((_, key) => this.asked.add(key));
        try {
            const fetched = await fetchTrends(this.hass, [...new Set([...wanted.values()].map(({ id }) => id))]);
            const trends = new Map(this.trends);
            wanted.forEach(({ id, reading, area }, key) => trends.set(key, withCurrent(fetched[id], reading.start, level(area))));
            this.trends = trends;
        } catch {
            if (!this.isConnected) {
                wanted.forEach((_, key) => this.asked.delete(key));
                return;
            }
            // The keys stay asked for until then, so drawing what is left doesn't ask again straight away.
            wanted.forEach((_, key) => this.failed.add(key));
            this.retry ??= window.setTimeout(() => {
                this.retry = undefined;
                this.failed.forEach((key) => this.asked.delete(key));
                this.failed.clear();
                this.requestUpdate();
            }, RETRY);
        }
    }

    /** The area's level over a year, with the whole country's as a dashed line. It holds its place while it loads. */
    private trend(reading: Reading): TemplateResult {
        const { area, whole, visits } = reading;
        const end = reading.start ?? 0;
        const start = weeksBefore(end, TREND_WEEKS - 2);
        const inside = (points: TrendPoint[]) => points.filter((point) => point.start >= start);
        const own = inside(this.trendOf(reading, area));
        const country = area === whole ? [] : inside(this.trendOf(reading, whole));
        const top = niceTop(Math.max(0, ...own.map(({ value }) => value), ...country.map(({ value }) => value)));
        const x = (moment: number) => ((moment - start) / (end - start)) * 100;
        const empty = own.length === 0;
        const legend = area !== whole && !empty;
        // The line keeps a little room over it and under it, for its own width, and the legend has its line over it.
        const highest = legend ? 34 : 4;
        const y = (value: number) => 96 - (value / top) * (96 - highest);
        const line = (points: TrendPoint[]) => points.map((point) => `${x(point.start).toFixed(2)},${y(point.value).toFixed(2)}`).join(" ");
        const digits = visits ? 3 : top < 1 ? 2 : 1;
        return html`<div class="trend">
            <div
                class="plot look-plot"
                tabindex="0"
                role="img"
                aria-label=${this.text("trend")}
                @pointerdown=${(event: PointerEvent) => this.hover(event)}
                @pointermove=${(event: PointerEvent) => this.hover(event)}
                @pointerleave=${(event: PointerEvent) => {
                    // A touch ends with the finger leaving, so the week it showed stays until the next touch.
                    if (event.pointerType !== "touch") {
                        this.hovered = undefined;
                    }
                }}
                @keydown=${(event: KeyboardEvent) => this.moveAlong(event)}
                @blur=${() => (this.hovered = undefined)}
            >
                <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
                    <line x1="0" x2="100" y1="${y(top / 2)}" y2="${y(top / 2)}" />
                    ${
                        own.length > 1
                            ? svg`<polygon class="area" points="${x(own[0].start).toFixed(2)},100 ${line(own)} ${x(own[own.length - 1].start).toFixed(2)},100" />`
                            : nothing
                    }
                    ${country.length > 1 ? svg`<polyline class="line whole" points="${line(country)}" />` : nothing}
                    ${own.length > 1 ? svg`<polyline class="line" points="${line(own)}" />` : nothing}
                </svg>
                ${
                    empty
                        ? nothing
                        : html`<span class="look-plate scale" style="top: ${Math.max(y(top), 13)}%">${this.number(top, digits)}</span>
                              <span class="look-plate scale" style="top: ${y(top / 2)}%">${this.number(top / 2, digits + 1)}</span>`
                }
                ${
                    !legend
                        ? nothing
                        : html`<div class="look-plate look-legend">
                              <span><i></i><em title=${this.areaName(area)}>${this.shortName(area)}</em></span>
                              <span><i class="whole"></i>${this.text("whole_country")}</span>
                          </div>`
                }
                ${this.dots(own, country, x, y)}
            </div>
            <div class="axis">
                ${this.months(start, end).map((month) => html`<span style="left: clamp(16px, ${x(month).toFixed(2)}%, 100% - 18px)">${formatMonth(this.hass, month)}</span>`)}
            </div>
            ${this.trendTip(reading, own, country, x)}
        </div>`;
    }

    private dots(own: TrendPoint[], country: TrendPoint[], x: (at: number) => number, y: (value: number) => number): TemplateResult[] {
        const at = (points: TrendPoint[], kind: string) =>
            points
                .filter((point) => point.start === this.hovered)
                .map(
                    (point) =>
                        html`<span
                            class="dot ${kind}"
                            style="left: ${x(point.start).toFixed(2)}%; top: ${y(point.value).toFixed(2)}%"
                        ></span>`,
                );
        return [...at(country, "whole"), ...at(own, "")];
    }

    /** The middles of the trend's months that are whole enough to be named. */
    private months(start: number, end: number): number[] {
        const first = new Date(start);
        const middles = Array.from({ length: 14 }, (_, index) => new Date(first.getFullYear(), first.getMonth() + index, 15).getTime());
        const room = 10 * 24 * 60 * 60 * 1000;
        return middles.filter((middle) => middle >= start + room && middle <= end - room);
    }

    private trendTip(
        reading: Reading,
        own: TrendPoint[],
        country: TrendPoint[],
        x: (at: number) => number,
    ): TemplateResult | typeof nothing {
        if (this.hovered === undefined) {
            return nothing;
        }
        const week = this.hovered;
        const value = (points: TrendPoint[]) => this.levelText(points.find((point) => point.start === week)?.value, reading.visits);
        const across = x(week);
        const place = across < 50 ? `left: calc(${across.toFixed(2)}% + 10px)` : `right: calc(${(100 - across).toFixed(2)}% + 10px)`;
        return html`<div class="look-tip" style="${place}; top: 2px" aria-hidden="true">
            <b>${this.weekText(week, isoWeek(week))}</b><br />${this.shortName(reading.area)} ${value(own)}
            ${reading.area === reading.whole ? nothing : html`<br />${this.text("whole_country")} ${value(country)}`}
        </div>`;
    }

    /** The weeks drawn, which the pointer and the arrow keys move among. */
    private weeks(): TrendPoint[] {
        const entities = entitiesOf(this.config ?? {});
        const reading = this.read(entities[Math.min(this.shown, entities.length - 1)]);
        if (reading?.start === undefined) {
            return [];
        }
        const start = weeksBefore(reading.start, TREND_WEEKS - 2);
        return this.trendOf(reading, reading.area).filter((point) => point.start >= start);
    }

    private hover(event: PointerEvent): void {
        const box = (event.currentTarget as HTMLElement).getBoundingClientRect();
        const weeks = this.weeks();
        const end = weeks.at(-1)?.start;
        if (box.width === 0 || end === undefined) {
            return;
        }
        const start = weeksBefore(end, TREND_WEEKS - 2);
        const moment = start + Math.min(Math.max((event.clientX - box.left) / box.width, 0), 1) * (end - start);
        this.hovered = weeks.reduce((best, point) => (Math.abs(point.start - moment) < Math.abs(best.start - moment) ? point : best)).start;
    }

    /** The arrow keys move along the trend, Home and End to its ends. */
    private moveAlong(event: KeyboardEvent): void {
        const weeks = this.weeks();
        const last = weeks.length - 1;
        const at = weeks.findIndex((point) => point.start === this.hovered);
        const current = at < 0 ? last : at;
        const next = { ArrowLeft: current - 1, ArrowRight: current + 1, Home: 0, End: last }[event.key];
        if (next !== undefined && last >= 0) {
            event.preventDefault();
            this.hovered = weeks[Math.min(Math.max(next, 0), last)].start;
        }
    }

    // ---- The list ----

    private list(): TemplateResult {
        const entities = entitiesOf(this.config ?? {});
        const readings = entities.map((id) => this.read(id));
        const newest = readings.reduce<Reading | undefined>(
            (best, reading) => (reading && (reading.start ?? 0) > (best?.start ?? -1) ? reading : best),
            undefined,
        );
        return html`${this.header(undefined, newest?.area, this.weekText(newest?.start, newest?.week), this.disc(undefined))}
            <div class="list">${entities.map((id, index) => this.row(id, readings[index], newest))}</div>`;
    }

    private row(id: string, reading: Reading | undefined, newest: Reading | undefined): TemplateResult {
        if (!reading) {
            return this.troubleRow(id);
        }
        const { area, visits, name } = reading;
        const step = this.ownStep(reading);
        const cases = caseCount(area);
        const more = [
            `${this.text(visits ? "visits" : "cases")} ${cases === undefined ? "–" : this.number(cases, 0)}`,
            changeOf(area) === undefined ? "" : this.changeText(area),
            reading.start === newest?.start || reading.week === undefined ? "" : this.text("week", { week: String(reading.week) }),
        ]
            .filter(Boolean)
            .join(" · ");
        return html`<button class="row" aria-haspopup="dialog" @click=${() => this.openWhole(id)}>
            ${step ? html`<span class="step ${step}"></span>` : nothing}
            <span class="texts">
                <span class="row-name" title=${name}>${name}</span>
                <span class="row-more" title=${more}>${more}</span>
            </span>
            ${this.spark(reading)}
            <span class="row-value">
                <span>${this.levelText(level(area), visits)}</span>
                <span>${visits ? this.text("of_visits") : this.perPeople()}</span>
            </span>
        </button>`;
    }

    /** A disease without figures among others that have them: its name, if there is one, and why. */
    private troubleRow(id: string): TemplateResult {
        const name = this.nameOf(id);
        const trouble = this.troubleOf(id) ?? "unavailable";
        const text = this.troubleText(trouble);
        return html`<div class="row">
            <span class="texts trouble">
                ${name ? html`<span class="row-name" title=${name}>${name}</span>` : nothing}
                <span class="row-more" title=${text}>${text}</span>
            </span>
            ${trouble === "unavailable" ? nothing : idsInfo([id])}
        </div>`;
    }

    /** The year's line in small, each disease on a scale of its own. */
    private spark(reading: Reading): TemplateResult {
        const end = reading.start ?? 0;
        const start = weeksBefore(end, TREND_WEEKS - 2);
        const points = this.trendOf(reading, reading.area).filter((point) => point.start >= start);
        const top = Math.max(...points.map(({ value }) => value)) || 1;
        const line = points
            .map(({ start: at, value }) => `${(((at - start) / (end - start)) * 100).toFixed(2)},${(96 - (value / top) * 92).toFixed(2)}`)
            .join(" ");
        return html`<svg class="spark" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
            ${points.length > 1 ? svg`<polyline class="line" points="${line}" />` : nothing}
        </svg>`;
    }

    /** Opens the whole card of one disease over the list. */
    private openWhole(id: string): void {
        const dialog = this.renderRoot.querySelector<HTMLDialogElement>(".look-dialog");
        if (!dialog || dialog.open || !this.config) {
            return;
        }
        // The list's title and icon are the list's own.
        const config: ThlCardConfig = { ...this.config, entity: id, layout: undefined, title: undefined, icon: undefined };
        const inner = document.createElement("thl-card") as ThlCard;
        inner.toggleAttribute("in-dialog", true);
        inner.setConfig(config);
        inner.hass = this.hass;
        this.inner = inner;
        dialog.setAttribute("aria-label", this.nameOf(id));
        dialog.replaceChildren(inner);
        dialog.showModal();
        this.place();
        this.dialogResizes?.observe(dialog);
        window.addEventListener("resize", this.place);
        window.addEventListener("scroll", this.place, true);
        void inner.updateComplete.then(this.place);
    }

    /** Over the card, where it stays through scrolls and resizes. */
    private readonly place = (): void => {
        const dialog = this.renderRoot.querySelector<HTMLDialogElement>("dialog[open]");
        const card = this.renderRoot.querySelector<HTMLElement>("ha-card");
        if (dialog && card) {
            placeDialog(dialog, card);
        }
    };

    private readonly dialogResizes = typeof ResizeObserver === "undefined" ? undefined : new ResizeObserver(this.place);

    private stopFollowing(): void {
        this.dialogResizes?.disconnect();
        window.removeEventListener("resize", this.place);
        window.removeEventListener("scroll", this.place, true);
    }

    private readonly wholeClosed = (): void => {
        this.stopFollowing();
        this.renderRoot.querySelector(".look-dialog")?.replaceChildren();
        this.inner = undefined;
    };

    /** A tap on the backdrop, outside the dialog's box, closes it. */
    private readonly wholeClicked = (event: MouseEvent): void => {
        const dialog = event.currentTarget as HTMLDialogElement;
        const box = dialog.getBoundingClientRect();
        const outside = event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom;
        if (event.target === dialog && outside) {
            dialog.close();
        }
    };

    // ---- Texts ----

    private number(value: number, digits: number): string {
        return formatNumber(this.hass, value, digits);
    }

    private text(key: string, replacements?: Record<string, string>): string {
        return translate(languageOf(this.hass), key, replacements);
    }
}

// Anyone who installed the card on its own before it came with the integration may still load that copy too, as a
// dashboard resource of its own. Whichever loads first is the card, and the other stays out of the way.
if (!customElements.get("thl-card")) {
    console.info(
        `%c  THL-CARD  \n%c  ${CARD_VERSION}    `,
        "color: orange; font-weight: bold; background: black",
        "color: white; font-weight: bold; background: dimgray",
    );

    const registry = window as unknown as { customCards?: CardRegistration[] };
    registry.customCards = registry.customCards ?? [];
    registry.customCards.push({
        type: "thl-card",
        name: translate(browserLanguage(), "name"),
        description: translate(browserLanguage(), "description"),
        documentationURL: "https://github.com/jesmak/thl#thl-card",
        preview: true,
    });
    customElements.define("thl-card", ThlCard);
}

declare global {
    interface HTMLElementTagNameMap {
        "thl-card": ThlCard;
    }
}
