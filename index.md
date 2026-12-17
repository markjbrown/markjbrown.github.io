---
layout: home
title: I lead product teams. I still write code.
description: "I'm Mark Brown, a Principal PM Manager on Azure Cosmos DB. I lead product teams working on Microsoft Fabric integration and developer experience."
image: /assets/img/mark-head.jpg
---

<div class="home-intro">
  <h1>{{ page.title | escape }}</h1>
  <p>I lead product teams at Microsoft focused on Azure Cosmos DB, Fabric integration, and developer experience. I build software to understand where customers get stuck and what we should change.</p>
</div>

<section class="section-block leadership" id="leadership" aria-labelledby="leadership-title">
  <h2 id="leadership-title">How I lead</h2>
  <p>Our starter samples showed how to use a database. Developers evaluating Cosmos DB wanted to see something closer to the application they planned to build.</p>
  <p>I shared what our usage data told us about the workloads customers were building. A PM on my team took the lead on a new set of samples based on those workloads.</p>
  <p><a class="text-link" href="{{ '/about/' | relative_url }}#principles-title">My leadership principles <span aria-hidden="true">→</span></a></p>
</section>

{% include case-studies.html %}

<section class="section-block leadership" id="developer-experience" aria-labelledby="developer-title">
  <h2 id="developer-title">Giving every product manager a way to reach developers</h2>
  <p>When a PM helps one customer solve a problem, I want the next thousand developers to benefit. I draw on my experience as an engineer and community builder to create systems that help our whole product team drive adoption.</p>
  <p>A PM can turn a customer question into a working example on <a href="https://github.com/AzureCosmosDB">GitHub</a> and explain the trade-offs in our <a href="https://learn.microsoft.com/azure/cosmos-db/">documentation</a>. Developers can try the approach in their own applications and tell the PM where it falls short.</p>
  <p>I created the <a href="https://cosmosdb.microsoft.com/">Developer Hub</a>, <a href="https://azurecosmosdb.github.io/gallery/">Samples Gallery</a>, and <a href="https://devblogs.microsoft.com/cosmosdb/">team blog</a> to bring that work to developers as they evaluate and adopt Cosmos DB.</p>
  <h3>Keeping a migration path open</h3>
  <p>When our migration tool was headed for retirement, I worked with community contributors to launch an <a href="{{ '/projects/' | relative_url }}#data-migration-tool">open-source replacement</a>. I'm its lead maintainer. Contributors can add support for new data sources without rewriting the core tool.</p>
  <p class="post-meta">Project totals as of December 16, 2026: <a href="https://github.com/AzureCosmosDB/data-migration-desktop-tool/releases">229,670 release downloads</a>, 212 stars, and 74 forks.</p>
</section>

<section class="section-block" aria-labelledby="technical-title">
  <h2 id="technical-title">Technical explorations</h2>
  {% assign demo = site.data.projects | where: 'id', 'documentdb-local-to-multicloud' | first %}
  {% include study.html project=demo %}
</section>
