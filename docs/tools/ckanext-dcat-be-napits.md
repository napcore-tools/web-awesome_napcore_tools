---
document: tool
title: CKAN mobilityDCAT-AP Extension (Belgian NAP)
description: CKAN extension that publishes a CKAN catalogue as mobilityDCAT-AP, built for the Belgian NAP transportdata.be
fullDescription: A CKAN extension, written for the Belgian National Access Point transportdata.be, that adds a mobilityDCAT-AP profile to ckanext-dcat. A CKAN portal with it installed publishes its catalogue as mobilityDCAT-AP in the common RDF formats.
categories:
  - metadata
  - converters
status: active
endorsed: false
license: AGPL-3.0
repository: https://github.com/belgium-its-steering-committee/ckanext-dcat-be-napits
website: null
documentation: null
demo: https://transportdata.be/catalog.ttl
developer: Belgian ITS Steering Committee
maintainedBy: Belgian ITS Steering Committee
technology: CKAN, ckanext-dcat, RDFLib
language: Python
type: CKAN Extension
standards:
  - mobilitydcat-ap
  - dcat-ap
  - rdf
tags:
  - mobilityDCAT-AP
  - CKAN
  - RDF
  - Metadata
  - National Access Point
  - Belgium
firstRelease: 2025-08-13
lastUpdated: 2026-08-12
---

## Overview

[CKAN](https://ckan.org/) is an open source data management system, widely used to publish open
data and its metadata. It is a general-purpose system: out of the box it knows nothing about
mobility data and has no DCAT support. The community extension
[ckanext-dcat](https://github.com/ckan/ckanext-dcat) adds DCAT and DCAT-AP.

This extension, whose package name is `ckanext-dcat-be-napits`, builds on ckanext-dcat and adds a
mobilityDCAT-AP profile. It was written for [transportdata.be](https://transportdata.be), the
Belgian National Access Point, which runs on CKAN through the
[app-transportdata](https://github.com/belgium-its-steering-committee/app-transportdata)
project. The NAP's catalogue feed at
[transportdata.be/catalog.ttl](https://transportdata.be/catalog.ttl) is produced by this
extension.

It is meant for operators of a CKAN-based NAP or data portal who want to publish their metadata
according to mobilityDCAT-AP, without writing an RDF export of their own.

## Features

- A DCAT profile, `euro_mobility_dcat_ap`, that serialises CKAN datasets, distributions and the
  catalogue as mobilityDCAT-AP, including the mobility theme, transport mode, network coverage,
  georeferencing method and the access properties of each distribution (mobility data standard,
  grammar, application layer protocol, communication method).
- A `dcat:CatalogRecord` for each dataset, which mobilityDCAT-AP makes mandatory.
- Output in the RDF formats that ckanext-dcat offers: Turtle, RDF/XML, Notation3 and JSON-LD.
- Parsing in the other direction, from mobilityDCAT-AP RDF into CKAN datasets, which ckanext-dcat
  uses when it harvests other catalogues.
- A compatibility layer that adapts the DCAT-AP 2 profile of ckanext-dcat to the custom data model
  of app-transportdata.

## Requirements and Limitations

- CKAN 2.11 is supported. CKAN 2.10 has not been tested, and 2.9 and earlier do not work.
- The extension currently needs a
  [fork of ckanext-dcat](https://github.com/belgium-its-steering-committee/ckanext-dcat), because
  upstream ckanext-dcat does not yet support `dcat:CatalogRecord`. A
  [pull request](https://github.com/ckan/ckanext-dcat/pull/353) proposes the feature upstream.
- Some metadata that mobilityDCAT-AP requires is not among CKAN's default fields, so
  transportdata.be adds custom fields. Other CKAN portals implement such fields in their own way,
  and may need to adapt the field mapping of the extension to their data model.

## Getting Started

1. Install ckanext-dcat (the fork above) and this extension in your CKAN environment, and enable
   the `dcat` and `dcat_be_napits` plugins.
2. Make the mobilityDCAT-AP profile the default, for example through the environment:

   ```
   CKANEXT__DCAT__RDF__PROFILES=euro_mobility_dcat_ap
   ```

3. Fetch the catalogue from the ckanext-dcat endpoints, such as `/catalog.ttl`.

The [README](https://github.com/belgium-its-steering-committee/ckanext-dcat-be-napits#readme)
describes the development setup inside app-transportdata and how to run the tests.

## Related Tools

- [mobilityDCAT-AP Generator Tool](/tools/mobilitydcat-generator) creates single metadata records
  through a form.
- [mobilityDCAT-AP SHACL Validator](/tools/mobilitydcat-ap-validator) checks the RDF that the
  extension publishes.
- [redpencil.io mobilityDCAT-AP Validator](/tools/redpencil-mobilitydcat-ap-validator) checks a
  published catalogue feed, such as transportdata.be/catalog.ttl, from its URL.

<ToolMetadata />
