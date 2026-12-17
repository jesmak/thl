import { css, unsafeCSS } from "lit";

import { lookDialog, lookHeader, lookMessage, lookPills, lookPlot, lookTip } from "./look";
import { MAP_HEIGHT, MAP_WIDTH } from "./map/counties";
import { sideScrollStyles } from "./side-scroll";
import { INSET_VIEW_BOX } from "./map/labels";

const [, , INSET_WIDTH, INSET_HEIGHT] = INSET_VIEW_BOX.split(" ").map(Number);

export const styles = [
    lookHeader,
    lookPills,
    lookPlot,
    lookTip,
    lookDialog,
    lookMessage,
    sideScrollStyles,
    css`
        :host {
            display: block;
            height: 100%;
        }

        ha-card {
            /* ha-card's own transition covers every property, so a change in the card's height would slide. */
            transition: none;
            box-sizing: border-box;
            overflow: hidden;
            container: thl / inline-size;

            /*
             * The colours of the counties and of the numbers on them, from faint to strong on the theme's ground. A
             * step's number is dark or light by which reads better on it.
             */
            --none: #e3e7ee;
            --low2: #fbe6cd;
            --low: #f7bd8f;
            --mid: #ea8552;
            --high: #c9482f;
            --high2: #861b29;
            --on-low2: #1a1a1a;
            --on-low: #1a1a1a;
            --on-mid: #1a1a1a;
            --on-high: #fff;
            --on-high2: #fff;
        }

        ha-card.dark {
            --none: color-mix(in srgb, var(--secondary-text-color) 22%, var(--card-background-color, #1c1c1c));
            --low2: #4a3040;
            --low: #80424a;
            --mid: #bb5a45;
            --high: #ec8a3c;
            --high2: #ffce6b;
            --on-low2: #fff;
            --on-low: #fff;
            --on-mid: #fff;
            --on-high: #1a1a1a;
            --on-high2: #1a1a1a;
        }

        /* A change goes two ways from a neutral middle, down to blue and up to orange, which colour-blind eyes tell apart. */
        ha-card.change {
            --low2: #2f6fb3;
            --low: #9cc3e6;
            --mid: #d6d3cc;
            --high: #f3b27a;
            --high2: #bf4f14;
            --on-low2: #fff;
            --on-low: #1a1a1a;
            --on-mid: #1a1a1a;
            --on-high: #1a1a1a;
            --on-high2: #fff;
        }

        ha-card.change.dark {
            --low2: #74b9f2;
            --low: #35678f;
            --mid: #6d6a68;
            --high: #a85f2c;
            --high2: #ffb15c;
            --on-low2: #1a1a1a;
            --on-low: #fff;
            --on-mid: #fff;
            --on-high: #fff;
            --on-high2: #1a1a1a;
        }

        .card {
            --pad: 16px;
            position: relative;
            box-sizing: border-box;
            height: 100%;
            padding: var(--pad);
            display: flex;
            flex-direction: column;
            gap: 12px;
        }

        /* A container query measures the card inside its border, so this is a card under 400 px. */
        @container thl (max-width: 397px) {
            .card {
                --pad: 12px;
            }
        }

        .card > * {
            flex: none;
            min-width: 0;
        }

        /* ---- The header ---- */

        .look-sub {
            min-height: 16px;
            overflow: hidden;
            white-space: nowrap;
            text-overflow: ellipsis;
        }

        /* In the place of a title: as a title fits its row, not as the line under one. */
        .look-header > .look-sub {
            flex: 1 1 auto;
            margin: 0;
            padding: 0;
        }

        /*
         * The colour fills the disc, and the icon is in the colour of the map's numbers. The shared tint would leave the
         * faint steps with 1.2 times the contrast of their own ground.
         */
        .look-disc.filled {
            background: var(--fill);
            color: var(--on);
        }

        .look-sub b {
            font-weight: 500;
            color: var(--primary-text-color);
        }

        button {
            font: inherit;
            color: inherit;
            background: none;
            border: 0;
            padding: 0;
            margin: 0;
            cursor: pointer;
        }

        button:focus-visible,
        .tile:focus-visible,
        .plot:focus-visible {
            outline: 2px solid var(--primary-color);
            outline-offset: 1px;
        }

        .close {
            flex: none;
            display: grid;
            place-items: center;
            width: 40px;
            height: 40px;
            margin: -4px -8px -4px 0;
            border-radius: 50%;
            color: var(--secondary-text-color);
            --mdc-icon-size: 20px;
            line-height: 0;
        }

        /* The pills' focus rings need 3 px round them, which the scrolling row would cut off. */
        .look-pills {
            margin: -3px;
            padding: 3px;
            flex-wrap: nowrap;
        }

        /* ---- The figures ---- */

        .tiles {
            display: grid;
            grid-template-columns: repeat(3, minmax(0, 1fr));
            gap: 8px;
        }

        .tile {
            box-sizing: border-box;
            min-width: 0;
            padding: 8px 10px 6px;
            border-radius: 12px;
            background: color-mix(in srgb, var(--secondary-text-color) 6%, transparent);
            text-align: start;
        }

        .tile[role="button"] {
            cursor: pointer;
            -webkit-touch-callout: none;
            user-select: none;
        }

        .tile > span {
            display: block;
            overflow: hidden;
            white-space: nowrap;
            text-overflow: ellipsis;
        }

        .tile-name {
            font-size: 12px;
            line-height: 16px;
            color: var(--secondary-text-color);
        }

        .tile-value {
            height: 28px;
            font-size: 24px;
            line-height: 28px;
        }

        .tile-value small {
            font-size: 14px;
        }

        .tile-more {
            font-size: 11px;
            line-height: 14px;
            color: var(--secondary-text-color);
        }

        @container thl (max-width: 318px) {
            .tile {
                padding-inline: 5px;
            }
            .tile-name {
                font-size: 11px;
            }
            .tile-value {
                font-size: 18px;
            }
        }

        /* Room for the figure alone, whose unit is in the line under it. */
        @container thl (max-width: 249px) {
            .tile-value {
                font-size: 16px;
            }
            .tile-value small {
                display: none;
            }
        }

        /* ---- The map ---- */

        .card > .map-room {
            position: relative;
            flex: 1 1 0;
            min-height: 0;
            container-type: size;
        }

        /* The legend, the map and the inset side by side, the map in the middle. The legend may reach over the sea. */
        .map-parts {
            display: grid;
            grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr);
            justify-content: center;
            gap: 4px;
            width: 100%;
            max-width: 480px;
            height: 100%;
            margin: 0 auto;
        }

        .map {
            grid-area: 1 / 2;
            position: relative;
            align-self: center;
            width: var(--map-width);
            aspect-ratio: ${MAP_WIDTH} / ${MAP_HEIGHT};
        }

        /*
         * Over the sea west of the land, which is widest from 18 % of the map's height to 57 %, where the land begins at
         * 39 % of its width. The legend is as wide as the column and that sea, so only what doesn't fit there wraps.
         */
        .map-parts {
            --map-width: min(100cqh * ${MAP_WIDTH} / ${MAP_HEIGHT}, 100cqw);
        }
        .key {
            grid-area: 1 / 1;
            justify-self: start;
            align-self: start;
            z-index: 1;
            width: max-content;
            max-width: calc((min(100cqw, 480px) - var(--map-width)) / 2 + 0.39 * var(--map-width) - 4px);
            margin-top: 18cqh;
            pointer-events: none;
        }

        .inset {
            grid-area: 1 / 3;
            justify-self: end;
            align-self: end;
            position: relative;
            box-sizing: border-box;
            width: min(100%, 124px, 60cqh * ${unsafeCSS(INSET_WIDTH)} / ${unsafeCSS(INSET_HEIGHT)});
            aspect-ratio: ${unsafeCSS(INSET_WIDTH)} / ${unsafeCSS(INSET_HEIGHT)};
            border: 1px solid color-mix(in srgb, var(--secondary-text-color) 22%, transparent);
            border-radius: 7px;
            overflow: hidden;
        }

        /* Too narrow for three side by side: the legend over the inset, both beside the map. */
        @container thl (max-width: 318px) {
            .map-parts:has(.key, .inset) {
                --map-width: min(100cqh * ${MAP_WIDTH} / ${MAP_HEIGHT}, 100cqw - 76px);
                grid-template-columns: minmax(0, 1fr) 72px;
            }
            .map-parts:has(.key, .inset) .map {
                grid-area: 1 / 1;
                justify-self: center;
                width: var(--map-width);
            }
            .key,
            .inset {
                grid-area: 1 / 2;
                justify-self: end;
            }
            /* East of the land, which ends at 87 % of the map's width there. As low, but clear of the inset under it: the inset's 101 px, a gap of 8 and the legend's 112. */
            .key {
                max-width: calc(76px + (100cqw - 76px - var(--map-width)) / 2 + 0.13 * var(--map-width));
                margin-top: clamp(0px, 100cqh - 221px, 18cqh);
            }
        }

        .map svg,
        .inset svg {
            display: block;
            width: 100%;
            height: 100%;
        }

        .county {
            cursor: pointer;
            stroke: var(--card-background-color, #fff);
            stroke-width: 1px;
            /* The line lies outside the shape, or it would cover the small islands whole. */
            paint-order: stroke;
            vector-effect: non-scaling-stroke;
            outline: none;
        }

        .none {
            --fill: var(--none);
            --on: var(--secondary-text-color);
        }
        .low2 {
            --fill: var(--low2);
            --on: var(--on-low2);
        }
        .low {
            --fill: var(--low);
            --on: var(--on-low);
        }
        .mid {
            --fill: var(--mid);
            --on: var(--on-mid);
        }
        .high {
            --fill: var(--high);
            --on: var(--on-high);
        }
        .high2 {
            --fill: var(--high2);
            --on: var(--on-high2);
        }
        .unknown {
            --fill: color-mix(in srgb, var(--secondary-text-color) 8%, transparent);
            --on: var(--secondary-text-color);
        }

        .county {
            fill: var(--fill);
        }

        /* Drawn over the counties, so a neighbour never covers it. A county keeps its colour, which means something. */
        .outline {
            fill: none;
            stroke: var(--primary-text-color);
            stroke-width: 1.25px;
            stroke-linejoin: round;
            vector-effect: non-scaling-stroke;
            pointer-events: none;
        }
        .outline.chosen {
            stroke-width: 2.5px;
        }
        .outline.focused {
            stroke: var(--primary-color);
            stroke-width: 2.5px;
        }
        /* A few pixels across on the map, where a thick line would cover them. */
        .map .outline.small {
            stroke-width: 1px;
        }

        .frame {
            fill: none;
            stroke: var(--secondary-text-color);
            stroke-width: 1px;
            stroke-dasharray: 3 2;
            vector-effect: non-scaling-stroke;
            pointer-events: none;
        }

        .amount {
            position: absolute;
            transform: translate(-50%, -50%);
            font-size: 11px;
            line-height: 11px;
            font-weight: 600;
            white-space: nowrap;
            color: var(--on);
            pointer-events: none;
        }

        /* A number wider than its county runs over the neighbours, so it has its own county's colour round it. */
        .inset .amount {
            text-shadow:
                0 0 1px var(--fill),
                0 0 2px var(--fill),
                0 0 2px var(--fill),
                0 0 3px var(--fill),
                0 0 3px var(--fill),
                0 0 4px var(--fill);
        }

        .key {
            display: flex;
            flex-direction: column;
            font-size: 11px;
            line-height: 16px;
            color: var(--secondary-text-color);
            white-space: nowrap;
        }

        .key > div {
            display: flex;
            gap: 5px;
        }

        /* Each of the last line's two parts keeps whole, and the second starts under the first where it wraps. */
        .key div:last-child > span {
            white-space: normal;
        }
        .key span > span {
            white-space: nowrap;
        }

        .key i {
            flex: none;
            width: 10px;
            height: 10px;
            margin-top: 3px;
            border-radius: 3px;
            background: var(--fill);
        }

        /* ---- The trend ---- */

        .trend {
            position: relative;
        }

        .plot {
            height: 74px;
            cursor: crosshair;
            /* A finger drawn sideways moves along the trend, up and down it still scrolls the page. */
            touch-action: pan-y;
        }

        .plot svg {
            position: absolute;
            inset: 0;
            width: 100%;
            height: 100%;
        }

        .plot line {
            stroke: color-mix(in srgb, var(--secondary-text-color) 14%, transparent);
            stroke-width: 1px;
            vector-effect: non-scaling-stroke;
        }

        .line {
            fill: none;
            stroke: var(--primary-color);
            stroke-width: 2px;
            stroke-linejoin: round;
            vector-effect: non-scaling-stroke;
        }

        .line.whole {
            stroke: var(--secondary-text-color);
            stroke-width: 1.5px;
            stroke-dasharray: 4 3;
        }

        .area {
            fill: var(--primary-color);
            opacity: 0.12;
        }

        .scale {
            left: 3px;
            transform: translateY(-50%);
        }

        .trend .look-legend {
            top: 2px;
            right: 3px;
            max-width: calc(100% - 52px);
        }

        .look-legend span {
            display: flex;
            align-items: center;
            gap: 4px;
            min-width: 0;
        }
        .look-legend span:last-child {
            flex: none;
        }
        .look-legend em {
            font-style: normal;
            overflow: hidden;
            text-overflow: ellipsis;
        }
        .look-legend i {
            flex: none;
            width: 12px;
            border-top: 2px solid var(--primary-color);
        }
        .look-legend i.whole {
            height: 2px;
            border: 0;
            background: repeating-linear-gradient(to right, var(--secondary-text-color) 0 4px, transparent 4px 8px);
        }

        .dot {
            position: absolute;
            width: 8px;
            height: 8px;
            margin: -4px 0 0 -4px;
            border-radius: 50%;
            background: var(--primary-color);
            box-shadow: 0 0 0 2px var(--card-background-color, #fff);
            pointer-events: none;
        }
        .dot.whole {
            background: var(--secondary-text-color);
        }

        .axis {
            position: relative;
            height: 18px;
            overflow: hidden;
            font-size: 10.5px;
            line-height: 18px;
            color: var(--secondary-text-color);
        }
        .axis span {
            position: absolute;
            transform: translateX(-50%);
        }
        /* Every other month where all of them don't fit. */
        @container thl (max-width: 449px) {
            .axis span:nth-last-child(even) {
                display: none;
            }
        }
        @container thl (max-width: 249px) {
            .axis span:not(:nth-last-child(4n + 1)) {
                display: none;
            }
        }

        .look-tip b {
            font-weight: 500;
        }

        /* ---- The list ---- */

        .list {
            flex: 1 1 0;
            min-height: 0;
            display: flex;
            flex-direction: column;
            margin-top: -4px;
        }

        .row {
            position: relative;
            flex: 1 1 0;
            min-height: 0;
            display: flex;
            align-items: center;
            gap: 8px;
            text-align: start;
        }
        .row + .row {
            border-top: 1px solid var(--divider-color);
        }
        /* A list of one disease is 6 px short of the row's two lines, which the gap over it gives. */
        .row:only-child {
            margin-top: -6px;
        }
        /* The lit area, 4 px past the row's texts and 2 px off the rules. */
        .row::after {
            content: "";
            position: absolute;
            inset: 2px -4px;
            border-radius: 8px;
            pointer-events: none;
        }
        .row:focus-visible {
            outline: none;
        }
        .row:focus-visible::after {
            outline: 2px solid var(--primary-color);
        }

        .step {
            flex: none;
            width: 10px;
            height: 10px;
            border-radius: 50%;
            background: var(--fill);
        }

        .texts {
            flex: 1 1 0;
            min-width: 0;
        }
        .texts > span {
            display: block;
            overflow: hidden;
            white-space: nowrap;
            text-overflow: ellipsis;
        }
        .row-name {
            font-size: 14px;
            line-height: 20px;
        }
        .row-more {
            font-size: 12px;
            line-height: 16px;
            color: var(--secondary-text-color);
        }

        .spark {
            flex: none;
            /* As much as leaves the longest name whole from a card of 357 px up. */
            width: clamp(38px, 40cqw - 106px, 120px);
            height: 28px;
            overflow: visible;
        }
        .spark .line {
            stroke-width: 1.5px;
        }
        @container thl (max-width: 299px) {
            .spark {
                display: none;
            }
        }

        .row-value {
            flex: none;
            width: 72px;
            text-align: end;
        }
        .row-value > span {
            display: block;
        }
        .row-value > span:first-child {
            font-size: 20px;
            line-height: 22px;
        }
        .row-value > span:last-child {
            font-size: 11px;
            line-height: 14px;
            color: var(--secondary-text-color);
        }

        /* Why a disease has no figures, with the button for its ID right after the words. */
        .texts.trouble {
            flex: 0 1 auto;
        }
        .texts.trouble + .look-ids-button {
            color: var(--secondary-text-color);
        }

        /* ---- The whole card over the list ---- */

        /* As wide as the card and as high as the window lets it be, as a map cut short is no use. */
        .look-dialog {
            padding: 0;
            max-width: none;
            max-height: calc(100dvh - 16px);
            overflow: auto;
        }
        .look-dialog > * {
            flex: none;
            width: 100%;
            height: auto;
        }
        /* The dialog is its card's frame. Set on the card, as the dialog's own background reads the same variable. */
        :host([in-dialog]) ha-card {
            --ha-card-border-width: 0;
            --ha-card-box-shadow: none;
            --ha-card-background: transparent;
        }

        @media (hover: hover) {
            .close:hover {
                color: var(--primary-text-color);
                background: color-mix(in srgb, var(--secondary-text-color) 12%, transparent);
            }
            .tile[role="button"]:hover,
            button.row:hover::after {
                background: color-mix(in srgb, var(--secondary-text-color) 12%, transparent);
            }
        }
    `,
];
