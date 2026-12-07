---
title: "Motor de conciliación financiera"
short_title: "Motor de conciliación"
org: "H. Ayuntamiento de Xalapa — Ejecución Fiscal"
year: "abr – oct 2022"
date: 2022-04-01
role: "Analista de Datos"
scale: "Ejecución Fiscal municipal"
tech: ["SQL", "ETL", "XML / SAT"]
metrics:
  - { value: "2,500", label: "Pagos quincenales conciliados" }
  - { value: "$2M", label: "MXN de ISR recaudado al año, aproximadamente" }
  - { value: "$22.4M", label: "MXN de ISR recaudado en total acumulado" }
motif: "ledger-check"
featured: true
categories: [datos]
scope: institucional
related: ["02-dispersion-nomina", "01-sirver"]
lang: es
lang_ref: /en/projects/05-motor-conciliacion/
---

Diseñé y construí una base de datos relacional y un motor de análisis y conciliación de datos financieros para Ejecución Fiscal.


> **Resumen ejecutivo:** Como Analista de Datos en Ejecución Fiscal del H. Ayuntamiento de Xalapa, diseñé y construí una base de datos relacional y un motor de análisis y conciliación de datos financieros que sustituyó los procesos manuales y en Excel. La conciliación automática de aproximadamente 2,500 pagos quincenales de nómina e ISR, cruzando los metadatos XML del SAT, recaudó unos $2 millones MXN de ISR al año y $22.4 millones MXN en total acumulado.
>
> **Mi contribución:** diseñé y construí la base de datos relacional para extraer, centralizar y procesar la información con consultas SQL y automaticé la conciliación de los pagos quincenales de nómina e ISR.
{: .case-summary}

## Problema

La conciliación de nómina e ISR se hacía con procesos manuales y en
Excel. Había que extraer, centralizar y procesar la información desde
los sistemas institucionales y conciliar miles de pagos quincenales
con sus comprobantes fiscales.

## Lo que yo hice

Como Analista de Datos, diseñé y construí una base de datos relacional
para extraer, centralizar y procesar la información mediante consultas
SQL, y automaticé la conciliación de aproximadamente 2,500 pagos
quincenales de nómina e ISR. La conciliación cruzó los metadatos XML
del SAT conforme a las tablas de tabulaciones.

## Decisiones y compromisos

- Centralizar primero en una base de datos relacional, antes de
  automatizar: sin una sola fuente de datos, la conciliación no es
  repetible.
- Automatizar la conciliación en lugar de seguir en Excel: el proceso
  manual no escalaba con el volumen de pagos.

## Resultados

Aproximadamente $2 millones MXN de ISR recaudado al año y $22.4 millones MXN en total acumulado.
{: .nota}

## Qué aprendí

En datos fiscales, la conciliación no es un reporte: es el control
que demuestra que cada peso tiene su comprobante. Por eso el cruce
con los metadatos del SAT era el centro del trabajo, no un adorno.
