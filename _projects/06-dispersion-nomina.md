---
title: "Dispersión de nómina y conciliación fiscal"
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
lang: es
lang_ref: /en/projects/06-dispersion-nomina/
---

Diseño y desarrollo desde cero de 3 sistemas institucionales de misión
crítica —Dispersión de Nómina, Conciliación de ISR y Reportes de
Nómina— para SESVER.

## Problema

La dispersión de nómina y la conciliación de ISR se hacían con
procesos manuales y en Excel. Había que procesar y validar los pagos
quincenales de 16 nóminas en más de 20 hospitales, con sus CFDI, y
conciliar los flujos fiscales con el SAT.

## Lo que yo hice

Junto con otro programador, diseñé y desarrollé desde cero los 3
sistemas, en SQL Server, ASP.NET, C#, C++ y Java: modelo
entidad-relación, vistas, stored procedures y triggers. Trabajábamos
en ciclos operativos de 10 días: Nómina entregaba los archivos cada
10 días para cargar la base de datos, el CFDI llegaba igual cada
10 días, y teníamos 10 días para hacer la conciliación. Cada módulo
tardaba de 6 a 8 meses entre dos personas: primero la conciliación
(análisis de las reglas) y después la programación del sistema.

## Decisiones y compromisos

- Primero las reglas, después el código: cada módulo empezaba por
  el análisis de la conciliación y solo después se programaba.
- Un programador por tarea, con tareas de 2 a 4 días y otras de
  hasta 1 mes: el sistema se construyó por módulos que se entregaban
  y se unían.

## Resultados

Aproximadamente 50,000 pagos quincenales procesados y validados para
16 nóminas (8 estatales y 8 federales) en más de 20 hospitales, con
30 usuarios, y aproximadamente $3 millones de pesos mensuales de ISR
validados mediante cruce de metadatos XML del SAT. Los procesos
manuales y en Excel quedaron sustituidos por sistemas automatizados.
{: .nota}

## Qué aprendí

En sistemas de nómina, el análisis de las reglas vale tanto como el
código: un stored procedure no puede conciliar lo que nadie definió.
Por eso cada módulo empezaba por la conciliación y terminaba en
programación.
