---
layout: home
title: Inicio
lang: es
lang_ref: /en/
---

<div class="hero">
  <div class="hero-top">
    <img class="hero-avatar" src="{{ "/assets/images/profile.jpg" | relative_url }}" alt="Foto de Argenis Alain Gustavo Padilla Córdoba" width="160" height="160">
    <div class="hero-text">
      <h1>Argenis Alain Gustavo Padilla Córdoba</h1>
      <p class="pitch">Director de <span class="pitch-highlight">Proyectos de TI</span>. Lidero equipos y sistemas de
      misión crítica, del diseño a la operación, con resultados medibles.</p>
      <ul class="hero-pills">
        <li><svg class="hero-pill-icon" width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>Xalapa, Veracruz, México</li>
        <li><svg class="hero-pill-icon" width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>Remoto, México y América Latina</li>
        <li><svg class="hero-pill-icon" width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>Jornada completa</li>
        <li><svg class="hero-pill-icon" width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>Inicio inmediato</li>
      </ul>
      <p class="hero-actions">
        <a class="btn btn-primary" href="{{ "/proyectos/" | relative_url }}">Ver estudios de caso</a>
        <a class="btn btn-secondary" href="{{ "/contacto/" | relative_url }}">Contacto</a>
      </p>
    </div>
  </div>

  <p class="eyebrow">EN NÚMEROS</p>
  <ul class="metrics">
    <li class="metric"><span class="metric-label">AÑOS</span><strong>12+ años</strong><span>Desde febrero de 2014</span></li>
    <li class="metric"><span class="metric-label">OFICIALÍAS</span><strong>212</strong><span>Red estatal del Registro Civil</span></li>
    <li class="metric"><span class="metric-label">CURP</span><strong>~150,000</strong><span>Validadas con el sistema SIRVER</span></li>
    <li class="metric"><span class="metric-label">ESTACIONES</span><strong>9 → 83+</strong><span>Biométricas en operación</span></li>
  </ul>
</div>

<section class="home-section" markdown="1">
<p class="eyebrow">MÉTODO</p>

## Cómo trabajo

Trabajo por fases y por tareas, con ciclos claros y entregas que se unen
al final. En SESVER trabajábamos en ciclos operativos de 10 días: Nómina
entregaba los archivos cada 10 días y teníamos 10 días para la
conciliación. En Registro Civil se asignaban 3–4 tareas por semana a
cada miembro del equipo; las tareas eran independientes y al entregar
se unían para terminar la tarea principal.

Este portafolio no repite mi CV: lo prueba. Cada estudio de caso muestra
el problema, lo que yo hice, las decisiones que tomé y los resultados.
</section>

<section class="home-band" markdown="1">
<div class="home-band-inner" markdown="1">
<p class="eyebrow">HABILIDADES</p>

## Habilidades, en resumen

<div class="skills-grid">
{% for grupo in site.data.skills %}
  <div class="skill-box">
    <div class="skill-box-head">
      <span class="skill-icon">{% include skill-icon.html icon=grupo.icon %}</span>
      <h3>{{ grupo.grupo }}</h3>
    </div>
    {% if grupo.nota %}<p class="skills-note"><span class="skills-note-icon">{% include skill-icon.html icon="award" %}</span>{{ grupo.items[0] }}</p>{% elsif grupo.linea %}<p class="skills-lang">{{ grupo.items[0] }}</p>{% else %}<ul class="chips">
      {% for item in grupo.items %}<li>{{ item }}</li>{% endfor %}
    </ul>{% endif %}
  </div>
{% endfor %}
</div>

<p><a class="btn btn-secondary btn-small" href="{{ "/sobre-mi/" | relative_url }}">Más sobre mí {% include arrow.html dir="right" %}</a></p>
</div>
</section>
