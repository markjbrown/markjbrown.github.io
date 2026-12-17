---
layout: page
title: About
permalink: /about/
eyebrow: About me
heading: "A product leader with an engineer's perspective."
description: "Mark Brown's approach to product and team leadership, shaped by engineering, cloud architecture, developer marketing, and community."
image: /assets/img/mark-head.jpg
---

<div class="about-intro">
  <div class="prose">
    <p class="lead">I'm Mark Brown, a Principal PM Manager on Microsoft's Azure Cosmos DB team. I lead product managers and work with engineers on the choices that shape how customers use our database.</p>
    <p>I taught myself to write software in 1992. My first application automated work in a resort's accounting department using a beta of Microsoft Access 1.0. I still like to start with the person doing the work and find out what's getting in their way.</p>
  </div>
  <figure class="about-portrait">
    <img src="{{ '/assets/img/mark-head.jpg' | relative_url }}" alt="Mark Brown smiling outdoors" width="2000" height="1571">
    <figcaption>Curiosity has been the through line.</figcaption>
  </figure>
</div>

<section class="about-section" aria-labelledby="today-title">
  <div class="section-label"><h2 id="today-title">What I lead today</h2></div>
  <div class="prose">
    <p>My work spans Microsoft Fabric integration and developer experience. Over the past decade, I've managed teams of three to six people and mentored senior and principal colleagues across product and engineering.</p>
    <p>I owned pricing and feature scope for Cosmos DB in Microsoft Fabric and Cosmos DB Mirroring. I also helped shape how we explained the choice to customers. A team adding analytics to a production database had different needs from one building an application inside Fabric.</p>
    <p>My years in engineering and developer communities taught me how much a working example can do for someone evaluating a platform. Today I <a href="{{ '/' | relative_url }}#developer-experience">build systems that give every PM that reach</a>. I oversee Cosmos DB documentation and manage our public <a href="https://github.com/AzureCosmosDB">GitHub organization</a> so PMs can share what they learn from one customer with many more.</p>
    <p><a class="text-link" href="{{ '/projects/' | relative_url }}#cosmos-fabric-samples">How customer usage inspired a new way to search Fabric data <span aria-hidden="true">→</span></a></p>
  </div>
</section>

<section class="about-section" aria-labelledby="career-title">
  <div class="section-label"><h2 id="career-title">What shaped me</h2></div>
  <div class="career-list">
    <div class="career-entry">
      <p class="eyebrow">2016–present · Microsoft</p>
      <h3>Product management &amp; team leadership</h3>
      <p>I returned to Microsoft in early 2016, worked on Azure Networking, and then joined Cosmos DB. I helped bring multi-region writes to market so applications could write data closer to users around the world.</p>
    </div>
    <div class="career-entry">
      <p class="eyebrow">2014–2016 · Solliance</p>
      <h3>Cloud architecture, close to customers</h3>
      <p>As a Cloud Architect at Solliance, I built Azure solutions for customers and returned to hands-on engineering full time. During this period, I was recognized as an Azure MVP.</p>
    </div>
    <div class="career-entry">
      <p class="eyebrow">2000–2014 · Microsoft</p>
      <h3>Platforms, developer marketing &amp; community</h3>
      <p>My first Microsoft chapter spanned early mobile and tablet platforms, Virtual Earth and Bing Maps, and the Web Platform team behind IIS, ASP.NET, and WebMatrix. I worked in developer community and evangelism, including as Community Manager for Azure MVPs and Insiders, and in product marketing for Azure Websites and Cache during Azure's early growth.</p>
    </div>
    <div class="career-entry">
      <p class="eyebrow">1992 · Engineering foundations</p>
      <h3>Building business software</h3>
      <p>That first accounting application led me into business-process integration, web development, and message-based e-commerce systems.</p>
    </div>
  </div>
</section>

<section class="about-section" aria-labelledby="principles-title">
  <div class="section-label"><h2 id="principles-title">How I lead</h2></div>
  <div class="principles-list">
    <div><h3>Make the problem clear.</h3><p>Our PMs knew how to help customers redesign workloads that had become slow or expensive. The retention challenge was getting that help to more customers than we could reach one at a time. That's why I built <a href="{{ '/projects/' | relative_url }}#coda">CODA</a>.</p></div>
    <div><h3>Create room for others.</h3><p>When I reviewed our starter samples, I shared what the usage data told us about the applications customers were building. A PM took ownership of translating that insight into a new set of examples. My contribution was helping the PM see the problem from the perspective of a developer evaluating Cosmos DB.</p></div>
    <div><h3>Keep the feedback loop short.</h3><p>I want PMs to hear from developers directly. A runnable example gives both sides something specific to test and discuss.</p></div>
  </div>
</section>

<section class="connect-note" aria-labelledby="connect-title">
  <h2 id="connect-title">Continue the conversation.</h2>
  <p>Find my professional background, public work, and speaking topics.</p>
  <ul class="inline-links">
    {% for link in site.profile_links %}<li><a href="{{ link.url }}">{{ link.title | escape }} <span aria-hidden="true">↗</span></a></li>{% endfor %}
  </ul>
</section>
