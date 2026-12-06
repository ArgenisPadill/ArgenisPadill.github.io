---
layout: home
title: Inicio
lang: es
lang_ref: /en/
---

<div class="hero">
  <div class="hero-grid">
    <div class="hero-copy">
      <p class="hero-availability">Disponible para oportunidades</p>
      <h1>Argenis Padilla</h1>
      <!-- BORRADOR R2 (6 dic 2026): el titular es el borrador de la auditoría, pendiente de confirmación de Argenis. -->
      <p class="hero-headline">Tecnología que resuelve. Sistemas que perduran.</p>
      <p class="hero-description">Director de Proyectos de TI. Lidero equipos y sistemas de
      misión crítica, del diseño a la operación, con resultados medibles.</p>
      <p class="hero-actions">
        <a class="btn btn-primary" href="{{ "/proyectos/" | relative_url }}">Explorar proyectos</a>
        <a class="btn btn-secondary" href="{{ "/assets/files/cv.pdf" | relative_url }}">Descargar CV</a>
      </p>
    </div>
    <figure class="hero-portrait">
      <img src="{{ "/assets/images/profile-editorial.jpg" | relative_url }}" alt="Retrato de Argenis Padilla" width="567" height="709">
    </figure>
  </div>
</div>

<section class="home-section" markdown="1">
<p class="eyebrow">IMPACTO EN CIFRAS</p>

## Impacto en cifras

<ul class="metrics">
    <li class="metric"><span class="metric-label">AÑOS</span><strong>12+ años</strong><span>Desde febrero de 2014</span></li>
    <li class="metric"><span class="metric-label">OFICIALÍAS</span><strong>212</strong><span>Red estatal del Registro Civil</span></li>
    <li class="metric"><span class="metric-label">CURP</span><strong>~150,000</strong><span>Validadas con el sistema SIRVER</span></li>
    <li class="metric"><span class="metric-label">ESTACIONES</span><strong>9 → 83+</strong><span>Biométricas en operación</span></li>
  </ul>
</section>

<section class="home-section" markdown="1">
<p class="eyebrow">PROYECTOS DESTACADOS</p>

## Proyectos destacados

<div class="projects-grid">
{% assign sirver = site.projects | where: "url", "/proyectos/01-sirver/" | first %}
{% include project-card.html project=sirver featured=true %}
{% assign dispersion = site.projects | where: "url", "/proyectos/02-dispersion-nomina/" | first %}
{% include project-card.html project=dispersion %}
{% assign biometrico = site.projects | where: "url", "/proyectos/03-despliegue-biometrico/" | first %}
{% include project-card.html project=biometrico %}
</div>

<p><a class="btn btn-secondary" href="{{ "/proyectos/" | relative_url }}">Ver todos los estudios de caso {% include arrow.html dir="right" %}</a></p>
</section>

<section class="home-band" markdown="1">
<div class="home-band-inner" markdown="1">
<p class="eyebrow">ESPECIALIZACIÓN</p>

## Especialización

{% assign gestion = site.data.skills | where: "grupo", "Gestión y liderazgo" | first %}
{% assign datos = site.data.skills | where: "grupo", "Datos y BI" | first %}
{% assign infra = site.data.skills | where: "grupo", "Infraestructura" | first %}
{% assign desarrollo = site.data.skills | where: "grupo", "Desarrollo y backend" | first %}
{% assign ia = site.data.skills | where: "grupo", "IA aplicada y gestión del conocimiento (home lab / personal)" | first %}
{% assign idiomas = site.data.skills | where: "grupo", "Idiomas" | first %}

<div class="bento-grid">
  <div class="skill-box bento-main">
    <div class="skill-box-head">
      <span class="skill-icon">{% include skill-icon.html icon="server" %}</span>
      <h3>Infraestructura y liderazgo tecnológico</h3>
    </div>
    <p class="bento-evidence">212 oficialías · operación y continuidad</p>
    <h4>Gestión y liderazgo</h4>
    <ul class="chips">
      {% for item in gestion.items %}<li>{{ item }}</li>{% endfor %}
    </ul>
    <h4>Infraestructura</h4>
    <ul class="chips">
      {% for item in infra.items %}<li>{{ item }}</li>{% endfor %}
    </ul>
  </div>
  <div class="skill-box">
    <div class="skill-box-head">
      <span class="skill-icon">{% include skill-icon.html icon="database" %}</span>
      <h3>{{ datos.grupo }}</h3>
    </div>
    <ul class="chips">
      {% for item in datos.items %}<li>{{ item }}</li>{% endfor %}
    </ul>
  </div>
  <div class="skill-box">
    <div class="skill-box-head">
      <span class="skill-icon">{% include skill-icon.html icon="code" %}</span>
      <h3>{{ desarrollo.grupo }}</h3>
    </div>
    <ul class="chips">
      {% for item in desarrollo.items %}<li>{{ item }}</li>{% endfor %}
    </ul>
  </div>
  <div class="skill-box">
    <div class="skill-box-head">
      <span class="skill-icon">{% include skill-icon.html icon="chip" %}</span>
      <h3>{{ ia.grupo }}</h3>
    </div>
    <ul class="chips">
      {% for item in ia.items %}<li>{{ item }}</li>{% endfor %}
    </ul>
  </div>
  <div class="skill-box">
    <div class="skill-box-head">
      <span class="skill-icon">{% include skill-icon.html icon="users" %}</span>
      <h3>Docencia universitaria</h3>
    </div>
    <p>Profesor de asignatura en la Universidad UX desde marzo de 2026. Imparto materias de bases de datos, sistemas operativos y servidores, soporte a las tecnologías de la información y diseño web, entre otras.</p>
  </div>
  <div class="skill-box">
    <div class="skill-box-head">
      <span class="skill-icon">{% include skill-icon.html icon="globe" %}</span>
      <h3>{{ idiomas.grupo }}</h3>
    </div>
    <p class="skills-lang">{{ idiomas.items[0] }}</p>
  </div>
</div>

<p><a class="btn btn-secondary btn-small" href="{{ "/sobre-mi/" | relative_url }}">Más sobre mí {% include arrow.html dir="right" %}</a></p>
</div>
</section>

<section class="home-section" markdown="1">
<p class="eyebrow">TRAYECTORIA</p>

## Trayectoria

Más de 12 años de experiencia formal en TI desde febrero de 2014.
Jefe de Tecnologías de la Información en la Dirección General del
Registro Civil del Estado de Veracruz (enero de 2025 – agosto de
2026), al frente de la red estatal de 212 oficialías y un equipo de
5 personas. Hoy profesor de asignatura en la Universidad UX desde
marzo de 2026.

<ul class="trajectory-list">
{% for puesto in site.data.experience limit:3 %}
  <li><strong>{{ puesto.puesto }}</strong> — {{ puesto.organizacion }} <span>{{ puesto.periodo }}</span></li>
{% endfor %}
</ul>

<p><a class="btn btn-secondary" href="{{ "/experiencia/" | relative_url }}">Ver experiencia completa {% include arrow.html dir="right" %}</a></p>
</section>

<section class="home-section" markdown="1">
<p class="eyebrow">METODOLOGÍA</p>

## Metodología

<ol class="method-phases">
<li><strong>Análisis</strong></li>
<li><strong>Diseño</strong></li>
<li><strong>Implementación</strong></li>
<li><strong>Operación</strong></li>
</ol>

Trabajo por fases y por tareas, con ciclos claros y entregas que se unen
al final. En SESVER trabajábamos en ciclos operativos de 10 días: Nómina
entregaba los archivos cada 10 días y teníamos 10 días para la
conciliación. En Registro Civil se asignaban 3–4 tareas por semana a
cada miembro del equipo; las tareas eran independientes y al entregar
se unían para terminar la tarea principal.
</section>

<section class="home-section" markdown="1">
<p class="eyebrow">LABORATORIO TECNOLÓGICO</p>

## Laboratorio tecnológico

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

<div class="projects-grid">
{% assign learn = site.projects | where: "url", "/proyectos/06-learn-english/" | first %}
{% include project-card.html project=learn %}
</div>
</section>

<section class="home-section" markdown="1">
<p class="eyebrow">FORMACIÓN Y DOCENCIA</p>

## Formación y docencia

Maestría en Ciencia de Datos para Negocios (Universidad Tecnológica
Latinoamericana en Línea, UTEL) y Licenciatura en Ingeniería en
Tecnologías y Sistemas de Información (Universidad del Valle de
México, UVM). Formación continua con constancia: 284 horas.
Profesor de asignatura en la Universidad UX desde marzo de 2026.

<p><a class="btn btn-secondary" href="{{ "/sobre-mi/" | relative_url }}">Más sobre mí {% include arrow.html dir="right" %}</a></p>
</section>

<section class="home-band" markdown="1">
<div class="home-band-inner" markdown="1">
<p class="eyebrow">CONTACTO</p>

## Contacto

<div class="cta-card" markdown="1">

¿Tienes una vacante o un proyecto en mente? Escríbeme.

[Escríbeme](mailto:argenispadill@proton.me){: .btn .btn-primary}
[Descargar CV (PDF)]({{ "/assets/files/cv.pdf" | relative_url }}){: .btn .btn-panel}

</div>
</div>
</section>
