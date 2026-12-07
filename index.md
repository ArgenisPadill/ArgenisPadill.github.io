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
      <p class="hero-specialty">Liderazgo tecnológico para sistemas de misión crítica</p>
      <!-- Titular aprobado por Argenis el 6 dic 2026 (decisión 6, auditoría 01): «Tecnología que resuelve. Sistemas que perduran.» -->
      <p class="hero-headline">Tecnología que resuelve. Sistemas que perduran.</p>
      <p class="hero-description">Busco un puesto de Director de Proyectos de TI, en remoto,
      en México y Latinoamérica (GMT-6). Hoy soy profesor de asignatura en la Universidad UX.</p>
      <p class="hero-actions">
        <a class="btn btn-primary" href="{{ "/proyectos/" | relative_url }}">Explorar proyectos</a>
        <a class="btn btn-secondary" href="{{ "/assets/files/cv.pdf" | relative_url }}">Descargar CV en español (PDF)</a>
      </p>
    </div>
    <figure class="hero-portrait">
      <img src="{{ "/assets/images/profile-editorial.jpg" | relative_url }}" alt="Retrato de Argenis Padilla" width="567" height="709">
    </figure>
  </div>
</div>

<section class="home-section" markdown="1">
<p class="eyebrow">01</p>

## Impacto en cifras

<ul class="metrics">
    <li class="metric"><span class="metric-label">AÑOS</span><strong>12+ años</strong><span>Desde febrero de 2014</span></li>
    <li class="metric"><span class="metric-label">OFICIALÍAS</span><strong>212</strong><span>Red estatal del Registro Civil</span></li>
    <li class="metric"><span class="metric-label">CURP</span><strong>~150,000</strong><span>Validadas con el sistema SIRVER, <span class="nowrap">ene–jul 2026</span></span></li>
    <li class="metric"><span class="metric-label">ESTACIONES</span><strong>9 → 83+</strong><span>Biométricas en operación, ago 2025 – jul 2026</span></li>
  </ul>
</section>

<section class="home-section" markdown="1">
<p class="eyebrow">02</p>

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
<p class="eyebrow">03</p>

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
    <p class="bento-result">Resultado: <a href="{{ "/proyectos/01-sirver/" | relative_url }}">SIRVER</a> — ~150,000 CURP validadas</p>
    <h4>Infraestructura</h4>
    <ul class="chips">
      {% for item in infra.items %}<li>{{ item }}</li>{% endfor %}
    </ul>
    <p class="bento-result">Resultado: <a href="{{ "/proyectos/04-disaster-recovery/" | relative_url }}">Disaster Recovery</a> — servidor de Active Directory recuperado, cero pérdida de datos</p>
  </div>
  <div class="skill-box">
    <div class="skill-box-head">
      <span class="skill-icon">{% include skill-icon.html icon="database" %}</span>
      <h3>{{ datos.grupo }}</h3>
    </div>
    <ul class="chips">
      {% for item in datos.items %}<li>{{ item }}</li>{% endfor %}
    </ul>
    <p class="bento-result">Resultado: <a href="{{ "/proyectos/05-motor-conciliacion/" | relative_url }}">Motor de conciliación</a> — ~2,500 pagos quincenales conciliados, abr–oct 2022</p>
  </div>
  <div class="skill-box">
    <div class="skill-box-head">
      <span class="skill-icon">{% include skill-icon.html icon="code" %}</span>
      <h3>{{ desarrollo.grupo }}</h3>
    </div>
    <ul class="chips">
      {% for item in desarrollo.items %}<li>{{ item }}</li>{% endfor %}
    </ul>
    <p class="bento-result">Resultado: <a href="{{ "/proyectos/02-dispersion-nomina/" | relative_url }}">Dispersión de nómina</a> — ~50,000 pagos quincenales procesados y validados, jun 2018 – feb 2022</p>
  </div>
  <div class="skill-box">
    <div class="skill-box-head">
      <span class="skill-icon">{% include skill-icon.html icon="chip" %}</span>
      <h3>{{ ia.grupo }}</h3>
    </div>
    <ul class="chips">
      {% for item in ia.items %}<li>{{ item }}</li>{% endfor %}
    </ul>
    <p class="bento-result">Resultado: <a href="{{ "/proyectos/06-learn-english/" | relative_url }}">Learn English</a> — app en vivo, piloto sin validar</p>
  </div>
  <div class="skill-box">
    <div class="skill-box-head">
      <span class="skill-icon">{% include skill-icon.html icon="users" %}</span>
      <h3>Docencia universitaria</h3>
    </div>
    <p>Profesor de asignatura en la Universidad UX desde marzo de 2026. Imparto materias de bases de datos, sistemas operativos y servidores, soporte a las tecnologías de la información y diseño web, entre otras.</p>
  </div>
</div>

{% comment %} B2 (auditoría 03, V04): Idiomas ya no es baldosa del Bento; queda como línea de información complementaria debajo de la rejilla, con el mismo texto de los datos. {% endcomment %}
<p class="bento-lang-line">{{ idiomas.items[0] }}</p>

<p><a class="btn btn-secondary btn-small" href="{{ "/sobre-mi/" | relative_url }}">Más sobre mí {% include arrow.html dir="right" %}</a></p>
</div>
</section>

<section class="home-section" markdown="1">
<p class="eyebrow">04</p>

## Trayectoria

<ul class="trajectory-list">
  <li><strong>2014</strong> — Inicio formal en TI: comienzo de la experiencia profesional en tecnología, en febrero de 2014.</li>
  <li><strong>2025</strong> — Jefe de TI del Registro Civil: al frente de la red estatal de 212 oficialías; con SIRVER se validaron ~150,000 CURP.</li>
  <li><strong>2026</strong> — Docente en la Universidad UX: profesor de asignatura desde marzo de 2026.</li>
</ul>

<p><a class="btn btn-secondary" href="{{ "/experiencia/" | relative_url }}">Ver experiencia completa {% include arrow.html dir="right" %}</a></p>
</section>

<section class="home-section" markdown="1">
<p class="eyebrow">05</p>

## Metodología

<ol class="method-phases method-flow">
<li><strong>Análisis</strong><p>Diagnóstico del problema y del alcance: qué se necesita resolver y con qué datos se cuenta.</p><p class="method-deliverable">Entregable: diagnóstico</p></li>
<li><strong>Diseño</strong><p>Diseño de la solución y de la estructura de datos antes de escribir código.</p><p class="method-deliverable">Entregable: diseño</p></li>
<li><strong>Implementación</strong><p>Construcción del sistema en tareas independientes que se unen al final para completar el trabajo.</p><p class="method-deliverable">Entregable: construcción</p></li>
<li><strong>Operación</strong><p>Verificación de los resultados y operación del sistema en producción.</p><p class="method-deliverable">Entregable: verificación</p></li>
</ol>

<p class="method-note">En la práctica, los ciclos son operativos: en SESVER trabajábamos en ciclos de 10 días —Nómina entregaba los archivos cada 10 días y teníamos 10 días para la conciliación— y en Registro Civil se asignaban 3–4 tareas por semana a cada miembro del equipo.</p>
</section>

<section class="home-section" markdown="1">
<p class="eyebrow">06</p>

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

<p class="lab-status">Estado: Home lab personal</p>

<p><a class="btn btn-primary" href="https://github.com/ArgenisPadill/SineOS">Ver repositorio {% include arrow.html dir="right" %}</a></p>

</div>

</div>

<div class="projects-grid">
{% assign learn = site.projects | where: "url", "/proyectos/06-learn-english/" | first %}
{% include project-card.html project=learn %}
</div>

<p class="lab-status">Estado: Proyecto personal en desarrollo — piloto sin validar</p>

<p><a class="btn btn-primary" href="https://learn-english-sine.web.app">Abrir la app en vivo {% include arrow.html dir="right" %}</a> <a class="btn btn-secondary" href="https://github.com/ArgenisPadill/Learn-English">Ver repositorio</a></p>
</section>

<section class="home-section" markdown="1">
<p class="eyebrow">07</p>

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
<p class="eyebrow">08</p>

## Contacto

<div class="cta-card" markdown="1">

Busco un puesto de Director de Proyectos de TI, en remoto, en México y Latinoamérica. Si tienes una vacante o un proyecto de ese tipo en mente, hablemos.

[Escríbeme](mailto:argenispadill@proton.me){: .btn .btn-primary}
[Descargar CV en español (PDF)]({{ "/assets/files/cv.pdf" | relative_url }}){: .btn .btn-panel}

</div>
</div>
</section>
