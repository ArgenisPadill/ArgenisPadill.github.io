---
layout: default
title: Proyectos
permalink: /proyectos/
lang: es
lang_ref: /en/projects/
---

# Estudios de caso

{% comment %}
  Lote B3 (auditoría 03, decisiones 7, 8 y 10): filtros por área y
  alcance. Sin JS la barra lleva [hidden] y se ven los 6 casos; con JS,
  assets/js/project-filters.js retira [hidden], filtra sin recargar y
  guarda el estado en la URL (?area=…&scope=…). Los estilos
  (.project-filter-bar, .card-tags) viven en assets/css/main.scss
  (lote A6), así las etiquetas se ven con estilo también en el inicio.
  El laboratorio SineOS («Otro proyecto») queda fuera del catálogo
  filtrado: los filtros solo afectan a las 6 tarjetas del grid.
{% endcomment %}

<div class="project-filter-bar" data-project-filters role="group" aria-labelledby="filter-bar-label" hidden>
  <p class="filter-bar-label" id="filter-bar-label">Filtrar estudios de caso</p>
  <div class="filter-group" role="group" aria-labelledby="filter-group-area">
    <span class="filter-group-label" id="filter-group-area">Área</span>
    <button type="button" data-filter-group="area" data-filter="all" aria-pressed="true" class="is-active">Todos</button>
    <button type="button" data-filter-group="area" data-filter="infraestructura" aria-pressed="false">Infraestructura</button>
    <button type="button" data-filter-group="area" data-filter="datos" aria-pressed="false">Datos</button>
    <button type="button" data-filter-group="area" data-filter="desarrollo" aria-pressed="false">Desarrollo</button>
  </div>
  <div class="filter-group" role="group" aria-labelledby="filter-group-scope">
    <span class="filter-group-label" id="filter-group-scope">Alcance</span>
    <button type="button" data-filter-group="scope" data-filter="all" aria-pressed="true" class="is-active">Todos</button>
    <button type="button" data-filter-group="scope" data-filter="institucional" aria-pressed="false">Institucional</button>
    <button type="button" data-filter-group="scope" data-filter="personal" aria-pressed="false">Personal</button>
  </div>
  <p class="filter-count" data-filter-count aria-live="polite">6 de 6 estudios de caso</p>
</div>

<p class="filter-empty" data-filter-empty aria-live="polite" hidden>Ningún estudio de caso coincide con estos filtros. <button type="button" data-filter-reset>Restablecer filtros</button></p>

{% assign ordered = site.projects | sort: "path" %}
<div class="projects-grid">
{% for project in ordered %}
  {% comment %} B2 (auditoría 03, V03): la tarjeta editorial grande es solo para SIRVER. {% endcomment %}
  {% if project.url contains "01-sirver" %}
  {% include project-card.html project=project featured=true %}
  {% else %}
  {% include project-card.html project=project %}
  {% endif %}
{% endfor %}
</div>

## Otro proyecto

<div class="other-grid" markdown="1">

<div class="other-card" markdown="1">

<p class="other-card-head"><svg class="other-card-icon" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="3" width="20" height="7" rx="2"/><rect x="2" y="14" width="20" height="7" rx="2"/><line x1="6" y1="6.5" x2="6.01" y2="6.5"/><line x1="6" y1="17.5" x2="6.01" y2="17.5"/></svg><span class="other-tag">HOME LAB · PERSONAL</span></p>

### SineOS — Home lab personal

Entorno personal sobre Debian GNU/Linux 13, XFCE, Podman 5.4.2
rootless y PostgreSQL 18, con IA híbrida local (Ollama con Qwen,
Gemini, DeepSeek) y Obsidian como fuente de verdad. Repo público:
[github.com/ArgenisPadill/SineOS](https://github.com/ArgenisPadill/SineOS).

**Home lab personal, no producción empresarial: sin SLA, sin equipo
ni cliente.**

</div>

</div>

<script src="{{ "/assets/js/project-filters.js" | relative_url }}" defer></script>
