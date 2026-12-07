---
title: "Disaster Recovery y estabilización de infraestructura crítica"
short_title: "Disaster Recovery"
org: "Dirección General del Registro Civil del Estado de Veracruz"
year: "jun – ago 2025"
date: 2025-06-01
role: "Jefe de Tecnologías de la Información"
scale: "Infraestructura crítica estatal"
tech: ["Active Directory", "Clonezilla", "Fortinet", "Cisco"]
metrics:
  - { value: "0", label: "Pérdida de datos en la recuperación" }
  - { value: "60", label: "Equipos afectados por el corte de fibra resuelto" }
motif: "server"
featured: true
categories: [infraestructura]
scope: institucional
related: ["03-despliegue-biometrico", "01-sirver"]
lang: es
lang_ref: /en/projects/04-disaster-recovery/
---

Recuperé un servidor de Active Directory dañado por una descarga eléctrica y estabilicé la infraestructura crítica de la dependencia.


> **Resumen ejecutivo:** Como Jefe de Tecnologías de la Información, recuperé un servidor de Active Directory dañado por una descarga eléctrica y estabilicé la infraestructura crítica de la Dirección General del Registro Civil, de la que dependen 212 oficialías. La recuperación por clonación con Clonezilla se hizo sin perder datos, y el servicio de los 60 equipos afectados por un corte de fibra entre el MDF y el IDF se restableció con una solución temporal de cableado Cat 6.
>
> **Mi contribución:** recuperé totalmente el servidor de Active Directory mediante clonación con Clonezilla, diagnosticé y resolví el problema de broadcast entre dos switches que afectaba al firewall y restablecí el servicio a los 60 equipos con cableado Cat 6.
{: .case-summary}

## Problema

Una descarga eléctrica dañó un servidor de Active Directory, y la
red presentaba un problema de broadcast entre dos switches que
afectaba al firewall. Además, un corte de fibra óptica entre el MDF
y el IDF dejó sin servicio a 60 equipos. Todo a la vez, en
infraestructura de la que dependen 212 oficialías.

## Lo que yo hice

Recuperé totalmente el servidor de Active Directory mediante clonación
con Clonezilla. Diagnosticé y resolví el problema de broadcast entre
los dos switches y, ante el corte de fibra, apliqué una solución
temporal con cableado Cat 6 para restablecer el servicio a los 60
equipos afectados.

## Decisiones y compromisos

- Recuperar por clonación en lugar de reconstruir desde cero: más
  rápido y sin perder los datos del directorio.
- Solución temporal con cableado Cat 6 ante el corte de fibra: el
  servicio se restablece primero; la reparación definitiva de la
  fibra viene después.

## Resultados

Recuperé el servidor por completo, sin perder datos, y restablecí el servicio a los 60 equipos afectados por el corte de fibra.
{: .nota}

## Qué aprendí

En continuidad operativa, el orden importa: primero se recupera el
servicio, después se documenta y se repara la causa de raíz. Un plan
de recuperación que no se ha probado no es un plan.
