---
layout: default
title: Projects
permalink: /en/projects/
lang: en
lang_ref: /proyectos/
---

# Case studies

{% comment %}
  Lote A4 (auditoría 02, decisión 11): light category filters.
  Without JS all cases are shown; with JS, assets/js/project-filters.js
  filters without reloading and without changing links or URLs. The
  styles (.project-filter-bar, .card-tags) live in
  assets/css/main.scss (lote A6), so the tags are styled on the home
  page too.
{% endcomment %}

<div class="project-filter-bar" data-project-filters role="group" aria-label="Filter by category">
  <button type="button" data-filter="all" aria-pressed="true" class="is-active">All</button>
  <button type="button" data-filter="infraestructura" aria-pressed="false">Infrastructure</button>
  <button type="button" data-filter="datos" aria-pressed="false">Data</button>
  <button type="button" data-filter="desarrollo" aria-pressed="false">Development</button>
  <button type="button" data-filter="personal" aria-pressed="false">Personal</button>
</div>

{% assign ordered = site.projects_en | sort: "path" %}
<div class="projects-grid">
{% for project in ordered %}
  {% assign odd = forloop.index | modulo: 2 %}
  {% if odd == 1 %}
  {% include project-card.html project=project featured=true %}
  {% else %}
  {% include project-card.html project=project %}
  {% endif %}
{% endfor %}
</div>

## Other project

<div class="other-grid" markdown="1">

<div class="other-card" markdown="1">

<p class="other-card-head"><svg class="other-card-icon" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="3" width="20" height="7" rx="2"/><rect x="2" y="14" width="20" height="7" rx="2"/><line x1="6" y1="6.5" x2="6.01" y2="6.5"/><line x1="6" y1="17.5" x2="6.01" y2="17.5"/></svg><span class="other-tag">HOME LAB · PERSONAL</span></p>

### SineOS — Personal home lab

Personal environment on Debian GNU/Linux 13, XFCE, rootless Podman
5.4.2 and PostgreSQL 18, with hybrid local AI (Ollama with Qwen,
Gemini, DeepSeek) and Obsidian as source of truth. Public repo:
[github.com/ArgenisPadill/SineOS](https://github.com/ArgenisPadill/SineOS).

**Personal home lab, not enterprise production: no SLA, no team,
no client.**

</div>

</div>

<script src="{{ "/assets/js/project-filters.js" | relative_url }}" defer></script>
