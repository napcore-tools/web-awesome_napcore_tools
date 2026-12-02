---
document: tool
title: mobilityDCAT-AP Specification
description: NAPCORE's metadata specification for mobility data portals, a mobility extension of DCAT-AP
fullDescription: The specification that National Access Points and other mobility data portals use to describe their catalogues and datasets in a common, machine-readable way. It extends DCAT-AP with mobility-specific properties and controlled vocabularies, and is published by NAPCORE as a Recommendation.
categories:
  - references
  - metadata
status: active
maturity: stable
endorsed: true
license: CC-BY-4.0
repository: https://github.com/mobilityDCAT-AP/mobilityDCAT-AP
website: https://w3id.org/mobilitydcat-ap
documentation: null
demo: null
developer: NAPCORE
maintainedBy: NAPCORE Metadata Working Group (Task 4.4)
technology: RDF, SHACL
language: Turtle, RDF/XML, JSON-LD, N-Triples
type: Standard
standards:
  - mobilitydcat-ap
  - dcat-ap
  - shacl
  - rdf
tags:
  - Metadata
  - Specification
  - NAP
  - Controlled Vocabularies
firstRelease: 2023-10-16
lastUpdated: 2026-10-19
---

## Overview

mobilityDCAT-AP describes mobility data catalogues, their datasets and the distributions of
those datasets. It builds on DCAT-AP 3.0.1, reuses classes from GeoDCAT-AP 3.0.0, and adds
mobility-specific properties: a dataset's mobility theme, transport mode, network coverage
and georeferencing method, and a distribution's mobility data standard, application layer
protocol and communication method.

The requirements behind the specification and its design are described in the paper
[mobilityDCAT-AP: a Metadata Specification for Enhanced Cross-border Mobility Data Sharing](https://arxiv.org/abs/2503.11535)
(2025).

## What the Specification Includes

The [published releases](https://w3id.org/mobilitydcat-ap/releases/) contain, besides the
classes and properties:

- the controlled vocabularies the specification defines, such as mobility theme, transport
  mode and mobility data standard
- a minimum profile
- example records and serialisations in Turtle, RDF/XML, JSON-LD and N-Triples
- SHACL shapes with guidance on validating against them
- a migration guide from the previous release

Working drafts of the next release are published at
[w3id.org/mobilitydcat-ap/drafts/latest](https://w3id.org/mobilitydcat-ap/drafts/latest/).

## Taking Part

Problems and proposals are raised as
[issues on GitHub](https://github.com/mobilityDCAT-AP/mobilityDCAT-AP/issues), and the
[wiki](https://github.com/mobilityDCAT-AP/mobilityDCAT-AP/wiki) holds the implementation
guidelines. The specification is maintained and governed by the NAPCORE Metadata Working
Group.

Tools that generate, validate and publish mobilityDCAT-AP metadata are listed on the
[mobilityDCAT-AP standard page](/standards/mobilitydcat-ap).

---

<ToolMetadata />
