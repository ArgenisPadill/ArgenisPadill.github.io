---
title: "Payroll Disbursement and Tax Reconciliation"
short_title: "Payroll Disbursement"
org: "Servicios de Salud de Veracruz (SESVER)"
year: "Jun 2018 – Feb 2022"
date: 2018-06-01
role: "Programmer / Database Administrator"
scale: "20+ hospitals · 30 users"
tech: ["SQL Server", "ASP.NET", "C#", "C++", "Java", "CFDI / SAT"]
metrics:
  - { value: "~50,000", label: "Biweekly payments processed and validated" }
  - { value: "16", label: "Payrolls: 8 state and 8 federal" }
  - { value: "$3M", label: "Monthly MXN of ISR validated, approximately" }
motif: "ledger-fan"
featured: true
categories: [datos]
scope: institucional
related: ["05-motor-conciliacion", "01-sirver"]
lang: en
lang_ref: /proyectos/02-dispersion-nomina/
---

I designed and developed from scratch 3 mission-critical institutional systems — Payroll Disbursement, ISR Reconciliation and Payroll Reporting — for SESVER.


> **Executive summary:** Together with another programmer, I designed and developed from scratch three mission-critical institutional systems for SESVER —Payroll Disbursement, ISR Reconciliation and Payroll Reporting— in SQL Server, ASP.NET, C#, C++ and Java. Working in 10-day operating cycles, the systems processed and validated approximately 50,000 biweekly payments across 16 payrolls in more than 20 hospitals and validated about $3 million MXN per month of ISR by cross-checking SAT XML metadata, replacing the manual processes and Excel.
>
> **My contribution:** as Programmer / Database Administrator, I designed and developed the three systems from scratch —entity-relationship model, views, stored procedures and triggers— working first on the analysis of the reconciliation rules and then on programming each module.
{: .case-summary}

## The problem

Payroll disbursement and ISR (income tax) reconciliation were done
with manual processes and in Excel. The biweekly payments of 16
payrolls in more than 20 hospitals had to be processed and validated,
with their CFDIs — Mexico's digital tax receipts — and the tax flows
reconciled with the SAT.

## What I did

Together with another programmer, I designed and developed the 3
systems from scratch, in SQL Server, ASP.NET, C#, C++ and Java:
entity-relationship model, views, stored procedures and triggers. We
worked in 10-day operating cycles: Payroll delivered the files to load the database, the CFDI arrived in the same cycle, and we had 10 days to do the reconciliation. Each module took
6 to 8 months between two people: first the reconciliation (analysis
of the rules) and then programming the system.

## Decisions and trade-offs

- Rules first, then code: each module started with the analysis of
  the reconciliation and was only programmed afterwards.
- One programmer per task, with tasks of 2 to 4 days and others of
  up to 1 month: the system was built from modules that were
  delivered and joined together.

## Results

Approximately 50,000 biweekly payments processed and validated, and approximately $3 million MXN per month of ISR validated by cross-checking SAT XML metadata. The manual processes and Excel were replaced by automated systems.
{: .nota}

## What I learned

In payroll systems, analyzing the rules is worth as much as the code: a stored procedure cannot reconcile what nobody defined.
