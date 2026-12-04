---
layout: default
title: Projects
permalink: /en/projects/
lang: en
lang_ref: /proyectos/
---

# Case studies

Six case studies, ordered from most recent to oldest. Each one shows
the problem, what I did, the decisions and the results. Everything
else — my full story, role by role — is on the
[experience timeline]({{ "/en/experience/" | relative_url }}).

{% assign ordered = site.projects_en | sort: "date" | reverse %}
<div class="projects-grid">
{% for project in ordered %}
  {% include project-card.html project=project featured=forloop.first %}
{% endfor %}
</div>

## Other project

This one is not a delivery case study. It is listed separately,
with its label, because it shows what I learn and build.

<div class="other-grid" markdown="1">

<div class="other-card" markdown="1">

### SineOS — Personal home lab

Personal environment on Debian GNU/Linux 13, XFCE, rootless Podman
5.4.2 and PostgreSQL 18, with hybrid local AI (Ollama with Qwen,
Gemini, DeepSeek) and Obsidian as source of truth. Public repo:
[github.com/ArgenisPadill/SineOS](https://github.com/ArgenisPadill/SineOS).

**Personal home lab, not enterprise production: no SLA, no team,
no client.**

</div>

</div>
