---
layout: default
title: Projects
permalink: /en/projects/
lang: en
lang_ref: /proyectos/
---

# Case studies

{% comment %}
  Lote B3 (auditoría 03, decisiones 7, 8 y 10): filters by area and
  scope. Without JS the bar carries [hidden] and all 6 cases are shown;
  with JS, assets/js/project-filters.js removes [hidden], filters
  without reloading and saves the state in the URL (?area=…&scope=…).
  The styles (.project-filter-bar, .card-tags) live in
  assets/css/main.scss (lote A6), so the tags are styled on the home
  page too. The SineOS lab ("Other project") stays outside the
  filtered catalogue: the filters only affect the 6 cards in the grid.
{% endcomment %}

<div class="project-filter-bar" data-project-filters role="group" aria-labelledby="filter-bar-label" hidden>
  <p class="filter-bar-label" id="filter-bar-label">Filter case studies</p>
  <div class="filter-group" role="group" aria-labelledby="filter-group-area">
    <span class="filter-group-label" id="filter-group-area">Area</span>
    <button type="button" data-filter-group="area" data-filter="all" aria-pressed="true" class="is-active">All</button>
    <button type="button" data-filter-group="area" data-filter="infraestructura" aria-pressed="false">Infrastructure</button>
    <button type="button" data-filter-group="area" data-filter="datos" aria-pressed="false">Data</button>
    <button type="button" data-filter-group="area" data-filter="desarrollo" aria-pressed="false">Development</button>
  </div>
  <div class="filter-group" role="group" aria-labelledby="filter-group-scope">
    <span class="filter-group-label" id="filter-group-scope">Scope</span>
    <button type="button" data-filter-group="scope" data-filter="all" aria-pressed="true" class="is-active">All</button>
    <button type="button" data-filter-group="scope" data-filter="institucional" aria-pressed="false">Institutional</button>
    <button type="button" data-filter-group="scope" data-filter="personal" aria-pressed="false">Personal</button>
  </div>
  <p class="filter-count" data-filter-count aria-live="polite">6 of 6 case studies</p>
</div>

<p class="filter-empty" data-filter-empty aria-live="polite" hidden>No case studies match these filters. <button type="button" data-filter-reset>Reset filters</button></p>

{% assign ordered = site.projects_en | sort: "path" %}
<div class="projects-grid">
{% for project in ordered %}
  {% comment %} B2 (auditoría 03, V03): the large editorial card is only for SIRVER. {% endcomment %}
  {% if project.url contains "01-sirver" %}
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
