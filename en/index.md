---
layout: home
title: Home
lang: en
lang_ref: /
---

<div class="hero">
  <div class="hero-grid">
    <div class="hero-copy">
      <p class="hero-availability">Available for opportunities</p>
      <h1>Argenis Padilla</h1>
      <!-- BORRADOR R2 (6 dic 2026): el titular es el borrador de la auditoría, pendiente de confirmación de Argenis. -->
      <p class="hero-headline">Technology that solves. Systems that endure.</p>
      <p class="hero-description"><span class="pitch-highlight">IT Project Director</span>. I lead teams and mission-critical
      systems, from design to operations, with measurable results.</p>
      <p class="hero-actions">
        <a class="btn btn-primary" href="{{ "/en/projects/" | relative_url }}">Explore projects</a>
        <a class="btn btn-secondary" href="{{ "/assets/files/cv-en.pdf" | relative_url }}">Download CV</a>
      </p>
    </div>
    <figure class="hero-portrait">
      <img src="{{ "/assets/images/profile-editorial.jpg" | relative_url }}" alt="Portrait of Argenis Padilla" width="567" height="709">
    </figure>
  </div>
</div>

<section class="home-section" markdown="1">
<p class="eyebrow">IMPACT IN NUMBERS</p>

## Impact in numbers

<ul class="metrics">
    <li class="metric"><span class="metric-label">YEARS</span><strong>12+ years</strong><span>Since February 2014</span></li>
    <li class="metric"><span class="metric-label">OFFICES</span><strong>212</strong><span>Statewide network of the Civil Registry</span></li>
    <li class="metric"><span class="metric-label">CURP</span><strong>~150,000</strong><span>Validated with the SIRVER system</span></li>
    <li class="metric"><span class="metric-label">STATIONS</span><strong>9 → 83+</strong><span>Biometric, in operation</span></li>
  </ul>
</section>

<section class="home-section" markdown="1">
<p class="eyebrow">FEATURED CASE STUDIES</p>

## Featured case studies

<div class="projects-grid">
{% assign sirver = site.projects_en | where: "url", "/en/projects/01-sirver/" | first %}
{% include project-card.html project=sirver featured=true %}
{% assign dispersion = site.projects_en | where: "url", "/en/projects/02-dispersion-nomina/" | first %}
{% include project-card.html project=dispersion %}
{% assign biometrico = site.projects_en | where: "url", "/en/projects/03-despliegue-biometrico/" | first %}
{% include project-card.html project=biometrico %}
</div>

<p><a class="btn btn-secondary" href="{{ "/en/projects/" | relative_url }}">View all case studies {% include arrow.html dir="right" %}</a></p>
</section>

<section class="home-band" markdown="1">
<div class="home-band-inner" markdown="1">
<p class="eyebrow">SPECIALIZATION</p>

## Specialization

{% assign gestion = site.data.skills_en | where: "grupo", "IT Management and Leadership" | first %}
{% assign datos = site.data.skills_en | where: "grupo", "Data and BI" | first %}
{% assign infra = site.data.skills_en | where: "grupo", "Infrastructure" | first %}
{% assign desarrollo = site.data.skills_en | where: "grupo", "Development and Backend" | first %}
{% assign ia = site.data.skills_en | where: "grupo", "Applied AI and Knowledge Management (home lab / personal)" | first %}
{% assign idiomas = site.data.skills_en | where: "grupo", "Languages" | first %}

<div class="bento-grid">
  <div class="skill-box bento-main">
    <div class="skill-box-head">
      <span class="skill-icon">{% include skill-icon.html icon="server" %}</span>
      <h3>Infrastructure and technology leadership</h3>
    </div>
    <p class="bento-evidence">212 offices · operations and continuity</p>
    <h4>IT Management and Leadership</h4>
    <ul class="chips">
      {% for item in gestion.items %}<li>{{ item }}</li>{% endfor %}
    </ul>
    <h4>Infrastructure</h4>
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
      <h3>University teaching</h3>
    </div>
    <p>Adjunct Professor at Universidad UX since March 2026. I teach database, operating systems and servers, IT support and web design courses, among others.</p>
  </div>
  <div class="skill-box">
    <div class="skill-box-head">
      <span class="skill-icon">{% include skill-icon.html icon="globe" %}</span>
      <h3>{{ idiomas.grupo }}</h3>
    </div>
    <p class="skills-lang">{{ idiomas.items[0] }}</p>
  </div>
</div>

<p><a class="btn btn-secondary btn-small" href="{{ "/en/about/" | relative_url }}">More about me {% include arrow.html dir="right" %}</a></p>
</div>
</section>

<section class="home-section" markdown="1">
<p class="eyebrow">CAREER</p>

## Career

Over 12 years of formal IT experience since February 2014. Head of
Information Technology at the Dirección General del Registro Civil
del Estado de Veracruz (January 2025 – August 2026), leading the
statewide network of 212 offices and a team of 5 people. Today
Adjunct Professor at Universidad UX since March 2026.

<ul class="trajectory-list">
{% for puesto in site.data.experience_en limit:3 %}
  <li><strong>{{ puesto.puesto }}</strong> — {{ puesto.organizacion }} <span>{{ puesto.periodo }}</span></li>
{% endfor %}
</ul>

<p><a class="btn btn-secondary" href="{{ "/en/experience/" | relative_url }}">View full experience {% include arrow.html dir="right" %}</a></p>
</section>

<section class="home-section" markdown="1">
<p class="eyebrow">METHODOLOGY</p>

## Methodology

<ol class="method-phases">
<li><strong>Analysis</strong></li>
<li><strong>Design</strong></li>
<li><strong>Implementation</strong></li>
<li><strong>Operations</strong></li>
</ol>

I work in phases and by tasks, with clear cycles and deliverables
that come together at the end. At SESVER we worked in 10-day
operating cycles: Payroll delivered the files every 10 days and we
had 10 days for reconciliation. At the Civil Registry, 3–4 tasks per
week were assigned to each team member; the tasks were independent
and, once delivered, they came together to complete the main task.
</section>

<section class="home-section" markdown="1">
<p class="eyebrow">TECHNOLOGY LAB</p>

## Technology lab

<div class="other-grid" markdown="1">

<div class="other-card" markdown="1">

<p class="other-card-head"><svg class="other-card-icon" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="3" width="20" height="7" rx="2"/><rect x="2" y="14" width="20" height="7" rx="2"/><line x1="6" y1="6.5" x2="6.01" y2="6.5"/><line x1="6" y1="17.5" x2="6.01" y2="17.5"/></svg><span class="other-tag">HOME LAB · PERSONAL</span></p>

### SineOS — Personal home lab

Personal environment on Debian GNU/Linux 13, XFCE, rootless Podman
5.4.2 and PostgreSQL 18, with hybrid local AI (Ollama with Qwen,
Gemini, DeepSeek) and Obsidian as source of truth. Public repo:
[github.com/ArgenisPadill/SineOS](https://github.com/ArgenisPadill/SineOS).

**Personal home lab, not enterprise production: no SLA, no team,
no client.**

</div>

</div>

<div class="projects-grid">
{% assign learn = site.projects_en | where: "url", "/en/projects/06-learn-english/" | first %}
{% include project-card.html project=learn %}
</div>
</section>

<section class="home-section" markdown="1">
<p class="eyebrow">EDUCATION AND TEACHING</p>

## Education and teaching

Master's in Data Science for Business (Universidad Tecnológica
Latinoamericana en Línea, UTEL) and Bachelor's Degree in
Information Technology and Systems Engineering (Universidad del
Valle de México, UVM). Continuing education with certificate of
completion: 284 hours. Adjunct Professor at Universidad UX since
March 2026.

<p><a class="btn btn-secondary" href="{{ "/en/about/" | relative_url }}">More about me {% include arrow.html dir="right" %}</a></p>
</section>

<section class="home-band" markdown="1">
<div class="home-band-inner" markdown="1">
<p class="eyebrow">CONTACT</p>

## Contact

<div class="cta-card" markdown="1">

Do you have a vacancy or a project in mind? Write to me.

[Write to me](mailto:argenispadill@proton.me){: .btn .btn-primary}
[Download CV (PDF)]({{ "/assets/files/cv-en.pdf" | relative_url }}){: .btn .btn-panel}

</div>
</div>
</section>
