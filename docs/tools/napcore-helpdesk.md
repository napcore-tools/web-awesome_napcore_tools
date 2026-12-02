---
document: tool
title: NAPCORE Helpdesk
description: AI helpdesk that answers questions about Transmodel, NeTEx, SIRI, OpRa and the EU legislation on their data, citing its sources
fullDescription: A question-and-answer service for implementers of the European public transport data standards. It answers from an approved FAQ first, otherwise from the standards and the EU legislation themselves, and cites the passages it used.
categories:
  - references
status: active
maturity: beta
endorsed: true
license: AGPL-3.0-only
repository: https://github.com/UM-KGPI/NapcoreHelpdesk
website: https://kgpi.fgpa.um.si/napcore-helpdesk/
documentation: null
demo: null
developer: University of Maribor (FGPA, KGPI)
maintainedBy: University of Maribor (FGPA, KGPI)
mainContributor: Andrej Tibaut, Sara Guerra de Oliveira
technology: Django, React, PostgreSQL (pgvector), GraphDB
language: Python, TypeScript
type: Web Application
standards:
  - transmodel
  - netex
  - siri
  - datex-ii
  - mobilitydcat-ap
tags:
  - AI
  - Helpdesk
  - OpRa
  - TN-ITS
  - INSPIRE
  - EU Legislation
lastUpdated: 2026-11-28
---

## Overview

NAPCORE Helpdesk answers questions about the European public transport data standards, asked in
your own words, for example "How is a journey departure time represented in NeTEx XML?". It is
run by the Chair of Construction and Transportation Informatics (KGPI) of the University of
Maribor, as part of NAPCORE Task 4.3 Multimodal standards.

The service is a pilot and its version is below 1.0. Answers can be incomplete or wrong; check
them against the cited sources.

## Sources

Searched for every question:

- Transmodel (v6.2), NeTEx, SIRI and OpRa: schemas, examples and documentation
- EU legislation on these data, among them the MMTIS Delegated Regulation (EU) 2017/1926, the
  ITS Directive 2010/40/EU and the TEL TSI (EU) 2026/253

Searched when a question names them: DATEX II (v3.7), TN-ITS, INSPIRE Transport Networks,
mobilityDCAT-AP, and NAPCORE's own pages on napcore.eu.

## How It Answers

A question that matches an approved FAQ entry gets that answer. Otherwise the helpdesk retrieves
passages from the sources, writes an answer from them and lists the passages it cites; text it
cannot match to the cited evidence is marked as not confirmed. For NeTEx questions it can add an
example generated from the question and checked against the schema. Every question is answered
on its own, without the earlier questions of the session as context.

Editors review stored questions and publish good answers to the FAQ.

## Using It

Asking needs no account; only editors sign in, with GitHub. Rate an answer with the thumbs up or
down under it, or copy its link to share it. The service terms on its About page say that answers
are not for legal or compliance decisions, that bulk querying and harvesting are not allowed, and
that questions are stored with a session identifier.

## Source Code and Licence

The repository holds a snapshot of the source. The code is under AGPL-3.0-only, with additional
terms under its section 7: a copy with an About page must keep the authors' attribution, and a
modified version must not be presented as the original or as endorsed by the University of
Maribor. The licence covers the code, not the
running service or the standards and legislation it quotes.

## Related Tools

- [DATEX II Browser](/tools/datex-browser) for looking up DATEX II classes and definitions
- [XSD-Browser](/tools/xsd-browser) for exploring the NeTEx and SIRI schemas

<ToolMetadata />
