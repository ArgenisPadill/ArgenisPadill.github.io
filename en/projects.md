---
layout: default
title: Projects
permalink: /en/projects/
lang: en
lang_ref: /proyectos/
---

# Case studies

Six case studies, ordered from most recent to oldest. Each one shows
the problem, what I did, the decisions and the results. Everything
else — my full story, role by role — is on the
[experience timeline]({{ "/en/experience/" | relative_url }}).

{% assign ordered = site.projects_en | sort: "date" | reverse %}
<div class="projects-grid">
{% for project in ordered %}
  {% include project-card.html project=project %}
{% endfor %}
</div>

## Other projects

These two are not delivery case studies. They are listed separately,
with their label, because they show what I learn and build.

<div class="other-grid" markdown="1">

<div class="other-card" markdown="1">

### SineOS — Personal home lab

Personal environment on Debian GNU/Linux 13, XFCE, rootless Podman
5.4.2 and PostgreSQL 18, with hybrid local AI (Ollama with Qwen,
Gemini, DeepSeek) and Obsidian as source of truth. Public repo:
[github.com/ArgenisPadill/SineOS](https://github.com/ArgenisPadill/SineOS).

**Personal home lab, not enterprise production: no SLA, no team,
no client.**

</div>

<div class="other-card" markdown="1">

### Xalapa Events — Academic project (no-code)

Public app for events and digital passes in Softr (no-code): 6
events, a reservation form, a reservations table with an
auto-numbered folio and access control Current / Used, and a digital
pass by email with Gmail. Live:
[cecil3108.softr.app](https://cecil3108.softr.app/).

**Academic project, with fictional events, no payment, no client
and no production.**

</div>

</div>
