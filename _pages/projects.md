---
layout: page
title: Projects
permalink: /projects/
description: Research, coursework, and experiments across machine learning and intelligent systems.
nav: true
nav_order: 2
display_categories: [academic, personal]
---

<div class="project-index">
  {% for category in page.display_categories %}
    {% assign categorized_projects = site.projects | where: 'category', category %}
    {% assign sorted_projects = categorized_projects | sort: 'importance' %}
    <section class="project-group" id="{{ category }}" aria-labelledby="{{ category }}-title">
      <div class="project-group-heading">
        <p class="eyebrow">{{ category }}</p>
        <h2 id="{{ category }}-title">
          {% if category == 'academic' %}Research & coursework{% else %}Experiments & hackathons{% endif %}
        </h2>
      </div>

      <div class="project-list">
        {% for project in sorted_projects %}
          <a
            class="project-row"
            href="{% if project.redirect %}{{ project.redirect }}{% else %}{{ project.url | relative_url }}{% endif %}"
          >
            <div class="project-row-image">
              <img src="{{ project.img | relative_url }}" alt="{{ project.image_alt | default: project.title }}">
            </div>
            <div class="project-row-copy">
              <p class="project-meta">{{ project.year }} · {{ project.kind }}</p>
              <h3>{{ project.title }}</h3>
              <p>{{ project.description }}</p>
              {% if project.tags %}
                <ul class="project-tags" aria-label="Topics">
                  {% for tag in project.tags %}
                    <li>{{ tag }}</li>
                  {% endfor %}
                </ul>
              {% endif %}
            </div>
            <span class="project-arrow" aria-hidden="true">{% if project.redirect %}↗{% else %}→{% endif %}</span>
          </a>
        {% endfor %}
      </div>
    </section>

{% endfor %}

</div>
