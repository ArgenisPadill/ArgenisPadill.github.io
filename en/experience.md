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
    <ul>
    {% for logro in puesto.logros %}
      <li>{{ logro }}</li>
    {% endfor %}
    </ul>
  </article>
{% endfor %}
<span class="timeline-end" aria-hidden="true"></span>
</div>
