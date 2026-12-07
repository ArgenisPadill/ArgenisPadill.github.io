---
title: "Learn English"
short_title: "Learn English"
org: "Proyecto personal"
year: "2026 – actualidad"
date: 2026-11-01
role: "Creador"
scale: "En vivo"
tech: ["TypeScript", "React", "Vite", "Tailwind", "Rust", "Axum", "MongoDB Atlas", "Gemini API", "Firebase Hosting", "Railway"]
metrics:
  - { value: "5", label: "Lecciones de A1 con vocabulario, frases, gramática y audio" }
  - { value: "20", label: "Preguntas de la prueba de nivel" }
  - { value: "20", label: "Palabras del diccionario inglés–español" }
motif: "book"
featured: true
categories: [desarrollo]
scope: personal
related: ["01-sirver", "02-dispersion-nomina"]
lang: es
lang_ref: /en/projects/06-learn-english/
live_url: "https://learn-english-sine.web.app"
repo_url: "https://github.com/ArgenisPadill/Learn-English"
---

Creé un sitio web gratuito para aprender inglés (niveles A1–B2) para
hispanohablantes, en vivo en
[learn-english-sine.web.app](https://learn-english-sine.web.app).


> **Resumen ejecutivo:** Creé Learn English, un sitio web gratuito para aprender inglés (niveles A1–B2) para hispanohablantes, en vivo en learn-english-sine.web.app desde noviembre de 2026. El sitio combina un frontend en TypeScript, React, Vite y Tailwind, un backend propio en Rust y Axum con MongoDB Atlas y la API de Gemini, y un tutor de IA (Sine), sin cuentas ni datos personales; es un proyecto personal en desarrollo y su piloto aún no está validado.
>
> **Mi contribución:** como creador, diseñé y construí el sitio completo —frontend, backend, base de datos e integración de IA— con prueba de nivel, lecciones de A1, diccionario, práctica rápida y tutor de IA.
{: .case-summary}

## Problema

Quería un sitio para aprender inglés con un frontend moderno, un backend propio y un tutor de IA, sin pedir datos personales a quien lo usa.

## Lo que yo hice

Diseñé y construí el sitio. El frontend es
TypeScript + React + Vite + Tailwind (PWA instalable). El backend es
Rust + Axum + Tokio (API REST), con MongoDB Atlas M0 y la API de
Gemini en capa gratuita. El hosting es Firebase Hosting + Railway.

El sitio incluye una prueba de nivel de 20 preguntas, 5 lecciones de A1 con vocabulario, frases, gramática, audio y 5 preguntas cada una, un diccionario inglés–español de 20 palabras, práctica rápida y un tutor de IA (Sine) que responde en inglés y explica la gramática en español.
El avance se guarda en localStorage: sin cuentas y sin datos personales.

## Decisiones y compromisos

- La clave de la API de Gemini vive en el backend, nunca en el repo
  ni en el frontend.
- Sin cuentas de usuario: menos fricción para quien aprende, y menos
  datos que cuidar.
- La IA genera lecciones nuevas como borrador; solo se vuelven fijas
  con revisión.

## Resultados

El sitio está en vivo desde noviembre de 2026.
{: .nota}

**Nota:** proyecto personal en desarrollo, sin cliente ni pago. No es producción empresarial ni un producto comercial; el piloto aún no está validado.

## Qué aprendí

Construir un producto completo —frontend, backend, base de datos e
IA— obliga a decidir en cada capa: qué va en el cliente, qué va en el
servidor y qué datos no se recogen. Eso es lo que más me enseñó este proyecto, más que cualquier lección de inglés.
