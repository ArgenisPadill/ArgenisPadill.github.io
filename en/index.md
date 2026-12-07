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
      <p class="hero-specialty">Technology leadership for mission-critical systems</p>
      <!-- Headline approved by Argenis on 6 Dec 2026 (decision 6, audit 01): «Technology that solves. Systems that endure.» -->
      <p class="hero-headline">Technology that solves. Systems that endure.</p>
      <p class="hero-description">I'm looking for an IT Project Director role, remote, in
      Mexico and Latin America (GMT-6). Today I'm an Adjunct Professor at Universidad UX.</p>
      <p class="hero-actions">
        <a class="btn btn-primary" href="{{ "/en/projects/" | relative_url }}">Explore projects</a>
        <a class="btn btn-secondary" href="{{ "/assets/files/cv-en.pdf" | relative_url }}">Download CV in English (PDF)</a>
      </p>
    </div>
    <figure class="hero-portrait">
      <img src="{{ "/assets/images/profile-editorial.jpg" | relative_url }}" alt="Portrait of Argenis Padilla" width="567" height="709">
    </figure>
  </div>
</div>

<section class="home-section" markdown="1">
<p class="eyebrow">01</p>

## Impact in numbers

<ul class="metrics">
    <li class="metric"><span class="metric-label">YEARS</span><strong>12+ years</strong><span>Since February 2014</span></li>
    <li class="metric"><span class="metric-label">OFFICES</span><strong>212</strong><span>Statewide network of the Civil Registry</span></li>
    <li class="metric"><span class="metric-label">CURP</span><strong>~150,000</strong><span>Validated with the SIRVER system, <span class="nowrap">Jan–Jul 2026</span></span></li>
    <li class="metric"><span class="metric-label">STATIONS</span><strong>9 → 83+</strong><span>Biometric, in operation, Aug 2025 – Jul 2026</span></li>
  </ul>
</section>

<section class="home-section" markdown="1">
<p class="eyebrow">02</p>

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
<p class="eyebrow">03</p>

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
    <p class="bento-result">Result: <a href="{{ "/en/projects/01-sirver/" | relative_url }}">SIRVER</a> — ~150,000 CURP validated</p>
    <h4>Infrastructure</h4>
    <ul class="chips">
      {% for item in infra.items %}<li>{{ item }}</li>{% endfor %}
    </ul>
    <p class="bento-result">Result: <a href="{{ "/en/projects/04-disaster-recovery/" | relative_url }}">Disaster Recovery</a> — Active Directory server recovered, zero data loss</p>
  </div>
  <div class="skill-box">
    <div class="skill-box-head">
      <span class="skill-icon">{% include skill-icon.html icon="database" %}</span>
      <h3>{{ datos.grupo }}</h3>
    </div>
    <ul class="chips">
      {% for item in datos.items %}<li>{{ item }}</li>{% endfor %}
    </ul>
    <p class="bento-result">Result: <a href="{{ "/en/projects/05-motor-conciliacion/" | relative_url }}">Financial Reconciliation Engine</a> — ~2,500 biweekly payments reconciled, Apr–Oct 2022</p>
  </div>
  <div class="skill-box">
    <div class="skill-box-head">
      <span class="skill-icon">{% include skill-icon.html icon="code" %}</span>
      <h3>{{ desarrollo.grupo }}</h3>
    </div>
    <ul class="chips">
      {% for item in desarrollo.items %}<li>{{ item }}</li>{% endfor %}
    </ul>
    <p class="bento-result">Result: <a href="{{ "/en/projects/02-dispersion-nomina/" | relative_url }}">Payroll Disbursement</a> — ~50,000 biweekly payments processed and validated, Jun 2018 – Feb 2022</p>
  </div>
  <div class="skill-box">
    <div class="skill-box-head">
      <span class="skill-icon">{% include skill-icon.html icon="chip" %}</span>
      <h3>{{ ia.grupo }}</h3>
    </div>
    <ul class="chips">
      {% for item in ia.items %}<li>{{ item }}</li>{% endfor %}
    </ul>
    <p class="bento-result">Result: <a href="{{ "/en/projects/06-learn-english/" | relative_url }}">Learn English</a> — live app, unvalidated pilot</p>
  </div>
  <div class="skill-box">
    <div class="skill-box-head">
      <span class="skill-icon">{% include skill-icon.html icon="users" %}</span>
      <h3>University teaching</h3>
    </div>
    <p>Adjunct Professor at Universidad UX since March 2026. I teach database, operating systems and servers, IT support and web design courses, among others.</p>
  </div>
</div>

{% comment %} B2 (audit 03, V04): Languages is no longer a Bento tile; it stays as a complementary info line below the grid, with the same text from the data. {% endcomment %}
<p class="bento-lang-line">{{ idiomas.items[0] }}</p>

<p><a class="btn btn-secondary btn-small" href="{{ "/en/about/" | relative_url }}">More about me {% include arrow.html dir="right" %}</a></p>
</div>
</section>

<section class="home-section" markdown="1">
<p class="eyebrow">04</p>

## Career

<ul class="trajectory-list">
  <li><strong>2014</strong> — Formal start in IT: beginning of professional technology experience, in February 2014.</li>
  <li><strong>2025</strong> — Head of IT at the Civil Registry: leading the statewide network of 212 offices; SIRVER validated ~150,000 CURP.</li>
  <li><strong>2026</strong> — Lecturer at Universidad UX: adjunct professor since March 2026.</li>
</ul>

<p><a class="btn btn-secondary" href="{{ "/en/experience/" | relative_url }}">View full experience {% include arrow.html dir="right" %}</a></p>
</section>

<section class="home-section" markdown="1">
<p class="eyebrow">05</p>

## Methodology

<ol class="method-phases method-flow">
<li><strong>Analysis</strong><p>Diagnosis of the problem and its scope: what needs solving and what data is available.</p><p class="method-deliverable">Deliverable: diagnosis</p></li>
<li><strong>Design</strong><p>Design of the solution and of the data structure before writing code.</p><p class="method-deliverable">Deliverable: design</p></li>
<li><strong>Implementation</strong><p>Building the system in independent tasks that come together at the end to complete the work.</p><p class="method-deliverable">Deliverable: construction</p></li>
<li><strong>Operations</strong><p>Verification of results and operation of the system in production.</p><p class="method-deliverable">Deliverable: verification</p></li>
</ol>

<p class="method-note">In practice, the cycles are operational: at SESVER we worked in 10-day cycles —Payroll delivered the files every 10 days and we had 10 days for reconciliation— and at the Civil Registry, 3–4 tasks per week were assigned to each team member.</p>
</section>

<section class="home-section" markdown="1">
<p class="eyebrow">06</p>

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

<p class="lab-status">Status: Personal home lab</p>

<p><a class="btn btn-primary" href="https://github.com/ArgenisPadill/SineOS">View repository {% include arrow.html dir="right" %}</a></p>

</div>

</div>

<div class="projects-grid">
{% assign learn = site.projects_en | where: "url", "/en/projects/06-learn-english/" | first %}
{% include project-card.html project=learn %}
</div>

<p class="lab-status">Status: Personal project in development — unvalidated pilot</p>

<p><a class="btn btn-primary" href="https://learn-english-sine.web.app">Open the live app {% include arrow.html dir="right" %}</a> <a class="btn btn-secondary" href="https://github.com/ArgenisPadill/Learn-English">View repository</a></p>
</section>

<section class="home-section" markdown="1">
<p class="eyebrow">07</p>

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
<p class="eyebrow">08</p>

## Contact

<div class="cta-card" markdown="1">

I'm looking for an IT Project Director role, remote, in Mexico and Latin America. If you have a vacancy or a project of that kind in mind, let's talk.

[Write to me](mailto:argenispadill@proton.me){: .btn .btn-primary}
[Download CV in English (PDF)]({{ "/assets/files/cv-en.pdf" | relative_url }}){: .btn .btn-panel}

</div>
</div>
</section>
