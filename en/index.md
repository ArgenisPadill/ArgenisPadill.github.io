---
layout: home
title: Home
lang: en
lang_ref: /
---

<div class="hero">
  <div class="hero-top">
    <img class="hero-avatar" src="{{ "/assets/images/profile.jpg" | relative_url }}" alt="Photo of Argenis Alain Gustavo Padilla Córdoba" width="160" height="160">
    <div class="hero-text">
      <h1>Argenis Alain Gustavo Padilla Córdoba</h1>
      <p class="pitch"><span class="pitch-highlight">IT Project Director</span>. I lead teams and mission-critical
      systems, from design to operations, with measurable results.</p>
      <p class="hero-meta">Xalapa, Veracruz, Mexico · Remote, Mexico and Latin America ·
      Full-time · Immediate start</p>
      <p class="hero-actions">
        <a class="btn btn-primary" href="{{ "/en/projects/" | relative_url }}">View case studies</a>
        <a class="btn btn-secondary" href="{{ "/en/contact/" | relative_url }}">Contact</a>
      </p>
    </div>
  </div>

  <p class="eyebrow">BY THE NUMBERS</p>
  <ul class="metrics">
    <li class="metric"><strong>12+ years</strong><span>Of formal IT experience, since February 2014</span></li>
    <li class="metric"><strong>212</strong><span>Civil registry offices in the statewide network I led at the Civil Registry</span></li>
    <li class="metric"><strong>~150,000</strong><span>CURP validated with the SIRVER system</span></li>
    <li class="metric"><strong>9 → 83+</strong><span>Biometric stations in operation</span></li>
  </ul>
</div>

<p class="eyebrow">METHOD</p>

## How I work

I work in phases and by tasks, with clear cycles and deliverables
that come together at the end. At SESVER we worked in 10-day
operating cycles: Payroll delivered the files every 10 days and we
had 10 days for reconciliation. At the Civil Registry, 3–4 tasks per
week were assigned to each team member; the tasks were independent
and, once delivered, they came together to complete the main task.

This portfolio does not repeat my CV: it proves it. Each case study
shows the problem, what I did, the decisions I made and the results.

<p class="eyebrow">SKILLS</p>

## Skills at a glance

<div class="skills-grid">
{% for grupo in site.data.skills_en %}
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

<p><a class="btn btn-secondary btn-small" href="{{ "/en/about/" | relative_url }}">More about me →</a></p>
