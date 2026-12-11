---
layout: about
title: Home
permalink: /
subtitle: >
  Scientific AI &amp; Computational Engineering for Energy and Propulsion<br>
  <a href="https://www.sems.qmul.ac.uk/">School of Engineering and Materials Science</a> ·
  <a href="https://www.qmul.ac.uk/">Queen Mary University of London</a>
profile: false
news: false
selected_papers: false
social: false
---

<div class="pg-hero">
  <div>
    <p class="pg-lead">We combine physics-based simulation and scientific machine learning to study energy and propulsion systems.</p>
    <p>Our research spans reactive flows, hydrogen and ammonia combustion, and the cooling of electric machines. We develop computational methods and test them against experiments, working with academic and industrial partners.</p>
  </div>
  <figure class="pg-portrait">
    <img src="{{ '/assets/img/prof_pic.jpg' | relative_url }}" alt="Dr Amin Paykani" width="240" height="274">
    <figcaption><strong>Dr Amin Paykani</strong>Group lead<br><a href="{{ '/team/' | relative_url }}">Meet the team</a></figcaption>
  </figure>
</div>

<section class="pg-section" aria-labelledby="research-themes">
  <h2 id="research-themes">Research themes</h2>
  <div class="pg-themes">
    <div class="pg-theme">
      <h3><a href="{{ '/research/#reactive-flows' | relative_url }}">Reactive flows and combustion</a></h3>
      <p>Models of turbulence, chemistry and radiation, including plasma-assisted combustion.</p>
    </div>
    <div class="pg-theme">
      <h3><a href="{{ '/research/#scientific-ml' | relative_url }}">Scientific machine learning</a></h3>
      <p>Efficient models for stiff chemical kinetics, with physical constraints and uncertainty estimates.</p>
    </div>
    <div class="pg-theme">
      <h3><a href="{{ '/research/#sustainable-fuels' | relative_url }}">Hydrogen and ammonia</a></h3>
      <p>Combustion chemistry and spray behaviour for engines, turbines and aviation.</p>
    </div>
    <div class="pg-theme">
      <h3><a href="{{ '/research/#thermal-management' | relative_url }}">Thermal management</a></h3>
      <p>Cooling of electric machines through CFD, experiments and design optimisation.</p>
    </div>
  </div>
</section>

<section class="pg-section" aria-labelledby="recent-news">
  <h2 id="recent-news">Recent news</h2>
  <div class="pg-news-scroll" role="region" aria-labelledby="recent-news" tabindex="0">
    {% include group-news.html %}
  </div>
  <p class="pg-news-link"><a href="{{ '/news/' | relative_url }}">View full news archive</a></p>
</section>

<section class="pg-section" aria-labelledby="funding">
  <h2 id="funding">Funding</h2>
  <div class="pg-funders">
    <img src="{{ '/assets/img/funder-epsrc.jpg' | relative_url }}" alt="EPSRC" loading="lazy">
    <img src="{{ '/assets/img/funder-royal-society.jpg' | relative_url }}" alt="The Royal Society" loading="lazy">
    <img src="{{ '/assets/img/funder-leverhulme.jpg' | relative_url }}" alt="The Leverhulme Trust" loading="lazy">
    <img src="{{ '/assets/img/funder-horizon-europe.jpg' | relative_url }}" alt="Horizon Europe" loading="lazy">
  </div>
  <p class="pg-small">Our research is supported by EPSRC, the Royal Society, the Leverhulme Trust and Horizon Europe, alongside industrial partners.</p>
</section>
