---
layout: page
title: Blog
permalink: /blog/
description:
---

<ul class="post-index">
  {% for post in site.posts %}
    <li class="post-item">
      <h2>
        {% if post.redirect == blank %}
          <a href="{{ post.url | relative_url }}">{{ post.title }}</a>
        {% elsif post.redirect contains '://' %}
          <a href="{{ post.redirect }}">{{ post.title }}</a>
        {% else %}
          <a href="{{ post.redirect | relative_url }}">{{ post.title }}</a>
        {% endif %}
      </h2>
      <p class="post-meta">{{ post.date | date: '%B %-d, %Y' }}</p>
      {% if post.description %}
        <p class="post-summary">{{ post.description }}</p>
      {% endif %}
    </li>
  {% endfor %}
</ul>

{% if site.posts.size == 0 %}

  <p>No blog posts yet.</p>
{% endif %}
