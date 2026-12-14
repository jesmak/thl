/** Numbers and dates as the user's Home Assistant writes them. */
import type { HomeAssistant } from "./hass";
import { browserLanguage } from "./localize/localize";

export function languageOf(hass: HomeAssistant | undefined): string {
    return hass?.locale?.language ?? hass?.language ?? browserLanguage();
}

/**
 * The locales Home Assistant's number format setting asks for, as its own frontend reads it: `numberFormatToLocale`, except
 * none, which `formatNumberToParts` writes in en-US without grouping.
 */
function numberLocale(format: string | undefined, language: string): string | string[] | undefined {
    switch (format) {
        case "comma_decimal":
            return ["en-US", "en"];
        case "decimal_comma":
            return ["de", "es", "it"];
        case "space_comma":
            return ["fr", "sv", "cs"];
        case "quote_decimal":
            return ["de-CH"];
        case "none":
            return "en-US";
        case "system":
            return undefined;
        default:
            return language;
    }
}

/** A formatter is slow to make and the map alone writes dozens of numbers, so each kind is made once. */
const made = new Map<string, Intl.NumberFormat | Intl.DateTimeFormat>();
function once<T extends Intl.NumberFormat | Intl.DateTimeFormat>(key: string, make: () => T): T {
    const known = made.get(key) ?? make();
    made.set(key, known);
    return known as T;
}

/** A number with at most that many decimals, and with `signed` its sign unless it is zero. */
export function formatNumber(hass: HomeAssistant | undefined, value: number, digits: number, signed = false): string {
    const language = languageOf(hass);
    const format = hass?.locale?.number_format;
    return once(
        `${language}|${format}|${digits}|${signed}`,
        () =>
            new Intl.NumberFormat(numberLocale(format, language), {
                maximumFractionDigits: digits,
                useGrouping: format === "none" ? false : undefined,
                signDisplay: signed ? "exceptZero" : "auto",
            }),
    ).format(value);
}

/** The percent sign, after a space in the languages that have one, as the frontend's `blankBeforePercent` has it. */
export function percentSign(hass: HomeAssistant | undefined): string {
    return ["cs", "de", "fi", "fr", "sk", "sv"].includes(languageOf(hass)) ? " %" : "%";
}

/** The days from one to another, such as "7.–13.12." in Finnish and "Dec 7 – 13" in English. */
export function formatDays(hass: HomeAssistant | undefined, from: number, to: number): string {
    const language = languageOf(hass);
    return once(
        `${language}|days`,
        () => new Intl.DateTimeFormat(language, { day: "numeric", month: language.startsWith("fi") ? "numeric" : "short" }),
    ).formatRange(from, to);
}

/** A month's short name, as it stands alone. */
export function formatMonth(hass: HomeAssistant | undefined, moment: number): string {
    const language = languageOf(hass);
    return once(`${language}|month`, () => new Intl.DateTimeFormat(language, { month: "short" })).format(moment);
}
