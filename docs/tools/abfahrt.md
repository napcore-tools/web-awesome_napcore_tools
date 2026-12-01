---
document: tool
title: Abfahrt!
description: Commercial REST API with a free tier for public transport departures across Europe
fullDescription: A commercial REST API, with a free tier, that collects public transport departures from operator interfaces and open data feeds in 28 European countries and returns them in one JSON format.
categories:
  - data-aggregators
status: active
endorsed: false
license: Proprietary (free tier available)
repository: null
website: https://www.abfahrt.now/
documentation: https://www.abfahrt.now/docs/
demo: https://www.abfahrt.now/#playground
developer: Riles Tech UG
maintainedBy: Riles Tech UG
technology: REST, OpenAPI
language: null
type: API Service
standards:
  - gtfs
  - gtfs-realtime
  - siri
tags:
  - Departures
  - Real-time
  - Aggregator
  - Commercial
  - TRIAS
---

## Overview

Abfahrt! is a hosted API for public transport departures. An application sends a pair of
coordinates; the service works out which region they are in, queries the data sources for
that region, and returns the departures from nearby stops in one JSON format. The caller
does not need to know which operator or interface the data comes from.

It is a proprietary service run by Riles Tech UG in Berlin. The source code is not published,
and an API key is required. The provider states coverage of 28 European countries, nationwide in
some and only in a few cities in others; the [coverage list](https://www.abfahrt.now/#coverage)
gives the details.

## Data Sources

The service reads data in several formats. The
[attributions page](https://www.abfahrt.now/attributions/) lists every provider and the
licence of its data.

| Format                  | Examples of sources                                                        |
| ----------------------- | -------------------------------------------------------------------------- |
| GTFS and GTFS Realtime  | NTA (Ireland); GTFS timetables as a fallback for failing sources           |
| SIRI                    | Traveline NextBuses (United Kingdom), Stop Monitoring                      |
| TRIAS                   | VRR, NVBW and VVO (Germany)                                                |
| HAFAS and EFA           | Regional transport associations in Germany                                 |
| National stop registers | NaPTAN (United Kingdom, Ireland), DELFI ZHV (Germany), DIDOK (Switzerland) |

Some of the data comes from National Access Points, for example the Slovenian timetables
from [nap.si](https://nap.si).

## API

Abfahrt! is a REST API described in an
[OpenAPI specification](https://www.abfahrt.now/openapi.yaml). It returns the departures near a
location, with delays and cancellations, and in some countries journeys between two locations;
the [documentation](https://www.abfahrt.now/docs/) lists them.

::: warning The output is not a European standard
Abfahrt! reads standard formats, but it returns its own JSON format. It does not provide
GTFS, SIRI or NeTEx output.
:::

## Access and Terms

The free tier allows 100 requests a day, which is enough to poll one location about every 15
minutes. The API key is requested by email. Higher limits need a paid plan.

The [terms of service](https://www.abfahrt.now/terms/) set these conditions, among others:

- API data must not be resold, redistributed or sublicensed in raw form, or downloaded in bulk.
- The service is provided as is, without an availability guarantee.

Where a data source requires attribution, the response has an `attribution` field. The API
documentation asks for its text to be shown unchanged on any screen that shows the data.

For an open-source journey planning service built on open feeds, see
[Transitous](/tools/transitous).

<ToolMetadata />
