---
document: tool
title: mobilityDCAT-AP Generator Tool
description: Form-based web interface for generating RDF metadata according to mobilityDCAT-AP
fullDescription: A web form that produces mobilityDCAT-AP metadata for one dataset as a Turtle file, following the minimum profile of the specification. It is meant for learning and testing how mobility data is described.
categories:
  - metadata
  - development
status: active
endorsed: true
license: Apache-2.0
repository: https://github.com/mobilityDCAT-AP/mobilitydcatap-ui
website: https://mobilitydcat-ap.github.io/mobilitydcatap-ui/
documentation: null
demo: null
developer: Cefriel
technology: Vue.js, rapid-triples, Docker
language: JavaScript, Vue
type: Web Application, Generator
maintainedBy: NAPCORE Metadata Working Group
standards:
  - mobilitydcat-ap
  - dcat-ap
  - rdf
tags:
  - mobilityDCAT-AP
  - RDF
  - Metadata
  - Generator
  - Form
lastUpdated: 2024-12-05
---

## Overview

The generator is a web form that produces [mobilityDCAT-AP](/tools/mobilitydcat-ap-specification)
metadata without writing RDF by hand. From the answers it builds a catalogue with one dataset,
its distribution and the catalogue record, following the minimum profile of the specification,
and offers the result as a Turtle file to download.

It is meant for learning and testing: trying out how a dataset is described in
mobilityDCAT-AP before building the metadata into a portal. Check the result with the
[mobilityDCAT-AP SHACL Validator](/tools/mobilitydcat-ap-validator).

## Using It

Open the [hosted form](https://mobilitydcat-ap.github.io/mobilitydcatap-ui/), fill it in and
download the Turtle file; nothing needs to be installed. The
[README](https://github.com/mobilityDCAT-AP/mobilitydcatap-ui#readme) describes how to build and
run it locally with Docker.

The form was developed by Cefriel with its
[rapid-triples](https://github.com/cefriel/rapid-triples) framework.

<ToolMetadata />
