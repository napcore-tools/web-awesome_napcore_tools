---
document: tool
title: Zügli
description: Inspects the barcodes on public transport tickets and converts the tickets to Apple and Google Wallet passes
fullDescription: A web application that decodes the barcode on a public transport ticket, shows the fields and signature data it contains, and converts the ticket to an Apple Wallet or Google Wallet pass. It reads the rail barcodes of TAP TSI Technical Document B.12 and several national and operator formats.
categories:
  - converters
  - development
status: active
endorsed: false
license: EUPL-1.2
repository: https://github.com/TheEnbyperor/zuegli
website: https://zügli.app/
documentation: https://github.com/TheEnbyperor/zuegli#readme
demo: null
developer: Q Misell
maintainedBy: Q Misell
technology: Django, Celery, ASN.1
language: Python
type: Web Application
tags:
  - Ticketing
  - Barcode
  - TAP TSI
  - VDV-KA
  - Wallet
lastUpdated: 2026-11-03
---

## Overview

Zügli reads the barcode on a public transport ticket and shows what is encoded in it. It can
also turn the ticket into an Apple Wallet or Google Wallet pass.

The inspector is useful to anyone who issues, checks or studies tickets: it lists the fields
of the ticket and the data of its security envelope. For several formats it also checks the
signature, provided that Zügli has the issuer's public key. For UIC barcodes the keys come
from the [UIC public key website](https://railpublickey.uic.org/), among other sources.

Zügli is a personal project of Q Misell with outside contributors. It is not affiliated with
the UIC, the VDV or other organisations whose formats it reads.

## Supported Formats

Zügli reads the rail barcodes of the family described in
[TAP TSI Technical Document B.12](https://www.era.europa.eu/system/files/2023-10/ERA-OPI-2023-4%20-%20ERA_Technical_Document_TAP_B_12.pdf),
"Digital Security Elements for Rail Passenger Ticketing", published by the European Union
Agency for Railways: UIC 918.3 and 918.9 (with the Flexible Content Barcode), SSB and the
Eurostar ELB. It also reads separate national and operator schemes, among them VDV-KA (German
local transport and the Deutschlandticket), SNCF, SwissPass/NOVA and the UK's RSP formats, and
IATA boarding passes. The [site](https://zügli.app/) lists every supported ticket type.

## Using Zügli

Scan the ticket with the camera, upload a picture or a PDF, or paste the barcode content as
hex or text. VDV-KA smartcards can be read too, but not converted to wallet passes.

With an account, subscription tickets of several German operators update automatically when
they are renewed. Some tickets can be exported to a calendar.

An API accepts the content of an Aztec barcode and returns the wallet pass as a PKPass file.
It is described under "API details" on the home page.

::: warning Tickets contain personal data
Zügli stores the barcode of every ticket on its server. Tickets often contain the holder's
name and date of birth. According to the site, uploaded tickets are analysed in aggregate,
and a person may inspect the data of a single ticket when help is requested or fraud is
suspected. Do not upload tickets of other people; use sample tickets for testing, such as
the [UIC 918.9 samples](https://www.bahn.de/angebot/regio/barcode) from Deutsche Bahn.
:::

## Running It Yourself

The author does not intend Zügli to be run locally, but the
[README](https://github.com/TheEnbyperor/zuegli#readme) describes how to do it, either with
Nix or by hand with Python 3.13 and RabbitMQ. The decoders are part of the web application
and are not available as a separate library.

## Licence

Zügli is licensed under EUPL 1.2. Scanning barcodes from pictures relies on the proprietary
Barkoder SDK, whose binaries are included in the repository and which the EUPL does not
cover.

## Resources

- [What's inside my train ticket?](https://cfp.cccv.de/38c3-community-stages/talk/WHBTK9/), a
  talk by Q Misell at 38C3
- [Train Ticket Wiki](https://trainticket.wiki/), which documents ticket barcode formats

<ToolMetadata />
