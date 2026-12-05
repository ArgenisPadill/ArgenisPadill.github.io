---
title: "Disaster Recovery and Stabilization of Critical Infrastructure"
org: "Dirección General del Registro Civil del Estado de Veracruz"
year: "Jun – Aug 2025"
date: 2025-06-01
role: "Head of Information Technology"
scale: "Statewide critical infrastructure"
tech: ["Active Directory", "Clonezilla", "Fortinet", "Cisco"]
metrics:
  - { value: "0", label: "Data loss in the recovery" }
  - { value: "60", label: "Computers affected by the resolved fiber cut" }
motif: "server"
featured: true
lang: en
lang_ref: /proyectos/04-disaster-recovery/
---

Recovery of an Active Directory server damaged by a lightning strike
and stabilization of the agency's critical infrastructure.

## The problem

A lightning strike damaged an Active Directory server, and the
network had a broadcast problem between two switches that was
affecting the firewall. On top of that, a fiber-optic cut between
the MDF and the IDF left 60 computers without service. All at once,
on infrastructure that 212 civil registry offices depend on.

## What I did

I fully recovered the Active Directory server by cloning it with
Clonezilla. I diagnosed and resolved the broadcast problem between
the two switches and, faced with the fiber cut, I applied a temporary
fix with Cat 6 cabling to restore service to the 60 affected
computers.

## Decisions and trade-offs

- Recover by cloning instead of rebuilding from scratch: faster and
  without losing the directory data.
- Temporary fix with Cat 6 cabling for the fiber cut: service is
  restored first; the permanent fiber repair comes after.

## Results

Active Directory server fully recovered, with zero data loss, and
service restored for the 60 computers affected by the fiber cut.
{: .nota}

## What I learned

In business continuity, order matters: first recover the service,
then document and fix the root cause. A recovery plan that has never
been tested is not a plan.
