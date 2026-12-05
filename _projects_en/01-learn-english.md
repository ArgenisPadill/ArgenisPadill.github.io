---
title: "Learn English"
org: "Personal project"
year: "2026 – present"
date: 2026-11-01
role: "Creator — personal project"
scale: "Live · $0 cost"
tech: ["TypeScript", "React", "Vite", "Tailwind", "Rust", "Axum", "MongoDB Atlas", "Gemini API", "Firebase Hosting", "Railway"]
metrics:
  - { value: "20", label: "Placement test questions" }
  - { value: "5", label: "A1 lessons with vocabulary, phrases, grammar and audio" }
  - { value: "20", label: "Words in the English–Spanish dictionary" }
  - { value: "$0", label: "Hosting and services cost" }
motif: "book"
featured: true
lang: en
lang_ref: /proyectos/01-learn-english/
live_url: "https://learn-english-sine.web.app"
repo_url: "https://github.com/ArgenisPadill/Learn-English"
---

Free website for learning English (levels A1–B2) for Spanish
speakers, live at
[learn-english-sine.web.app](https://learn-english-sine.web.app).

## The problem

I wanted a website for learning English and, at the same time, a
portfolio project that demonstrated current technologies: a modern
frontend, my own backend and an AI tutor — at no cost and without
asking users for personal data.

## What I did

I designed and built the site as a personal project. The frontend is
TypeScript + React + Vite + Tailwind (installable PWA). The backend
is Rust + Axum + Tokio (REST API), with MongoDB Atlas M0 and the
Gemini API on the free tier. Hosting is Firebase Hosting + Railway.

Phase 1 content: a 20-question placement test, 5 A1 lessons with
vocabulary, phrases, grammar, audio and 5 questions each, an
English–Spanish dictionary of 20 words, quick practice, and an AI
tutor (Sine) that answers in English and explains grammar in
Spanish. Progress is saved in localStorage: no accounts and no
personal data.

## Decisions and trade-offs

- The Gemini API key lives in the backend, never in the repo or
  the frontend.
- No user accounts: less friction for learners, and less data to
  look after.
- The AI generates new lessons as drafts; they only become permanent
  after review.

## Results

The site has been live since November 2026, with Phase 1 published
and the repository public on GitHub.
{: .nota}

**Honest note:** this is a personal project in development, with no
client and no payment. It is not enterprise production or a
commercial product, and its pilot is not validated: usage metrics
have never been collected.

## What I learned

Building a complete product — frontend, backend, database and AI —
forces a decision at every layer: what goes on the client, what goes
on the server, and what data is not collected. That is what this
project demonstrates, more than any English lesson.
