// Where each county's number is written, and how wide it can be there. For each height of a line of text, the point of the
// county furthest from its edge that has a clear strip of that height around it for three digits, or the widest strip there
// is, computed once from the shapes in counties.ts, not placed by hand. Everything is in the map's own units, those of its
// viewBox, so it holds on the map and in the capital region's inset alike.

/** A strip's middle and half its width, for each of `STRIPS`. A width of 0 is no room at all. */
export type Spot = [x: number, y: number, half: number];

/** Half the height of each strip, the lowest first. */
export const STRIPS = [30, 42, 60];

export const SPOTS: Record<string, Spot[]> = {
    "etela-savon_hyvinvointialue": [
        [1120, 2372.8, 105],
        [1120, 2368.8, 105],
        [1120, 2370.8, 105],
    ],
    "pohjois-karjalan_hyvinvointialue": [
        [1500.2, 2041.7, 144.8],
        [1500.2, 2037.7, 144.6],
        [1500.2, 2039.7, 136],
    ],
    kainuun_hyvinvointialue: [
        [1287.5, 1596.5, 154.6],
        [1285.9, 1592.5, 154.2],
        [1285.9, 1594.5, 154.2],
    ],
    "pohjois-pohjanmaan_hyvinvointialue": [
        [887.5, 1639.1, 159.4],
        [890.3, 1643.1, 156.5],
        [890.2, 1637.1, 153],
    ],
    "pohjois-savon_hyvinvointialue": [
        [1126.6, 1916.1, 153],
        [1126.9, 1920.1, 153],
        [1122.2, 1914.1, 145],
    ],
    "keski-suomen_hyvinvointialue": [
        [874.6, 2168.7, 129],
        [876.7, 2164.7, 121],
        [873.4, 2174.7, 110],
    ],
    "etela-karjalan_hyvinvointialue": [
        [1215.9, 2542.3, 89],
        [1202.7, 2546.3, 73],
        [1198.1, 2556.3, 53.3],
    ],
    kymenlaakson_hyvinvointialue: [
        [1073.6, 2641.7, 63.4],
        [1063.8, 2637.7, 49],
        [1055.8, 2623.7, 38],
    ],
    "lansi-uudenmaan_hyvinvointialue": [
        [679.2, 2763.8, 55.7],
        [679.9, 2759.8, 49],
        [683.5, 2753.8, 41],
    ],
    "paijat-hameen_hyvinvointialue": [
        [904.9, 2569.2, 70.1],
        [905.2, 2557.2, 65],
        [910, 2487.2, 63.7],
    ],
    "kanta-hameen_hyvinvointialue": [
        [705.1, 2605.6, 99.8],
        [730.8, 2585.6, 74],
        [735.9, 2587.6, 69],
    ],
    pirkanmaan_hyvinvointialue: [
        [641.7, 2380.9, 132.7],
        [633.7, 2384.9, 129],
        [642.9, 2378.9, 121],
    ],
    lapin_hyvinvointialue: [
        [1031.8, 743.3, 305],
        [1031.8, 747.3, 305],
        [1031.8, 741.3, 305],
    ],
    "etela-pohjanmaan_hyvinvointialue": [
        [614.7, 2023.2, 115.5],
        [614.7, 2027.2, 113.9],
        [614.7, 2029.2, 113.4],
    ],
    "keski-pohjanmaan_hyvinvointialue": [
        [725.5, 1850.5, 63.7],
        [721.7, 1854.5, 57],
        [722, 1848.5, 45.5],
    ],
    pohjanmaan_hyvinvointialue: [
        [556.9, 1841.3, 41],
        [353.1, 2069.3, 19.4],
        [350.7, 2079.3, 14.2],
    ],
    satakunnan_hyvinvointialue: [
        [429.4, 2318.9, 71.1],
        [425, 2330.9, 65],
        [422.3, 2332.9, 57],
    ],
    "varsinais-suomen_hyvinvointialue": [
        [443.4, 2608.7, 102.2],
        [453.3, 2620.7, 89],
        [476.4, 2638.7, 65],
    ],
    ahvenanmaa: [
        [0, 0, 0],
        [0, 0, 0],
        [0, 0, 0],
    ],
    helsingin_kaupunki: [
        [0, 0, 0],
        [0, 0, 0],
        [0, 0, 0],
    ],
    vantaan_ja_keravan_hyvinvointialue: [
        [0, 0, 0],
        [0, 0, 0],
        [0, 0, 0],
    ],
    "ita-uudenmaan_hyvinvointialue": [
        [963, 2687.3, 24.7],
        [907.8, 2707.3, 9],
        [0, 0, 0],
    ],
    "keski-uudenmaan_hyvinvointialue": [
        [783.2, 2693.1, 28.9],
        [853, 2681.1, 3.4],
        [0, 0, 0],
    ],
};

/** The middle and half width of a county's strip at least that high, or nothing when it has none. */
export function spotFor(id: string, halfHeight: number): Spot | undefined {
    const strip = STRIPS.findIndex((half) => half >= halfHeight);
    const spot = strip < 0 ? undefined : SPOTS[id]?.[strip];
    return spot && spot[2] > 0 ? spot : undefined;
}

/**
 * The counties too small to point at on the map, drawn again larger in the inset, and where their numbers go there: the
 * middle of each, Helsinki's and Vantaa's moved apart. Helsinki is too narrow for its number even there, but has it all the same.
 */
export const CAPITAL_REGION: Record<string, [x: number, y: number]> = {
    helsingin_kaupunki: [787, 2776],
    vantaan_ja_keravan_hyvinvointialue: [778.7, 2749],
    "keski-uudenmaan_hyvinvointialue": [786.7, 2694.3],
};

/** The part of the map the inset shows, as a viewBox: the capital region with a little room around it. */
export const INSET_VIEW_BOX = "718.8 2593.1 169.3 237.7";

/** The counties that reach into the inset, so it draws only those. */
export const INSET_COUNTIES = [
    "lansi-uudenmaan_hyvinvointialue",
    "paijat-hameen_hyvinvointialue",
    "kanta-hameen_hyvinvointialue",
    "helsingin_kaupunki",
    "vantaan_ja_keravan_hyvinvointialue",
    "ita-uudenmaan_hyvinvointialue",
    "keski-uudenmaan_hyvinvointialue",
];
