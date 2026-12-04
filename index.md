---
layout: home
title: Inicio
---

<div class="hero">
  <h1>Argenis Alain Gustavo Padilla Córdoba</h1>
  <p class="pitch">Director de Proyectos de TI. Lidero equipos y sistemas de
  misión crítica, del diseño a la operación, con resultados medibles.</p>
  <p>Xalapa, Veracruz, México · Remoto, México y América Latina ·
  Jornada completa · Inicio inmediato</p>

  <ul class="metrics">
    <li class="metric"><strong>12+ años</strong><span>De experiencia formal en TI, desde febrero de 2014</span></li>
    <li class="metric"><strong>212</strong><span>Oficialías en la red estatal que dirigí en Registro Civil</span></li>
    <li class="metric"><strong>~150,000</strong><span>CURP validadas con el sistema SIRVER</span></li>
    <li class="metric"><strong>9 → 83+</strong><span>Estaciones biométricas en operación</span></li>
  </ul>

  <p>
    <a href="{{ "/proyectos/" | relative_url }}">Ver los estudios de caso →</a>
    ·
    <a href="{{ "/contacto/" | relative_url }}">Contacto</a>
  </p>
</div>

## Cómo trabajo

Trabajo por fases y por tareas, con ciclos claros y entregas que se unen
al final. En SESVER trabajábamos en ciclos operativos de 10 días: Nómina
entregaba los archivos cada 10 días y teníamos 10 días para la
conciliación. En Registro Civil se asignaban 3–4 tareas por semana a
cada miembro del equipo; las tareas eran independientes y al entregar
se unían para terminar la tarea principal.

Este portafolio no repite mi CV: lo prueba. Cada estudio de caso muestra
el problema, lo que yo hice, las decisiones que tomé y los resultados.

## Habilidades, en resumen

{% for grupo in site.data.skills %}
- **{{ grupo.grupo }}:** {{ grupo.items | join: ", " }}
{% endfor %}

<p><a href="{{ "/sobre-mi/" | relative_url }}">Más sobre mí →</a></p>
