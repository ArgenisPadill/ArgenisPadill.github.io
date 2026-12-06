---
layout: default
title: Proyectos
permalink: /proyectos/
lang: es
lang_ref: /en/projects/
---

# Estudios de caso

{% assign ordered = site.projects | sort: "path" %}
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
