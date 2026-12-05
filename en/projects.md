---
layout: default
title: Projects
permalink: /en/projects/
lang: en
lang_ref: /proyectos/
---

# Case studies

{% assign ordered = site.projects_en | sort: "date" | reverse %}
<div class="projects-grid">
{% for project in ordered %}
  {% include project-card.html project=project featured=forloop.first %}
{% endfor %}
</div>

## Other project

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
