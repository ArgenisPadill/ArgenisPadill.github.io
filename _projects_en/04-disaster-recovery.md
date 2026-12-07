---
title: "Disaster Recovery and Stabilization of Critical Infrastructure"
short_title: "Disaster Recovery"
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
categories: [infraestructura]
scope: institucional
related: ["03-despliegue-biometrico", "01-sirver"]
lang: en
lang_ref: /proyectos/04-disaster-recovery/
---

I recovered an Active Directory server damaged by a lightning strike and stabilized the agency's critical infrastructure.


> **Executive summary:** As Head of Information Technology, I recovered an Active Directory server damaged by a lightning strike and stabilized the critical infrastructure of the Civil Registry, on which 212 civil registry offices depend. The recovery by cloning with Clonezilla was completed with zero data loss, and service to the 60 computers affected by a fiber cut between the MDF and the IDF was restored with a temporary Cat 6 cabling fix.
>
> **My contribution:** I fully recovered the Active Directory server by cloning it with Clonezilla, diagnosed and resolved the broadcast problem between two switches that was affecting the firewall, and restored service to the 60 computers with Cat 6 cabling.
{: .case-summary}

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

I fully recovered the server, with zero data loss, and restored service to the 60 computers affected by the fiber cut.
{: .nota}

## What I learned

In business continuity, order matters: first recover the service,
then document and fix the root cause. A recovery plan that has never
been tested is not a plan.
