---
title: "Learn English"
short_title: "Learn English"
org: "Personal project"
year: "2026 – present"
date: 2026-11-01
role: "Creator"
scale: "Live"
tech: ["TypeScript", "React", "Vite", "Tailwind", "Rust", "Axum", "MongoDB Atlas", "Gemini API", "Firebase Hosting", "Railway"]
metrics:
  - { value: "5", label: "A1 lessons with vocabulary, phrases, grammar and audio" }
  - { value: "20", label: "Placement test questions" }
  - { value: "20", label: "Words in the English–Spanish dictionary" }
motif: "book"
featured: true
categories: [desarrollo]
scope: personal
related: ["01-sirver", "02-dispersion-nomina"]
lang: en
lang_ref: /proyectos/06-learn-english/
live_url: "https://learn-english-sine.web.app"
repo_url: "https://github.com/ArgenisPadill/Learn-English"
---

I built a free website for learning English (levels A1–B2) for Spanish
speakers, live at
[learn-english-sine.web.app](https://learn-english-sine.web.app).


> **Executive summary:** I created Learn English, a free website for learning English (levels A1–B2) for Spanish speakers, live at learn-english-sine.web.app since November 2026. The site combines a TypeScript, React, Vite and Tailwind frontend, a Rust and Axum backend of my own with MongoDB Atlas and the Gemini API, and an AI tutor (Sine), with no accounts and no personal data; it is a personal project in development and its pilot is not yet validated.
>
> **My contribution:** as creator, I designed and built the complete site —frontend, backend, database and AI integration— with a placement test, A1 lessons, a dictionary, quick practice and an AI tutor.
{: .case-summary}

## The problem

I wanted a website for learning English with a modern frontend, my own backend and an AI tutor — without asking users for personal data.

## What I did

I designed and built the site. The frontend is
TypeScript + React + Vite + Tailwind (installable PWA). The backend
is Rust + Axum + Tokio (REST API), with MongoDB Atlas M0 and the
Gemini API on the free tier. Hosting is Firebase Hosting + Railway.

The site includes a 20-question placement test, 5 A1 lessons with vocabulary, phrases, grammar, audio and 5 questions each, an English–Spanish dictionary of 20 words, quick practice, and an AI tutor (Sine) that answers in English and explains grammar in Spanish. Progress is saved in localStorage: no accounts and no
personal data.

## Decisions and trade-offs

- The Gemini API key lives in the backend, never in the repo or
  the frontend.
- No user accounts: less friction for learners, and less data to
  look after.
- The AI generates new lessons as drafts; they only become permanent
  after review.

## Results

The site has been live since November 2026.
{: .nota}

**Note:** personal project in development, with no client and no payment. It is not enterprise production or a commercial product; the pilot is not yet validated.

## What I learned

Building a complete product — frontend, backend, database and AI —
forces a decision at every layer: what goes on the client, what goes
on the server, and what data is not collected. That is what this project taught me most — more than any English lesson.
