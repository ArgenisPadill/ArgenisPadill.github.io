---
layout: default
title: Experiencia
permalink: /experiencia/
lang: es
lang_ref: /en/experience/
---

# Experiencia

Tengo 12+ años de experiencia formal en TI, desde febrero de 2014.

<div class="timeline">
{% for puesto in site.data.experience %}
  {% if puesto.anio %}<span class="timeline-year">{{ puesto.anio }}</span>{% endif %}
  <article class="timeline-item">
    <span class="timeline-dot" aria-hidden="true"></span>
    <p class="timeline-date">{{ puesto.periodo }}</p>
    <h2>{{ puesto.puesto }}{% if puesto.actual %} <span class="badge-current">Actual</span>{% endif %}</h2>
    <p><strong>{{ puesto.organizacion }}</strong></p>
    <p>{{ puesto.alcance }}</p>
    <ul>
    {% for logro in puesto.logros %}
      <li>{{ logro }}</li>
    {% endfor %}
    </ul>
    {% if puesto.casos %}
    <ul class="timeline-cases">
    {% for caso in puesto.casos %}
      <li>{{ caso.titulo }} <span class="timeline-case-link">· <a href="{{ caso.url | relative_url }}">Ver el caso {% include arrow.html dir="right" %}</a></span></li>
    {% endfor %}
    </ul>
    {% endif %}
  </article>
{% endfor %}
<span class="timeline-end" aria-hidden="true"></span>
</div>

<div class="cta-card" markdown="1">

¿Tienes una vacante o un proyecto en mente? Escríbeme.

[Escríbeme](mailto:argenispadill@proton.me){: .btn .btn-primary}
[Descargar CV (PDF)]({{ "/assets/files/cv.pdf" | relative_url }}){: .btn .btn-panel}

</div>
