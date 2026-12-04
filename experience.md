---
layout: default
title: Experiencia
permalink: /experiencia/
---

# Experiencia

Línea de experiencia, de más reciente a más antigua. Cada puesto
enlaza con los estudios de caso que lo prueban. La historia completa,
con logros medidos, está en mi CV.

{% for puesto in site.data.experience %}
## {{ puesto.puesto }}

**{{ puesto.organizacion }}** · {{ puesto.periodo }}
{{ puesto.alcance }}

{% for logro in puesto.logros %}
- {{ logro }}
{% endfor %}

{% endfor %}
