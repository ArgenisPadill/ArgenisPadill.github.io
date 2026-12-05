---
title: "Financial Reconciliation Engine"
org: "H. Ayuntamiento de Xalapa — Ejecución Fiscal"
year: "Apr – Oct 2022"
date: 2022-04-01
role: "Data Analyst"
scale: "Municipal Tax Enforcement"
tech: ["SQL", "ETL", "XML / SAT"]
metrics:
  - { value: "2,500", label: "Biweekly payments reconciled" }
  - { value: "$2M", label: "MXN of ISR collected per year, approximately" }
  - { value: "$22.4M", label: "MXN of ISR collected in total, accumulated" }
motif: "ledger-check"
featured: true
lang: en
lang_ref: /proyectos/05-motor-conciliacion/
---

Design and construction of a relational database and a financial
data analysis and reconciliation engine for Tax Enforcement.

## The problem

Payroll and ISR (income tax) reconciliation was done with manual
processes and in Excel. The information had to be extracted,
centralized and processed from the institutional systems, and
thousands of biweekly payments reconciled against their tax receipts.

## What I did

As Data Analyst, I designed and built a relational database to
extract, centralize and process the information with SQL queries, and
I automated the reconciliation of approximately 2,500 biweekly
payroll and ISR payments. The reconciliation cross-checked the SAT
XML metadata — Mexico's Tax Administration Service — against the
tabulation tables.

## Decisions and trade-offs

- Centralize first in a relational database, before automating:
  without a single source of data, reconciliation is not repeatable.
- Automate reconciliation instead of staying in Excel: the manual
  process did not scale with the volume of payments.

## Results

Approximately $2 million MXN of ISR collected per year and
$22.4 million MXN collected in total accumulated. Both figures are
correct in their frame: one is annual and the other is the
accumulated total.
{: .nota}

## What I learned

In tax data, reconciliation is not a report: it is the control that
proves every peso has its receipt. That is why cross-checking with
the SAT metadata was the core of the work, not an ornament.
