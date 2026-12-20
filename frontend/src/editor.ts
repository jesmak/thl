/**
 * The card's visual editor, in the order the card is read: the layout, the header, the diseases and the area, and
 * what is shown. Home Assistant provides ha-form and the selectors.
 */
import { LitElement, html, nothing } from "lit";
import type { TemplateResult } from "lit";
import { property, state } from "lit/decorators.js";

import { WHOLE_COUNTRY } from "./const";
import { Typing, dropdown, helperOf, layoutField, shownField, typedOnly } from "./editor-parts";
import { languageOf } from "./format";
import type { HassEntity, HomeAssistant } from "./hass";
import { translate } from "./localize/localize";
import { entitiesOf } from "./size";
import { COLOR_BY, LAYOUTS, MAP_ROWS, PARTS } from "./types";
import type { Area, ThlCardConfig } from "./types";

type FormData = Record<string, unknown>;

const DEFAULTS: FormData = { layout: "full", icon_color: true, color_by: "level", map_rows: MAP_ROWS.preferred };

/** The fields whose helper says something else in the list. */
const LIST_HELPERS = ["title", "entity", "default_area"];

/**
 * The sensors the card can show: the whole country's sensor of each disease, and of the flu-like illness
 * visits. They are the ones that carry every area; the integration's county sensors don't.
 */
export function cardEntities(hass: HomeAssistant): string[] {
    return Object.values(hass.states)
        .filter((entity): entity is HassEntity => entity !== undefined && entity.entity_id.startsWith("sensor."))
        .filter((entity) => Array.isArray(entity.attributes.values) && String(entity.attributes.attribution).includes("THL"))
        .map((entity) => entity.entity_id)
        .sort();
}

/** The counties of the chosen sensor, by name, to pick the default from. The empty choice is the whole country. */
function countyOptions(hass: HomeAssistant, entity: string, whole: string) {
    const values = (hass.states[entity]?.attributes.values as Area[] | undefined) ?? [];
    const counties = values
        .filter((area) => area.area_id !== WHOLE_COUNTRY)
        .map((area) => ({ value: area.area_id, label: area.name }))
        .sort((a, b) => a.label.localeCompare(b.label));
    return [{ value: "", label: whole }, ...counties];
}

export class ThlCardEditor extends LitElement {
    @property({ attribute: false }) public hass?: HomeAssistant;
    @state() private config: ThlCardConfig = { type: "custom:thl-card", entity: "" };
    private readonly typing = new Typing(this, () => this.send());
    private lists?: { registry: HomeAssistant["entities"]; config: ThlCardConfig; sensors: string[]; counties: FormData[] };

    public setConfig(config: ThlCardConfig): void {
        this.config = { ...config };
    }

    protected render(): TemplateResult | typeof nothing {
        if (!this.hass) {
            return nothing;
        }
        return html`<ha-form
            .hass=${this.hass}
            .data=${this.data()}
            .schema=${this.schema(this.hass)}
            .computeLabel=${(entry: { name: string }) => this.text(`editor.${entry.name}`)}
            .computeHelper=${(entry: { name: string }) => this.helper(entry.name)}
            @value-changed=${this.valueChanged}
        ></ha-form>`;
    }

    private schema(hass: HomeAssistant): FormData[] {
        const text = (key: string) => this.text(key);
        const { sensors, counties } = this.choices(hass);
        return [
            layoutField(LAYOUTS, text),
            { name: "title", selector: { text: {} } },
            { name: "icon", selector: { icon: {} } },
            // The list's diseases each have a colour of their own.
            ...(this.config.icon && this.config.layout !== "list" ? [{ name: "icon_color", selector: { boolean: {} } }] : []),
            {
                name: "entity",
                required: true,
                selector: { entity: { multiple: true, domain: "sensor", include_entities: sensors } },
            },
            {
                name: "default_area",
                selector: {
                    select: { mode: "dropdown", options: counties },
                },
            },
            dropdown("color_by", COLOR_BY, text),
            // The list's rows open the whole card, so the whole card's settings are there in both layouts.
            shownField(PARTS, (part) => text(`editor.${part}`)),
            { name: "map_rows", selector: { number: { min: MAP_ROWS.least, max: MAP_ROWS.most, step: 1, mode: "box" } } },
        ];
    }

    /**
     * The sensors and counties to choose from, found again only when the configuration or the entity registry changes, as
     * finding the sensors reads every state in the house.
     */
    private choices(hass: HomeAssistant): { sensors: string[]; counties: FormData[] } {
        if (!this.lists || this.lists.registry !== hass.entities || this.lists.config !== this.config) {
            const counties = countyOptions(hass, entitiesOf(this.config)[0] ?? "", this.text("whole_country"));
            this.lists = { registry: hass.entities, config: this.config, sensors: cardEntities(hass), counties };
        }
        return this.lists;
    }

    /** The defaults are shown in the form but left out of the configuration. */
    private data(): FormData {
        return {
            ...DEFAULTS,
            ...this.config,
            entity: entitiesOf(this.config),
            shown: PARTS.filter((part) => this.config[part] !== false),
        };
    }

    private valueChanged(event: CustomEvent<{ value: FormData }>): void {
        event.stopPropagation();
        const { shown, ...value } = event.detail.value;

        // One sensor stays a plain entity, as it was configured, unless it was a list.
        const entities = entitiesOf(value as Partial<ThlCardConfig>);
        value.entity = entities.length === 1 && !Array.isArray(this.config.entity) ? entities[0] : entities;
        for (const part of Array.isArray(shown) ? PARTS : []) {
            value[part] = (shown as string[]).includes(part) ? undefined : false;
        }
        for (const [key, set] of Object.entries(value)) {
            if (set === undefined || set === null || set === "" || DEFAULTS[key] === set) {
                delete value[key];
            }
        }
        const config = value as ThlCardConfig;
        const waits = typedOnly(config, this.config, ["title", "map_rows"]);
        this.config = config;
        this.typing.changed(waits);
    }

    private send(): void {
        this.dispatchEvent(new CustomEvent("config-changed", { detail: { config: this.config }, bubbles: true, composed: true }));
    }

    private helper(name: string): string | undefined {
        const list = this.config.layout === "list" && LIST_HELPERS.includes(name);
        return helperOf((key) => this.text(key), list ? `${name}_list` : name);
    }

    private text(key: string): string {
        return translate(languageOf(this.hass), key);
    }
}

if (!customElements.get("thl-card-editor")) {
    customElements.define("thl-card-editor", ThlCardEditor);
}

declare global {
    interface HTMLElementTagNameMap {
        "thl-card-editor": ThlCardEditor;
    }
}
