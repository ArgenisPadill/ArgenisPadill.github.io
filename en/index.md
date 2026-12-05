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
      <ul class="hero-pills">
        <li><svg class="hero-pill-icon" width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>Xalapa, Veracruz, Mexico</li>
        <li><svg class="hero-pill-icon" width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>Remote, Mexico and Latin America</li>
        <li><svg class="hero-pill-icon" width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>Full-time</li>
        <li><svg class="hero-pill-icon" width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>Immediate start</li>
      </ul>
      <p class="hero-actions">
        <a class="btn btn-primary" href="{{ "/en/projects/" | relative_url }}">View case studies</a>
        <a class="btn btn-secondary" href="{{ "/en/contact/" | relative_url }}">Contact</a>
      </p>
    </div>
  </div>

  <p class="eyebrow">BY THE NUMBERS</p>
  <ul class="metrics">
    <li class="metric"><span class="metric-label">YEARS</span><strong>12+ years</strong><span>Since February 2014</span></li>
    <li class="metric"><span class="metric-label">OFFICES</span><strong>212</strong><span>Statewide network of the Civil Registry</span></li>
    <li class="metric"><span class="metric-label">CURP</span><strong>~150,000</strong><span>Validated with the SIRVER system</span></li>
    <li class="metric"><span class="metric-label">STATIONS</span><strong>9 → 83+</strong><span>Biometric, in operation</span></li>
  </ul>
</div>

<section class="home-section" markdown="1">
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
</section>

<section class="home-band" markdown="1">
<div class="home-band-inner" markdown="1">
<p class="eyebrow">SKILLS</p>

## Skills at a glance

<div class="skills-grid">
{% for grupo in site.data.skills_en %}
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

<p><a class="btn btn-secondary btn-small" href="{{ "/en/about/" | relative_url }}">More about me {% include arrow.html dir="right" %}</a></p>
</div>
</section>
