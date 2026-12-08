---
title: "SIRVER — Validación masiva de CURP"
short_title: "SIRVER"
org: "Dirección General del Registro Civil del Estado de Veracruz"
year: "ene – jul 2026"
date: 2026-01-01
role: "Jefe de Tecnologías de la Información"
scale: "212 oficialías · Equipo de 5"
tech: ["Bases de datos", "Procesamiento masivo", "SQL", "Control documental"]
metrics:
  - { value: "~150,000", label: "CURP validadas, ene–jul 2026" }
  - { value: "212", label: "Oficialías alcanzadas" }
  - { value: "5", label: "Personas en el equipo de informática" }
motif: "network"
featured: true
categories: [desarrollo, datos]
scope: institucional
related: ["02-dispersion-nomina", "03-despliegue-biometrico"]
lang: es
lang_ref: /en/projects/01-sirver/
---

Diseñé e implementé el sistema institucional SIRVER y su módulo de validación masiva de CURP en la red estatal de 212 oficialías.


> **Resumen ejecutivo:** Como Jefe de Tecnologías de la Información en la Dirección General del Registro Civil del Estado de Veracruz, diseñé e implementé SIRVER y su módulo de validación masiva de CURP para la red estatal de 212 oficialías. Entre enero y julio de 2026 se validaron aproximadamente 150,000 CURP, con el mismo rigor documental aplicado en la auditoría del padrón SID, que redujo los accesos controlados de 2,000 a 1,350.
>
> **Mi contribución:** diseñé el sistema y su módulo de validación masiva, incluido el diseño de la base de datos, y coordiné al equipo de 5 personas de informática y el trabajo con las 212 oficialías.
{: .case-summary}

## Problema

La Dirección General necesitaba validar de forma masiva las CURP de
sus registros en las 212 oficialías del estado. Hacerlo a mano, oficina
por oficina, no era viable: hacía falta un sistema propio con un
módulo de procesamiento masivo y control documental.

## Lo que yo hice

Como Jefe de Tecnologías de la Información, diseñé e implementé el
sistema institucional SIRVER y su módulo de validación masiva, incluido
el diseño de la base de datos y el módulo de procesamiento. Coordiné
al equipo de 5 personas de informática (soporte técnico, desarrollo
backend, diseño/frontend y administración) y el trabajo con las
oficialías.

## Decisiones y compromisos

- Sistema propio en lugar de depender de una herramienta externa: el
  control de los datos y de las reglas de validación quedó en la
  institución.
- La validación masiva exigió el mismo rigor que la auditoría del
  padrón SID que hice en el mismo periodo: accesos controlados
  documentalmente, de 2,000 a 1,350 cuentas.

## Resultados

Aproximadamente 150,000 CURP validadas en las 212 oficialías entre
enero y <span class="nowrap">julio de 2026.</span>
{: .nota}

## Qué aprendí

A escala estatal, el sistema es solo la mitad del trabajo: la otra
mitad es coordinación con 212 oficialías y control documental. Sin
eso, el módulo más rápido no valida nada.
