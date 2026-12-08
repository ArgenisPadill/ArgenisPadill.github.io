---
layout: default
title: Experience
permalink: /en/experience/
lang: en
lang_ref: /experiencia/
---

# Experience

I have 12+ years of formal IT experience, since February 2014.

<div class="timeline">
{% for puesto in site.data.experience_en %}
  {% if puesto.anio %}<span class="timeline-year">{{ puesto.anio }}</span>{% endif %}
  <article class="timeline-item">
    <span class="timeline-dot" aria-hidden="true"></span>
    <p class="timeline-date">{{ puesto.periodo }}</p>
    <h2>{{ puesto.puesto }}{% if puesto.actual %} <span class="badge-current">Current</span>{% endif %}</h2>
    <p><strong>{{ puesto.organizacion }}</strong></p>
    <p>{{ puesto.alcance }}</p>
    {% if puesto.resultado %}
    <p class="timeline-result"><span class="timeline-result-label">Key result</span>{{ puesto.resultado }}</p>
    {% endif %}
    {% assign resto_logros = puesto.logros | where_exp: "logro", "logro != puesto.resultado" %}
    {% if resto_logros.size > 0 %}
    <ul>
    {% for logro in resto_logros %}
      <li>{{ logro }}</li>
    {% endfor %}
    </ul>
    {% endif %}
    {% if puesto.casos %}
    <ul class="timeline-cases">
    {% for caso in puesto.casos %}
      <li>{{ caso.titulo }} <span class="timeline-case-link">· <a href="{{ caso.url | relative_url }}">See the case {% include arrow.html dir="right" %}</a></span></li>
    {% endfor %}
    </ul>
    {% endif %}
  </article>
{% endfor %}
<span class="timeline-end" aria-hidden="true"></span>
</div>

<div class="cta-card" markdown="1">

Do you have a vacancy or a project in mind? Write to me.

[Write to me](mailto:argenispadill@hotmail.com){: .btn .btn-primary}
[Download CV (PDF)]({{ "/assets/files/cv-en.pdf" | relative_url }}){: .btn .btn-panel}

</div>
