---
layout: default
title: Proyectos
permalink: /proyectos/
lang: es
lang_ref: /en/projects/
---

# Estudios de caso

Seis estudios de caso, ordenados de más reciente a más antiguo. Cada
uno muestra el problema, lo que yo hice, las decisiones y los
resultados. Lo demás —mi historia completa, puesto por puesto— está
en la [línea de experiencia]({{ "/experiencia/" | relative_url }}).

{% assign ordered = site.projects | sort: "date" | reverse %}
<div class="projects-grid">
{% for project in ordered %}
  {% include project-card.html project=project %}
{% endfor %}
</div>

## Otros proyectos

Estos dos no son estudios de caso de entrega. Se incluyen aparte,
con su etiqueta, porque muestran lo que aprendo y construyo.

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

<div class="other-card" markdown="1">

### Xalapa Events — Proyecto académico (no-code)

App pública de eventos y pases digitales en Softr (no-code): 6 eventos,
formulario de reservación, tabla de reservaciones con folio
autonumérico y control de acceso Vigente / Utilizado, y pase digital
por correo con Gmail. En vivo:
[cecil3108.softr.app](https://cecil3108.softr.app/).

**Proyecto académico, con eventos ficticios, sin pago, sin cliente
y sin producción.**

</div>

</div>
