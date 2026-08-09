---
layout: default
title: home
permalink: /
description: MSc Computer Science student working on language models, machine learning, and intelligent systems.
og_title: "Lukas Probst | I work in machine learning research and engineering."
og_image_alt: "Lukas Probst. I work in machine learning research and engineering."
---

<div class="home">
  <section class="hero" aria-labelledby="hero-title">
    <div class="hero-copy">
      <p class="eyebrow">MSc Computer Science · KIT</p>
      <h1 id="hero-title">I work in machine learning research and engineering.</h1>
      <p class="hero-intro">
        I'm Lukas, a final-year Computer Science master's student at
        <a href="https://www.kit.edu/english/">Karlsruhe Institute of Technology (KIT)</a>.
        My interests span machine learning, software engineering, and intelligent systems.
        I'm particularly interested in language models and putting research ideas into practice.
      </p>
      <div class="hero-links" aria-label="Contact and profiles">
        <a href="mailto:info@lukasprobst.com">Email me <span aria-hidden="true">↗</span></a>
        <a href="https://github.com/probstlukas">GitHub <span aria-hidden="true">↗</span></a>
        <a href="https://www.linkedin.com/in/lukas-probst">LinkedIn <span aria-hidden="true">↗</span></a>
      </div>
    </div>

    <figure class="hero-figure">
      <img
        src="{{ '/assets/img/prof_pic.jpg' | relative_url }}"
        alt="Working with an ALOHA robot setup and simulation"
      >
      <figcaption>Connecting robot hardware and simulation at KIT.</figcaption>
    </figure>

  </section>

  <section class="home-section current-section" aria-labelledby="current-title">
    <div class="section-label">
      <p class="eyebrow">Now & next</p>
    </div>
    <div class="section-content">
      <h2 id="current-title">Language models at Cambridge</h2>
      <p class="lead">
        For my upcoming master’s thesis, I’ll research language models with
        Cambridge’s <a href="https://ltl.mmll.cam.ac.uk/">Language Technology Lab</a>,
        jointly supervised by
        <a href="https://www.mmll.cam.ac.uk/people/anna-korhonen">Anna Korhonen</a>
        and <a href="https://bmin.ai/">Benjamin Minixhofer</a>.
      </p>
      <p>
        Previously, I worked at Porsche as a Machine Learning Intern. During my
        bachelor’s degree, I worked as a research assistant at KIT and spent an exchange semester at ETH Zurich.
      </p>
    </div>
  </section>

  <section class="home-section work-section" aria-labelledby="work-title">
    <div class="section-heading">
      <div>
        <p class="eyebrow">Selected work</p>
        <h2 id="work-title">Projects</h2>
      </div>
      <a class="section-link" href="{{ '/projects/' | relative_url }}">All projects <span aria-hidden="true">→</span></a>
    </div>

    {% assign featured_projects = site.projects | where: 'featured', true | sort: 'importance' %}
    <div class="featured-projects">
      {% for project in featured_projects %}
        <a
          class="featured-project"
          href="{% if project.redirect %}{{ project.redirect }}{% else %}{{ project.url | relative_url }}{% endif %}"
        >
          <div class="project-image">
            <img src="{{ project.img | relative_url }}" alt="{{ project.image_alt | default: project.title }}">
          </div>
          <div class="project-copy">
            <p class="project-meta">{{ project.year }} · {{ project.kind }}</p>
            <h3>{{ project.title }}</h3>
            <p>{{ project.description }}</p>
            <span class="project-cta">
              {% if project.redirect %}View project ↗{% else %}Read project →{% endif %}
            </span>
          </div>
        </a>
      {% endfor %}
    </div>

  </section>

  <section class="home-section personal-section" aria-labelledby="personal-title">
    <div class="section-label">
      <p class="eyebrow">Away from the screen</p>
    </div>
    <div class="section-content">
      <h2 id="personal-title">Beyond work</h2>
      <p class="lead">
        I lift, run, play the piano, and read widely across fiction, philosophy,
        and nonfiction. I much prefer books, films, and other long-form media to
        short-form feeds. Coffee is a daily ritual, usually moka pot coffee or
        espresso, with the occasional affogato in summer.
      </p>
      <p>
        I try to apply a healthy kind of minimalism to life: not having less for
        its own sake, but noticing how little is actually needed to be happy.
      </p>
    </div>
  </section>

  <section class="contact-band" aria-labelledby="contact-title">
    <p class="eyebrow">Contact</p>
    <h2 id="contact-title">Get in touch.</h2>
    <p>
      If you would like to discuss research, engineering, or a potential
      opportunity, feel free to send me an email.
    </p>
    <a href="mailto:info@lukasprobst.com">info@lukasprobst.com <span aria-hidden="true">↗</span></a>
  </section>
</div>
