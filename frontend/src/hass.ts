/** The little of Home Assistant a card needs, so the unmaintained custom-card-helpers isn't a dependency. */

export interface HassEntity {
    entity_id: string;
    state: string;
    attributes: Record<string, unknown>;
}

export interface HomeAssistant {
    states: Record<string, HassEntity | undefined>;
    language?: string;
    /** The user's profile settings: `number_format` is "language", "system", "comma_decimal", "decimal_comma", "space_comma", "quote_decimal" or "none". */
    locale?: { language?: string; number_format?: string };
    themes?: { darkMode?: boolean };
    /** Home Assistant's websocket API, which the trend reads statistics from. */
    callWS?<T>(message: Record<string, unknown>): Promise<T>;
    /** An entity's name composed from the parts asked for, present in Home Assistant 2025.10 and later. */
    formatEntityName?(state: HassEntity, parts: { type: "entity" | "device" | "area" | "floor" }[]): string;
}

export interface LovelaceCardConfig {
    type: string;
    [key: string]: unknown;
}

/** A tap, hold or double tap action, which Home Assistant's own handler reads. */
export interface ActionConfig {
    action: string;
    [key: string]: unknown;
}
