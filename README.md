# THL disease statistics for Home Assistant

Home Assistant integration for the weekly infectious disease numbers published by the Finnish Institute for Health and
Welfare (THL).

[![GitHub Release][releases-shield]][releases] [![GitHub Release Date][release-date-shield]][releases] [![Downloads][downloads-shield]][releases] [![Marketplace][marketplace-shield]][marketplace] [![License][license-shield]](LICENSE)

<img src="https://raw.githubusercontent.com/jesmak/thl/main/docs/images/dashboard-light.png#gh-light-mode-only" width="1000" alt="A dashboard with four maps of Finland's wellbeing services counties in February, coloured by incidence, one each for COVID-19, influenza, flu-like illness visits and norovirus, each with Pirkanmaa's figures and its trend over a year">
<img src="https://raw.githubusercontent.com/jesmak/thl/main/docs/images/dashboard-dark.png#gh-dark-mode-only" width="1000" alt="A dashboard with four maps of Finland's wellbeing services counties in February, coloured by incidence, one each for COVID-19, influenza, flu-like illness visits and norovirus, each with Pirkanmaa's figures and its trend over a year">

The data in the picture is made up.

## What is it?

A custom component that follows the weekly numbers of infectious diseases from the open data of the Finnish Institute
for Health and Welfare (THL). Each disease is added separately, and gets sensors for its cases and its incidence per
100 000 people, in the whole country and in every wellbeing services county.

It can also follow **flu-like illness visits** in primary care, the share of all visits made for influenza-like
illness, in the whole country and in every county. These show a flu season starting before the lab-confirmed cases do.

Sensors get the past year written into their statistics, so graphs have a history from the start, and the statistics
follow the figures THL corrects later.

The numbers can be shown with the [THL card](#thl-card) that comes with the integration, which draws them on a map of
Finland.

## Installation

### With the Marketplace

1. Open Settings › Marketplace and search for THL disease statistics
2. Open it and choose Install
3. Restart Home Assistant
4. Add the integration in Settings › Devices & services, and choose a disease

### Manual

1. Download the source code from the latest release
2. Copy the `custom_components/thl` folder to your Home Assistant installation's `config/custom_components` folder
3. Restart Home Assistant
4. Add the integration in Settings › Devices & services, and choose a disease

## Settings

Adding the integration takes two steps: first the language, then the first disease from the list THL reports. Every
further disease is added from the integration page with **Add disease**, whose list leaves out the diseases already
being followed. The flu-like illness visits are added from the same page with **Add flu-like illness visits**.

To change the language later, choose **Reconfigure** from the integration's menu. Everything being followed is
renamed in the new language, and so are the areas in the sensor attributes. The ids in the attributes never change.

| Name     | Type | Description                                              | Default                   |
| -------- | ---- | -------------------------------------------------------- | ------------------------- |
| Language | enum | The language of the disease and area names: `fi` or `en` | Home Assistant's language |
| Disease  | enum | One of the diseases THL reports weekly                   |                           |

## Sensors

THL publishes a week's numbers during the following week, so every sensor shows the newest week that has numbers in
it, up to four weeks back. Its `last_week` attribute tells which week that is. The flu-like illness visits skip a week
that THL has listed but not yet filled in. A sensor is unavailable while THL can't be reached, or when none of the last
four weeks has numbers.

### A disease

Each disease is a device named after it, such as **THL Influenssa**, with these sensors:

| Sensor                                       | State                                  | Example                                            |
| -------------------------------------------- | -------------------------------------- | -------------------------------------------------- |
| The disease                                  | Cases in the whole country             | `sensor.thl_influenssa`                            |
| Incidence                                    | Cases per 100 000 in the whole country | `sensor.thl_influenssa_ilmaantuvuus`               |
| One per wellbeing services county            | Cases in the county                    | `sensor.thl_influenssa_etela_karjala`              |
| One per wellbeing services county, incidence | Cases per 100 000 in the county        | `sensor.thl_influenssa_etela_karjala_ilmaantuvuus` |

Incidence is what makes the counties comparable: a large county has more cases simply because more people live there.

The whole country's cases sensor carries every area in its `values` attribute, which is what the THL card reads:

| Key                       | Description                                    |
| ------------------------- | ---------------------------------------------- |
| `name`                    | The area's name in the chosen language         |
| `area_id`                 | The area's id, `finland` for the whole country |
| `amount_last_week`        | Cases last week                                |
| `amount_two_weeks_ago`    | Cases the week before                          |
| `change_in_numbers`       | The difference between the two weeks           |
| `change_percentage`       | The difference as a percentage                 |
| `incidence_last_week`     | Cases per 100 000 last week                    |
| `incidence_two_weeks_ago` | Cases per 100 000 the week before              |
| `entity_id`               | The area's cases sensor                        |
| `incidence_entity_id`     | The area's incidence sensor                    |

The figures of the week before are missing when THL hasn't published it. The `values` attribute isn't stored in the
recorder, but each area's own sensors are.

### Flu-like illness visits

A device named **THL Influenssankaltaiset käynnit** (or **THL Flu-like illness visits**), with a sensor for the
whole country and one per county. The state is the percentage of all primary care visits that were made for
influenza-like illness. It is a small number outside the flu season: around 0.01 %.

The whole country's sensor carries the name of the visits in its `disease_name` attribute, as a disease's does, which
is what the THL card shows as its title, and every area in its `values` attribute:

| Key                    | Description                                       |
| ---------------------- | ------------------------------------------------- |
| `name`, `area_id`      | As for a disease                                  |
| `share_last_week`      | The share of flu-like illness visits last week, % |
| `share_two_weeks_ago`  | The same the week before                          |
| `visits_last_week`     | Visits for flu-like illness last week             |
| `all_visits_last_week` | All primary care visits last week                 |
| `entity_id`            | The area's sensor                                 |

### The history

When a sensor is added, the past year is written into its statistics, a year and a week to be exact, so the same week a
year ago is there too. Each week's figure is placed in the week after it, which is when the sensor shows it.

THL fills in a week's numbers during the weeks after it, so a figure the sensor showed may be corrected later. The
statistics follow THL. At every start, and whenever THL changes a figure, each week of the past year is given the figure
THL has for it now. A week without statistics gets one row at its start, and in a week the recorder kept, every hour it
recorded is given the figure, including the hours when the sensor still showed the week before. Hours the recorder
didn't keep, such as while THL couldn't be reached, stay empty. A sensor enabled later gets its past when it is added.

A graph therefore shows each week about a week after the week it describes. The shape of the curve is the same.

## THL card

<p>
<img src="https://raw.githubusercontent.com/jesmak/thl/main/docs/images/thl-card-country-light.png#gh-light-mode-only" width="400" alt="Influenza in the whole country, with its incidence, its cases and the incidence a year ago in three tiles, a map of the wellbeing services counties coloured by incidence and labelled with cases, the capital region enlarged beside it, and the incidence over a year">
<img src="https://raw.githubusercontent.com/jesmak/thl/main/docs/images/thl-card-country-dark.png#gh-dark-mode-only" width="400" alt="Influenza in the whole country, with its incidence, its cases and the incidence a year ago in three tiles, a map of the wellbeing services counties coloured by incidence and labelled with cases, the capital region enlarged beside it, and the incidence over a year">
<img src="https://raw.githubusercontent.com/jesmak/thl/main/docs/images/thl-card-county-light.png#gh-light-mode-only" width="400" alt="Buttons for influenza and norovirus over the figures, the map coloured by the change from the week before with Pirkanmaa chosen and outlined, and its incidence over a year beside the whole country's dashed line">
<img src="https://raw.githubusercontent.com/jesmak/thl/main/docs/images/thl-card-county-dark.png#gh-dark-mode-only" width="400" alt="Buttons for influenza and norovirus over the figures, the map coloured by the change from the week before with Pirkanmaa chosen and outlined, and its incidence over a year beside the whole country's dashed line">
</p>

The integration comes with a dashboard card that draws a disease, or the flu-like illness visits, on a map of the
wellbeing services counties. Each county is coloured by how it compares with the whole country, or by how its cases
changed from the week before. Clicking a county shows its own figures and trend.

One card can switch between several diseases, or list them with a row for each.

The integration serves the card itself and adds it to the dashboards' resources when it starts, so the card is always
the integration's own version. With the resources set in YAML (`resource_mode: yaml`), it can't add or update
itself, and the log says which line to add, change or remove.

### Card options

The card has a visual editor with every option. Add the card from the card picker and choose the disease.

| Name                | Type           | Description                                                                                                                                                     | Default           |
| ------------------- | -------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------- |
| `type`              | string         | `custom:thl-card`                                                                                                                                               | required          |
| `entity`            | string or list | The whole country's sensor of a disease, or of the flu-like illness visits, or a list of them                                                                   | required          |
| `layout`            | string         | `full` shows one disease with its map, `list` every disease on a row of its own                                                                                 | `full`            |
| `title`             | string         | The card's title. Left out, it is the name of the disease, or in the list the name of the area. If it is a space, the area and the week take the title's place  |                   |
| `icon`              | string         | An icon before the title, such as `mdi:virus`                                                                                                                   |                   |
| `default_area`      | string         | The `area_id` of a county chosen whenever the card loads, such as `pirkanmaan_hyvinvointialue`. In the list, the area whose figures it shows                    | the whole country |
| `color_by`          | string         | `level` compares each county with the whole country, `change` with its own week before                                                                          | `level`           |
| `show_key`          | boolean        | The key to the colours beside the map                                                                                                                           | `true`            |
| `show_inset`        | boolean        | The capital region drawn again larger beside the map                                                                                                            | `true`            |
| `show_trend`        | boolean        | The trend over a year under the map                                                                                                                             | `true`            |
| `map_rows`          | number         | The height of the map in a sections view's rows, from 4 to 10                                                                                                   | `5`               |
| `tap_action`        | action         | What a tap on a figure does, as a [Home Assistant action](https://www.home-assistant.io/dashboards/actions/). By default it opens the sensor the figure is from | `more-info`       |
| `hold_action`       | action         | The same for a hold                                                                                                                                             |                   |
| `double_tap_action` | action         | The same for a double tap                                                                                                                                       |                   |

### The figures

Three tiles show the chosen area's figures for the newest week.

- The incidence per 100 000 people, or for the flu-like illness visits their share of all primary care visits
- The cases, or the visits, with the change from the week before. A dash means there were none to compare with
- The incidence or the share in the same week a year ago, when Home Assistant's statistics reach that far

The area and the week are under the title. A wellbeing services county's name is shortened there to fit, and the whole
name is in a tooltip.

### The map

Each county is coloured, and its cases, or for the flu-like illness visits the visits, are written on it. A number that
doesn't fit inside its county is left out, and so is a zero. Pointing at a county with a mouse shows its name and
figures. Clicking it chooses it and outlines it, and clicking it again goes back to the whole country. The counties can
also be chosen from the keyboard, with Tab and Enter.

The counties of the capital region are a few pixels each on the map. They are drawn again larger beside it, with a dashed
frame on the map around what is enlarged, and can be chosen there. Only a zero is left out of the numbers there, so a
long one may reach over its county's border.

### The colours

By default a county is coloured by its incidence, or its share of flu-like illness visits, compared with the whole
country's. There are five steps of one ramp, from the faintest for the lowest to the strongest for the highest.

| Step    | What it means                                  |
| ------- | ---------------------------------------------- |
| Grey    | No cases at all                                |
| Lowest  | Less than half the whole country's level       |
| Low     | Less than 0.8 times the whole country's level  |
| Middle  | About the same as the whole country            |
| High    | More than 1.25 times the whole country's level |
| Highest | More than twice the whole country's level      |

With `color_by: change` a county is coloured by how its cases, or its share of flu-like illness visits, changed from the
week before.

| Colour       | What it means                                         |
| ------------ | ----------------------------------------------------- |
| Faint grey   | No cases in either week                               |
| Blue         | Fell by more than 40%                                 |
| Light blue   | Fell by more than 10%                                 |
| Grey         | Little change either way, or no cases to compare with |
| Light orange | Rose by more than 10%                                 |
| Orange       | Rose by more than 40%                                 |

The key beside the map gives the limits as this week's actual figures. A county the sensor carries no numbers for is
almost transparent.

### The trend

The trend is the incidence, or the share of flu-like illness visits, over the past year, whichever way the map is
coloured. It is drawn from the statistics the integration keeps for each area's sensor. A chosen county's line has the
whole country's beside it, dashed. Pointing at the trend, tapping it or moving along it with the arrow keys shows a
week and its figures, each named by the week the figure is from.

### Several diseases

Given a list of sensors, the card shows buttons to switch between them, on one line that scrolls sideways when they
don't fit. The first is shown when the card loads, and the chosen county stays chosen when switching.

With `layout: list` each disease has a row instead, with its cases, the change from the week before, its trend and its
incidence. The dot is the colour the area has on the map, and is left out when the whole country would be compared with
itself. A disease whose newest week is older than the others' says which week it is from. Clicking a row opens the
disease's map and figures over the dashboard.

<p>
<img src="https://raw.githubusercontent.com/jesmak/thl/main/docs/images/thl-card-list-light.png#gh-light-mode-only" width="493" alt="A list of influenza, flu-like illness visits, COVID-19 and norovirus in Pirkanmaa, each on a row with its cases, the change from the week before, a small trend line and its incidence">
<img src="https://raw.githubusercontent.com/jesmak/thl/main/docs/images/thl-card-list-dark.png#gh-dark-mode-only" width="493" alt="A list of influenza, flu-like illness visits, COVID-19 and norovirus in Pirkanmaa, each on a row with its cases, the change from the week before, a small trend line and its incidence">
</p>

### Sizes

The card's height follows from its options and is always whole rows of a sections view. With one disease it is 9 rows.
The buttons of several diseases add one, `show_trend: false` takes away two, and `map_rows` changes the map's part of 5.
The list has one row for its title and one for each disease.

In a sections view the card is the section's full width by default, and can be made as narrow as 9 columns. On a card
narrower than about 320 pixels, the key to the colours is east of the map instead of on the sea west of it.

## Examples

### The diseases on maps

The [THL card](#thl-card) draws a disease on a map of the counties. The dashboard in the picture above has one card
for each disease, all opening on the same county:

```yaml
type: custom:thl-card
entity: sensor.thl_influenssa
default_area: pirkanmaan_hyvinvointialue
```

The flu-like illness visits take the same card, with `entity: sensor.thl_influenssankaltaiset_kaynnit`.

Three diseases to switch between, coloured by change, with a county chosen when the card loads:

```yaml
type: custom:thl-card
entity:
  - sensor.thl_influenssa
  - sensor.thl_koronavirus_sars_cov_2
  - sensor.thl_norovirus
color_by: change
default_area: pirkanmaan_hyvinvointialue
```

The same diseases as a list:

```yaml
type: custom:thl-card
layout: list
entity:
  - sensor.thl_influenssa
  - sensor.thl_koronavirus_sars_cov_2
  - sensor.thl_norovirus
default_area: pirkanmaan_hyvinvointialue
```

## Upgrading from 2.x

The sensors, their history and the integration's settings carry over. Only the card changed. A card with an option that
is gone shows an error that names it until it is removed.

- **`map_width`** is gone. The map's height is set in rows with `map_rows`, and its width follows.
- **`height_mode`, `height`, `max_height` and `row_step`** are gone. The card's height follows from its options, as
  [Sizes](#sizes) says. Rows set for the card in the layout tab no longer change it.

## Upgrading from the separate THL card

The THL card used to be a repository of its own, THL card. It now comes with the integration, and the separate
repository has been removed. If you installed it, remove it in the Marketplace, and check that its resource
(`/local/community/thl-card/…`) is gone from Settings › Dashboards › Resources. Until it is, the log warns about it at every
start. Your dashboards need no changes, as the card's type stays `custom:thl-card`.

## Upgrading from 1.x

Nothing needs to be done. Versions before 2.0 made a separate integration entry for each disease. On the first start
they are merged into one entry with a disease inside it for each. Entity IDs and unique IDs stay as they were, so
history, statistics, dashboards, automations and the THL card keep working. The language of the merged entry is the one
most of the old entries used.

The county, incidence and flu-like illness sensors are new, and appear with a year of history. The disease sensors
that already existed keep the history they have, with THL's current figures in its past year.

## Data

The data comes from [THL's open data](https://thl.fi/en/statistics-and-data/data-and-services/open-data) under the
[Creative Commons Attribution 4.0](https://creativecommons.org/licenses/by/4.0/) licence. The disease numbers come
from the infectious diseases register, and the primary care visits from the primary health care register (Avohilmo).
Every entity credits THL in its attribution.

This is an unofficial integration. It isn't made, endorsed or supported by THL, and has no connection to it. The icon
is THL's logo, used only to show where the data comes from.

The THL card's map of the wellbeing services counties is adapted from
[Hyvinvointialueet.svg](https://commons.wikimedia.org/wiki/File:Hyvinvointialueet.svg) by Fenn-O-maniC on Wikimedia
Commons, licensed under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). The adapted map in
`frontend/src/map/counties.ts` is licensed under CC BY-SA 4.0 as well, see [LICENSE-map](LICENSE-map).

The newest weeks are read every half hour. The names of the diseases and areas are kept for half an hour and shared
by every disease.

## Translating

The texts are in `custom_components/thl/translations/`, one JSON file per language, such as `en.json` and `fi.json`.
To add a language, copy `en.json` to the new language's code and translate the values. The names of the diseases and
areas come from THL in Finnish or English.

The THL card's texts are in `frontend/src/localize/languages/`, in the same way. The card finds a new file by itself
and uses it when Home Assistant is set to that language. A text left out falls back to English. A file may name a
region, such as `pt-br.json`. It is used for `pt-BR`, falling back to a file for the language alone (`pt.json`), and
then to English.

## Development

Requires the Python that the current Home Assistant release needs, 3.14 at the moment.

```
python3.14 -m venv .venv
.venv/bin/pip install -r requirements_test.txt
.venv/bin/pytest
.venv/bin/ruff check .
.venv/bin/ruff format --check .
```

The tests run on made-up data, without network access.

The THL card is in `frontend/` and requires Node 22.13 or newer:

```
cd frontend
npm install
npm run check
```

`npm run check` typechecks, lints, checks formatting, runs the tests and builds `custom_components/thl/www/thl-card.js`,
which is the file the integration serves and is committed to the repository. The card carries the integration's version
from `manifest.json`. To have git refuse a commit whose built card doesn't match `frontend/`, run
`git config core.hooksPath .githooks` once.

| Path                           | What it contains                                                              |
| ------------------------------ | ----------------------------------------------------------------------------- |
| `__init__.py`                  | Setup, and the shared dimensions                                              |
| `migration.py`                 | Merging the entries of 1.x into one                                           |
| `config_flow.py`               | The language, a subentry per disease, and one for the flu-like illness visits |
| `api.py`                       | THL's service, and one shared copy of each dimensions file                    |
| `statistics.py`                | Reading the dimensions and data files                                         |
| `coordinator.py`               | Fetching the newest weeks with figures every half hour                        |
| `sensor.py`                    | The sensors                                                                   |
| `history.py`                   | Keeping THL's figure for each past week in the statistics of the sensors      |
| `translations/<language>.json` | Home Assistant UI texts                                                       |
| `card.py`, `www/`              | Serving the THL card and adding it to the dashboards' resources               |
| `frontend/`                    | The THL card's source, tests and build                                        |

## Contributing

Pull requests are welcome. Open them against the `dev` branch, where the work for the next release is collected.
`main` holds the latest release and moves only when a new one is made, so this README always describes the released
version.

## Support

Hey dude! Help me out for a couple of :beers: or a :coffee:!

[![coffee](https://www.buymeacoffee.com/assets/img/custom_images/black_img.png)](https://www.buymeacoffee.com/jesmak)

## Thanks

To Fenn-O-maniC for the map of the wellbeing services counties that the THL card draws.

## License

MIT, see [LICENSE](LICENSE). The THL card's map is CC BY-SA 4.0, see [LICENSE-map](LICENSE-map). The data is THL's,
under CC BY 4.0.

[releases-shield]: https://img.shields.io/github/release/jesmak/thl.svg?style=for-the-badge
[release-date-shield]: https://img.shields.io/github/release-date/jesmak/thl?style=for-the-badge
[releases]: https://github.com/jesmak/thl/releases
[downloads-shield]: https://img.shields.io/github/downloads/jesmak/thl/total.svg?style=for-the-badge
[marketplace-shield]: https://img.shields.io/badge/Marketplace-Default-green.svg?style=for-the-badge
[marketplace]: https://my.home-assistant.io/redirect/marketplace_repository/?owner=jesmak&repository=thl&category=integration
[license-shield]: https://img.shields.io/github/license/jesmak/thl.svg?style=for-the-badge
