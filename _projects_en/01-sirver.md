---
title: "SIRVER — Mass CURP Validation"
short_title: "SIRVER"
org: "Dirección General del Registro Civil del Estado de Veracruz"
year: "Jan – Jul 2026"
date: 2026-01-01
role: "Head of Information Technology"
scale: "212 civil registry offices · Team of 5"
tech: ["Databases", "Bulk processing", "SQL", "Document control"]
metrics:
  - { value: "~150,000", label: "CURP validated, Jan–Jul 2026" }
  - { value: "212", label: "Civil registry offices reached" }
  - { value: "5", label: "People on the IT team" }
motif: "network"
featured: true
categories: [desarrollo, datos]
scope: institucional
related: ["02-dispersion-nomina", "03-despliegue-biometrico"]
lang: en
lang_ref: /proyectos/01-sirver/
---

I designed and implemented the in-house SIRVER system and its mass validation module for CURP — Mexico's unique population registry code (Clave Única de Registro de Población) — across the state's network of 212 civil registry offices.


> **Executive summary:** As Head of Information Technology at the Dirección General del Registro Civil del Estado de Veracruz, I designed and implemented SIRVER and its mass CURP validation module for the statewide network of 212 civil registry offices. Between January and July 2026, approximately 150,000 CURP were validated, with the same document control applied in the SID registry audit, which reduced controlled access from 2,000 to 1,350 accounts.
>
> **My contribution:** I designed the system and its mass validation module, including the database design, and coordinated the 5-person IT team and the work with the 212 civil registry offices.
{: .case-summary}

## The problem

The Civil Registry needed to validate, in bulk, the CURP records
held in the 212 civil registry offices of the state. Doing it by
hand, office by office, was not viable: it needed an in-house system
with a bulk-processing module and document control.

## What I did

As Head of Information Technology, I designed and implemented the
SIRVER institutional system and its mass validation module, including
the database design and the processing module. I coordinated the
5-person IT team (technical support, backend development,
design/frontend and administration) and the work with the civil
registry offices.

## Decisions and trade-offs

- An in-house system instead of relying on an external tool: control
  of the data and of the validation rules stayed with the
  institution.
- Mass validation demanded the same rigor as the SID registry audit
  I carried out in the same period: document-controlled access, from
  2,000 to 1,350 accounts.

## Results

Approximately 150,000 CURP validated across the 212 civil registry
offices between January and <span class="nowrap">July 2026.</span>
{: .nota}

## What I learned

At state scale, the system is only half the job: the other half is
coordination with 212 civil registry offices and document control.
Without that, the fastest module validates nothing.
