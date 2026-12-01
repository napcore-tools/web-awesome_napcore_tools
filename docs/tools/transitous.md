---
document: tool
title: Transitous
description: Community-run international public transport routing service built on open data and MOTIS
fullDescription: A community-run, provider-neutral international public transport routing service. Volunteers maintain a catalogue of open timetable, real-time and shared mobility feeds, which a hosted MOTIS instance serves through a free API for open-source applications.
categories:
  - route-planners
  - data-aggregators
status: active
endorsed: false
license: AGPL-3.0-or-later
repository: https://github.com/public-transport/transitous
website: https://transitous.org/
documentation: https://transitous.org/doc/
demo: https://api.transitous.org/
developer: Transitous contributors
maintainedBy: Transitous contributors
technology: MOTIS
language: Python, Lua
type:
  - API Service
  - Web Application
standards:
  - gtfs
  - gtfs-realtime
  - netex
  - siri
  - gbfs
  - osm
tags:
  - Journey Planner
  - Intermodal
  - Real-time
  - Open Data
  - Crowd-sourced
lastUpdated: 2026-12-01
---

## Overview

Transitous is a public transport routing service run by a community of volunteers. It
collects openly available feeds from many countries, imports them daily into a hosted
[MOTIS](/tools/motis) instance, and offers the result as one journey planner that does not
stop at borders. It is free to use and independent of any transport operator.

The project has two parts that are useful separately:

- a catalogue of feeds, kept in the project's Git repository as one JSON file per country or
  subdivision and maintained through pull requests;
- a public routing service, with a web map and an API, that runs on that catalogue.

MOTIS is the routing engine; Transitous supplies the data, the import pipeline and the
hosting. To run a routing engine on your own data, see [MOTIS](/tools/motis).

Transitous consumes the data that National Access Points publish, and its documentation names
them as a source of timetables. It asks of a timetable feed a stable URL, as updates are
fetched daily, and ideally data for several months ahead.

## Supported Data

| Data             | Format        | Notes                                                        |
| ---------------- | ------------- | ------------------------------------------------------------ |
| Timetables       | GTFS          | The format of nearly all the feeds                           |
| Timetables       | NeTEx         | Supported, but a new feed may need changes to the software   |
| Real-time        | GTFS Realtime | Trip Updates and Service Alerts                              |
| Real-time        | SIRI          | Estimated Timetable (ET) and Situation Exchange (SX)         |
| Shared mobility  | GBFS          | Vehicle types, locations and current availability            |
| On-demand        | GTFS-Flex     | Imported without the usual GTFS clean-up step                |
| Streets and maps | OpenStreetMap | Street routing, geocoding, map tiles, stop and line metadata |

Timetables are checked for updates daily, and real-time feeds are polled once a minute. Most
feeds are GTFS and GTFS Realtime; SIRI and NeTEx are used for a few European feeds. A real-time
feed normally works only with the timetable feed it was made for, so a single operator's
real-time data usually cannot be combined with a national aggregated timetable.

## Using the API

The service provides the MOTIS 2 API at `https://api.transitous.org/api/`. The
[API page](https://transitous.org/api/) links to the endpoint reference and to client
libraries for C++, JavaScript, Rust, Perl and Kotlin.

::: warning Usage policy
The API is for open-source, non-commercial projects that are light on resources, on a
best-effort basis. Send a `User-Agent` header with a contact, credit the
[data sources](https://transitous.org/sources/), and ask the project before sending many
requests. Read the [full policy](https://transitous.org/api/) before building on the API.
:::

Applications that use Transitous include KDE Itinerary, GNOME Maps, Träwelling and travelynx;
the [project website](https://transitous.org/) has the full list.

## Adding a Feed

1. Find or create the region's file in
   [`feeds/`](https://github.com/public-transport/transitous/tree/main/feeds). Files are named
   after ISO 3166-1 country or ISO 3166-2 subdivision codes.
2. Add the feed, either by its identifier in the Mobility Database or Transitland, or by a
   direct URL with its licence.
3. Open a pull request. Fetching the feed is tested automatically.

The [documentation](https://transitous.org/doc/#adding-a-region) describes all options, and
how to run a local instance.

## Licensing

The code is licensed under AGPL-3.0-or-later and the feed catalogue files under CC0-1.0. The
transport data itself is not covered by either: each feed keeps its publisher's licence,
listed on the [sources page](https://transitous.org/sources/).

## Community

Matrix: [#transitous:matrix.spline.de](https://matrix.to/#/#transitous:matrix.spline.de);
Mastodon: [@transitous@en.osm.town](https://en.osm.town/@transitous).

<ToolMetadata />
