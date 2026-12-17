---
layout: page
title: Portfolio
permalink: /projects/
heading: "Selected product and platform work"
intro: "These are decisions I've made about cloud data platforms, tools I've built to solve customer problems, and ideas I'm testing with working software."
description: "Mark Brown's work on workload optimization and customer retention, agent analytics, and reverse ETL with Microsoft Fabric and Azure Cosmos DB."
---

<section class="portfolio-section" aria-labelledby="featured-projects-title">
  <div class="section-heading">
    <h2 id="featured-projects-title">Case studies</h2>
  </div>
  {% assign studies = site.data.projects | where: 'home', true %}
  <ul class="inline-links">
    {% for project in studies %}
      <li><a href="#{{ project.id }}">{{ project.short_name | escape }} <span aria-hidden="true">↓</span></a></li>
    {% endfor %}
  </ul>
  {% for project in studies %}
    {% include project.html project=project %}
  {% endfor %}
</section>

<section class="section-block" aria-labelledby="shared-projects-title">
  <h2 id="shared-projects-title">Open source and technical explorations</h2>
  {% assign featured_projects = site.data.projects | where: 'featured', true | where: 'home', false %}
  {% for project in featured_projects %}
    {% include project.html project=project %}
  {% endfor %}
</section>

<section class="section-block" aria-labelledby="supporting-projects-title">
  <div class="section-heading">
    <div>
      <h2 id="supporting-projects-title">Architecture &amp; deployment</h2>
    </div>
  </div>
  <p class="section-intro">Focused examples that make infrastructure choices and distributed-systems trade-offs easier to explore.</p>
  <div class="supporting-projects">
    {% assign supporting_projects = site.data.projects | where: 'featured', false %}
    {% for project in supporting_projects %}
      {% include project.html project=project compact=true %}
    {% endfor %}
  </div>
</section>

<div class="portfolio-end">
  <p>These projects include work by many people. I've described my own role rather than claiming the whole effort.</p>
  <a class="text-link" href="https://github.com/markjbrown">More on GitHub <span aria-hidden="true">↗</span></a>
</div>
