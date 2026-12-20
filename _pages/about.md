---
layout: group
title: Home
permalink: /
description: Scientific AI and computational engineering for energy and propulsion at Queen Mary University of London.
---
<section class="hero">
  <div class="plume">
    <canvas hidden aria-hidden="true"></canvas>
    <button type="button" hidden aria-label="Pause flame animation"><svg viewBox="0 0 20 20" aria-hidden="true"><path class="playing-icon" d="M5 4h3v12H5zm7 0h3v12h-3z"/><path class="paused-icon" d="M5 3v14l12-7z"/></svg></button>
  </div>
  <script defer src="/assets/js/plume.js"></script>
  <div class="wrap">
    <p class="uni">Queen Mary University of London</p>
    <h1>Scientific AI for energy<br> and propulsion</h1>
    <p class="standfirst">We combine computational engineering, machine learning and experiments to study combustion, low-carbon fuels and electric motor cooling.</p>
    <div class="actions"><a class="button" href="/research/">Explore our research</a><a class="lightlink" href="/join/">Open positions</a></div>
  </div>
</section>

<section id="themes" class="wrap block themes">
  <div class="rowhead"><h2>Research themes</h2><a href="/research/">All research</a></div>
  <div class="theme-pair">
    <a href="/research/#reactive-flows">
      <img class="theme-diagram" src="/assets/img/reactive-flow-modelling.svg" width="1040" height="500" alt="Injector cross-section with a fuel spray, wrinkled flame fronts and a computational mesh leading to a neural network.">
      <h3>Computational reactive flows and AI modelling</h3>
      <p>We model how ammonia, hydrogen and methane burn. We study plasma-assisted combustion and liquid ammonia sprays, and use scientific machine learning to build reduced-order models of chemical kinetics.</p>
    </a>
    <a href="/research/#thermal-management">
      <img class="theme-diagram" src="/assets/img/motor-cooling.svg" width="1040" height="500" alt="A single oil jet strikes the copper end windings and spreads into a thin film.">
      <h3>Thermal management of electric motors</h3>
      <p>We combine experiments and flow simulations to study how liquid jets and sprays cool electric motor windings. We use scientific machine learning to optimise nozzle design, placement and coolant flow rate.</p>
    </a>
  </div>
</section>

<section class="band">
  <div class="wrap block leader">
    <img src="/assets/img/prof_pic.jpg" alt="Dr Amin Paykani" width="240" height="274" loading="lazy">
    <div>
      <span class="kicker">Group lead</span>
      <h2>Dr Amin Paykani</h2>
      <p>Reader in Sustainable Propulsion Systems and Research Lead for the Centre for Intelligent Transport at Queen Mary University of London.</p>
      <p>Our group collaborates with academic and industrial partners to develop and validate predictive computational models, integrating physics-based simulations, data-driven methods and experimental measurements to advance the understanding of reactive flows and thermal transport in sustainable propulsion and energy systems.</p>
      <div class="actions"><a href="/team/">Meet the team</a><a href="/projects/">Our projects</a></div>
    </div>
  </div>
</section>
<section class="wrap block">
  <div class="rowhead"><h2>Recent news</h2><a href="/news/">All news</a></div>
  {% include recent.html limit=5 %}
</section>
<section class="funding">
  <div class="wrap block">
    <div class="rowhead"><h2>Research funders</h2><a href="/projects/">Funded projects</a></div>
    <div class="logos">
      <img src="/assets/img/funder-epsrc.jpg" alt="EPSRC" loading="lazy">
      <img src="/assets/img/funder-royal-society.jpg" alt="The Royal Society" loading="lazy">
      <img src="/assets/img/funder-leverhulme.jpg" alt="The Leverhulme Trust" loading="lazy">
      <div class="pg-eu"><img src="/assets/img/eu-emblem.jpg" alt="European Union emblem" loading="lazy"><span>Funded by the European Union</span></div>
    </div>
  </div>
</section>
