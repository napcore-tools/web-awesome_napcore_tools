---
document: tool
title: NAPCORE Helpdesk
description: AI helpdesk that answers questions about Transmodel, NeTEx, SIRI, OpRa and the EU legislation on their data, citing its sources
fullDescription: A question-and-answer service for implementers of the European public transport data standards. It answers from an approved FAQ first, otherwise from the standards and the EU legislation themselves, and cites the passages it used. When the sources do not hold the answer, it says so instead of guessing.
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
lastUpdated: 2026-12-07
---

## Overview

NAPCORE Helpdesk answers questions about the European public transport data standards, asked in
your own words, for example "How is a journey departure time represented in NeTEx XML?". It is
run by the Chair of Construction and Transportation Informatics (KGPI) of the University of
Maribor, as part of NAPCORE Task 4.3 Multimodal standards.

The service is a pilot and its version is below 1.0. It answers only from the passages it finds
in its sources: when they do not hold the answer, it says so and does not fill the gap from the
language model's own knowledge. Answers can still be incomplete; check them against the cited
sources.

## Sources

Searched for every question: Transmodel (v6.2), NeTEx, SIRI and OpRa, with their schemas,
examples and documentation.

Searched when a question names them: DATEX II (v3.7), TN-ITS, INSPIRE Transport Networks,
mobilityDCAT-AP, OGC API – Features, and NAPCORE's own pages on napcore.eu.

EU legislation is searched when a question mentions legislation, names an act or uses a term an
act defines, such as "national access point" or "safety-related traffic information". The acts:

- MMTIS Delegated Regulation (EU) 2017/1926 and its amendment (EU) 2024/490
- ITS Directive 2010/40/EU and its amendment (EU) 2023/2661
- TEL TSI (EU) 2026/253
- the ITS Directive delegated regulations on safety-related traffic information (SRTI, (EU) No
  886/2013), safe and secure truck parking (SSTP, (EU) No 885/2013) and real-time traffic
  information (RTTI, (EU) 2022/670)
- INSPIRE Directive 2007/2/EC and the Transport Networks part of Regulation (EU) No 1089/2010

## How It Answers

A question that matches an approved FAQ entry gets that answer. Otherwise the helpdesk retrieves
passages from the sources, writes an answer from them and lists the passages it cites. For NeTEx
questions it can add an example generated from the question and checked against the schema.

Each cited sentence is checked against the passages it cites: a sentence that fails the check is
removed, and the answer then says that part of it was left out. Text next to a generated example
that fails the check is kept, marked as not confirmed. Every question is answered on its own,
without the earlier questions of the session as context.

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
