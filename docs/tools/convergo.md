---
document: tool
title: Convergo
description: Converts GTFS to NeTEx and GTFS-RT to SIRI through a REST API, targeting the Italian profiles
fullDescription: Converts GTFS to NeTEx and GTFS-RT to SIRI (Italian profiles) through a REST API. The mapping rules are templates kept apart from the code, so they can be adapted to other NeTEx and SIRI profiles.
categories:
  - converters
status: active
endorsed: false
license: EUPL-1.2
repository: https://github.com/cefriel/convergo
website: null
documentation: null
demo: null
developer: Cefriel
maintainedBy: Cefriel
technology: Chimera, Apache Camel, Apache Velocity, Docker
language: Java
type: API Service
standards:
  - gtfs
  - gtfs-realtime
  - netex
  - siri
  - transmodel
tags:
  - Converter
  - Italian Profile
  - REST API
  - Docker
firstRelease: 2025-10-22
lastUpdated: 2025-10-23
---

## Overview

Convergo converts static GTFS feeds to NeTEx and GTFS-RT feeds to SIRI, following the Italian
profiles of [NeTEx](https://github.com/5Tsrl/netex-italian-profile) and
[SIRI](https://github.com/5Tsrl/siri-italian-profile). It was tested with data from Italian
transport operators in the
[OTP-Italy](https://pretalx.com/open-data-hub-day-2025/talk/8AMFQP) project.

It is built on [Chimera](https://github.com/cefriel/chimera), Cefriel's conversion framework
based on Apache Camel. The mapping rules are [Apache Velocity](https://velocity.apache.org/)
templates kept apart from the code, so they can be changed for another NeTEx or SIRI profile or
extended to GTFS fields that are not handled yet.

## Conversions

GTFS to NeTEx runs asynchronously, as large feeds take long: one API call uploads the feed and
starts the job, a second returns its status and then a zip file with the NeTEx data, as a single
file or split by frame type or by line. It reads the core GTFS files, pathways and GTFS Fares v1
([full list](https://github.com/cefriel/convergo#usage-notes)), and covers levels 1, 2, 3 and 5
of the Italian NeTEx profile.

GTFS-RT to SIRI runs synchronously, with one endpoint per SIRI service. The output can be
enriched with the static GTFS data of the same feed, at the cost of higher latency.

| GTFS-RT message | SIRI service             |
| --------------- | ------------------------ |
| TripUpdate      | Estimated Timetable (ET) |
| VehiclePosition | Vehicle Monitoring (VM)  |
| Alert           | Situation Exchange (SX)  |

## Running Convergo

A Docker image is published as `ghcr.io/cefriel/convergo`, with a `docker-compose.yaml` in the
repository; the JAR needs JDK 17 or later. The API is described in
[api_doc.yml](https://github.com/cefriel/convergo/blob/main/api_doc.yml).

Each operator needs a configuration file, `config/map_<feed_id>.txt`, shared by its GTFS and
GTFS-RT feeds so the identifiers match.
[CONFIG.md](https://github.com/cefriel/convergo/blob/main/config/CONFIG.md) describes the format,
and the repository includes an example for Gruppo Torinese Trasporti (Turin). Plan for 8 GB of
RAM, 16 to 32 GB for large GTFS feeds.

Convergo handles only fields defined in the GTFS reference, so check the feeds first with the
[MobilityData GTFS Validator](https://github.com/MobilityData/gtfs-validator) and
[GTFS Realtime Validator](https://github.com/MobilityData/gtfs-realtime-validator).

## Contributing

Pull requests are welcome on GitHub after signing Cefriel's
[Contributor License Agreement](https://github.com/cefriel/contributing/blob/main/contributor-license-agreement.pdf).

<ToolMetadata />
