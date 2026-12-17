---
layout: home
title: I lead product teams. I still write code.
description: "I'm Mark Brown, a Principal PM Manager on Azure Cosmos DB. Explore the database products I've helped ship, the software I build, and my work on AI agents."
image: /assets/img/mark-head.jpg
---

<div class="home-intro">
  <h1>{{ page.title | escape }}</h1>
  <p>I bring an engineer's perspective to product leadership. At Microsoft, I lead teams building cloud database platforms and developer experiences, and stay close to customers by building software myself.</p>
</div>

{% include case-studies.html %}

<section class="section-block leadership" id="leadership" aria-labelledby="leadership-title">
  <div>
    <h2 id="leadership-title">Product leadership</h2>
    <p>Over the past decade, I've led teams of <strong>3 to 6 people</strong>. I mentor senior and principal colleagues, work with engineers on platform decisions, and bring developer feedback into our roadmap.</p>
    <p><a class="text-link" href="{{ '/about/' | relative_url }}">My path from engineering to product <span aria-hidden="true">→</span></a></p>
  </div>
  <div class="launches">
    <p>Here are three capabilities I helped bring to market on Azure Cosmos DB.</p>
    <article>
      <h3>Multi-region writes</h3>
      <p>With multi-master support, applications can write to Cosmos DB in multiple regions, closer to their users, instead of routing every write to one region.</p>
    </article>
    <article>
      <h3>Cosmos DB Mirroring</h3>
      <p>Teams can analyze their operational data in Microsoft Fabric without building and maintaining a separate pipeline to copy it into OneLake.</p>
    </article>
    <article>
      <h3>Cosmos DB in Fabric</h3>
      <p>Developers can create a Cosmos DB database inside a Fabric workspace and build applications alongside their analytics.</p>
    </article>
    <a class="text-link" href="https://devblogs.microsoft.com/cosmosdb/cosmos-db-fabric-mirroring-ga/">Read the Fabric launch announcement <span aria-hidden="true">↗</span></a>
  </div>
</section>

<section class="section-block" id="developer-experience" aria-labelledby="developer-title">
  <h2 id="developer-title">Developer strategy and adoption</h2>
  <p>I help our product managers connect with customers through the documentation they write and the code they share. I oversee Azure Cosmos DB documentation, manage our public GitHub organization, and created the Developer Hub, Samples Gallery, and team blog.</p>
  <dl class="developer-sites">
    <dt><a href="https://cosmosdb.microsoft.com/">Developer Hub <span aria-hidden="true">↗</span></a></dt>
    <dd><strong>Where do I start?</strong> Pick a language, find the SDK, and run a first query.</dd>
    <dt><a href="https://learn.microsoft.com/azure/cosmos-db/">Documentation <span aria-hidden="true">↗</span></a></dt>
    <dd><strong>How does it work?</strong> Explore partitioning, consistency, and the trade-offs behind database design decisions.</dd>
    <dt><a href="https://azurecosmosdb.github.io/gallery/">Samples Gallery <span aria-hidden="true">↗</span></a></dt>
    <dd><strong>How would I build this?</strong> Find working code from Microsoft and the community, from data migration to AI applications.</dd>
    <dt><a href="https://github.com/AzureCosmosDB">Azure Cosmos DB on GitHub <span aria-hidden="true">↗</span></a></dt>
    <dd><strong>Can I try it myself?</strong> Run the samples, work through hands-on workshops, and contribute to the tools our team publishes.</dd>
    <dt><a href="https://devblogs.microsoft.com/cosmosdb/">Azure Cosmos DB Blog <span aria-hidden="true">↗</span></a></dt>
    <dd><strong>What's changed?</strong> Read release announcements and technical guidance from the people building the database.</dd>
  </dl>
</section>

<section class="section-block vision" aria-labelledby="vision-title">
  <h2 id="vision-title">How do you know an AI agent is getting better?</h2>
  <div>
    <p>A trace tells you what an agent did. It doesn't tell you whether changing the model, memory, or workflow helped more travelers complete a booking.</p>
    <p>I wrote a product vision for measuring those outcomes and built a travel workshop with a working example of the approach.</p>
    <div class="link-group">
      {% capture vision_url %}{% post_url 2026-11-18-beyond-observability-agent-optimization %}{% endcapture %}
      <a class="text-link" href="{{ vision_url | relative_url }}">Read the vision <span aria-hidden="true">→</span></a>
      <a class="text-link" href="{{ '/projects/' | relative_url }}#travel-multi-agent-workshop">Explore the workshop <span aria-hidden="true">→</span></a>
    </div>
  </div>
</section>
