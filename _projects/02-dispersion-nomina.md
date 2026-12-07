---
title: "Dispersión de nómina y conciliación fiscal"
short_title: "Dispersión de nómina"
org: "Servicios de Salud de Veracruz (SESVER)"
year: "jun 2018 – feb 2022"
date: 2018-06-01
role: "Programador / Administrador de Bases de Datos"
scale: "20+ hospitales · 30 usuarios"
tech: ["SQL Server", "ASP.NET", "C#", "C++", "Java", "CFDI / SAT"]
metrics:
  - { value: "~50,000", label: "Pagos quincenales procesados y validados" }
  - { value: "16", label: "Nóminas: 8 estatales y 8 federales" }
  - { value: "$3M", label: "MXN mensuales de ISR validados, aproximadamente" }
motif: "ledger-fan"
featured: true
categories: [datos]
scope: institucional
related: ["05-motor-conciliacion", "01-sirver"]
lang: es
lang_ref: /en/projects/02-dispersion-nomina/
---

Diseñé y desarrollé desde cero 3 sistemas institucionales de misión crítica —Dispersión de Nómina, Conciliación de ISR y Reportes de Nómina— para SESVER.


> **Resumen ejecutivo:** Junto con otro programador, diseñé y desarrollé desde cero tres sistemas institucionales de misión crítica para SESVER —Dispersión de Nómina, Conciliación de ISR y Reportes de Nómina— en SQL Server, ASP.NET, C#, C++ y Java. En ciclos operativos de 10 días, los sistemas procesaron y validaron aproximadamente 50,000 pagos quincenales de 16 nóminas en más de 20 hospitales y validaron unos $3 millones MXN mensuales de ISR mediante el cruce de metadatos XML del SAT, sustituyendo los procesos manuales y en Excel.
>
> **Mi contribución:** como Programador / Administrador de Bases de Datos, diseñé y desarrollé los tres sistemas desde cero —modelo entidad-relación, vistas, stored procedures y triggers— trabajando primero el análisis de las reglas de conciliación y después la programación de cada módulo.
{: .case-summary}

## Problema

La dispersión de nómina y la conciliación de ISR se hacían con
procesos manuales y en Excel. Había que procesar y validar los pagos
quincenales de 16 nóminas en más de 20 hospitales, con sus CFDI, y
conciliar los flujos fiscales con el SAT.

## Lo que yo hice

Junto con otro programador, diseñé y desarrollé desde cero los 3
sistemas, en SQL Server, ASP.NET, C#, C++ y Java: modelo
entidad-relación, vistas, stored procedures y triggers. Trabajábamos
en ciclos operativos de 10 días: Nómina entregaba los archivos para cargar la base de datos, el CFDI llegaba en ese mismo ciclo y teníamos 10 días para hacer la conciliación. Cada módulo
tardaba de 6 a 8 meses entre dos personas: primero la conciliación
(análisis de las reglas) y después la programación del sistema.

## Decisiones y compromisos

- Primero las reglas, después el código: cada módulo empezaba por
  el análisis de la conciliación y solo después se programaba.
- Un programador por tarea, con tareas de 2 a 4 días y otras de
  hasta 1 mes: el sistema se construyó por módulos que se entregaban
  y se unían.

## Resultados

Aproximadamente 50,000 pagos quincenales procesados y validados y $3 millones mensuales de ISR validados mediante cruce de metadatos XML del SAT. Los procesos manuales y en Excel quedaron sustituidos por sistemas automatizados.
{: .nota}

## Qué aprendí

En sistemas de nómina, el análisis de las reglas vale tanto como el código: un stored procedure no puede conciliar lo que nadie definió.
