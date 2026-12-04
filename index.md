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
      <p class="hero-meta">Xalapa, Veracruz, México · Remoto, México y América Latina ·
      Jornada completa · Inicio inmediato</p>
      <p class="hero-actions">
        <a class="btn btn-primary" href="{{ "/proyectos/" | relative_url }}">Ver estudios de caso</a>
        <a class="btn btn-secondary" href="{{ "/contacto/" | relative_url }}">Contacto</a>
      </p>
    </div>
  </div>

  <p class="eyebrow">EN NÚMEROS</p>
  <ul class="metrics">
    <li class="metric"><strong>12+ años</strong><span>De experiencia formal en TI, desde febrero de 2014</span></li>
    <li class="metric"><strong>212</strong><span>Oficialías en la red estatal que dirigí en Registro Civil</span></li>
    <li class="metric"><strong>~150,000</strong><span>CURP validadas con el sistema SIRVER</span></li>
    <li class="metric"><strong>9 → 83+</strong><span>Estaciones biométricas en operación</span></li>
  </ul>
</div>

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

<p class="eyebrow">HABILIDADES</p>

## Habilidades, en resumen

<div class="skills-grid">
{% for grupo in site.data.skills %}
  <div class="skill-box">
    <div class="skill-box-head">
      <span class="skill-icon">{% include skill-icon.html icon=grupo.icon %}</span>
      <h3>{{ grupo.grupo }}</h3>
    </div>
    <ul class="chips">
      {% for item in grupo.items %}<li>{{ item }}</li>{% endfor %}
    </ul>
  </div>
{% endfor %}
</div>

<p><a class="btn btn-secondary btn-small" href="{{ "/sobre-mi/" | relative_url }}">Más sobre mí →</a></p>
