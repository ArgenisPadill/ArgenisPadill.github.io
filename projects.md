---
layout: default
title: Proyectos
permalink: /proyectos/
lang: es
lang_ref: /en/projects/
---

# Estudios de caso

{% assign ordered = site.projects | sort: "date" | reverse %}
<div class="projects-grid">
{% for project in ordered %}
  {% include project-card.html project=project featured=forloop.first %}
{% endfor %}
</div>

## Otro proyecto

<div class="other-grid" markdown="1">

<div class="other-card" markdown="1">

### SineOS — Home lab personal

Entorno personal sobre Debian GNU/Linux 13, XFCE, Podman 5.4.2
rootless y PostgreSQL 18, con IA híbrida local (Ollama con Qwen,
Gemini, DeepSeek) y Obsidian como fuente de verdad. Repo público:
[github.com/ArgenisPadill/SineOS](https://github.com/ArgenisPadill/SineOS).

**Home lab personal, no producción empresarial: sin SLA, sin equipo
ni cliente.**

</div>

</div>
