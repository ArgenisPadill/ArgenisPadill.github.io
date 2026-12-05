---
title: "Payroll Disbursement and Tax Reconciliation"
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
lang: en
lang_ref: /proyectos/06-dispersion-nomina/
---

Design and development from scratch of 3 mission-critical
institutional systems — Payroll Disbursement, ISR Reconciliation
and Payroll Reporting — for SESVER.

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
worked in 10-day operating cycles: Payroll delivered the files every
10 days to load the database, the CFDI arrived the same way every 10
days, and we had 10 days to do the reconciliation. Each module took
6 to 8 months between two people: first the reconciliation (analysis
of the rules) and then programming the system.

## Decisions and trade-offs

- Rules first, then code: each module started with the analysis of
  the reconciliation and was only programmed afterwards.
- One programmer per task, with tasks of 2 to 4 days and others of
  up to 1 month: the system was built from modules that were
  delivered and joined together.

## Results

Approximately 50,000 biweekly payments processed and validated for
16 payrolls (8 state and 8 federal) in more than 20 hospitals, with
30 users, and approximately $3 million MXN per month of ISR validated
by cross-checking SAT XML metadata. The manual processes and Excel
were replaced by automated systems.
{: .nota}

## What I learned

In payroll systems, analyzing the rules is worth as much as the
code: a stored procedure cannot reconcile what nobody defined. That
is why each module started with reconciliation and ended in
programming.
