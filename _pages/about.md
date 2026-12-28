---
layout: group
title: Home
permalink: /
description: Our research focuses on combustion modelling for low- and zero-carbon fuels and the cooling of electric machines. We use machine learning to develop surrogate models that accelerate simulations of reacting flows and heat transfer.
---
<div class="pagehead">
  <div class="wrap">
    <div class="kicker">Queen Mary University of London</div>
    <h1 style="margin-top:.65rem;font-size:clamp(2rem,4.4vw,3.9rem);max-width:28ch">Reactive Flows, Scientific AI and Sustainable Propulsion</h1>
    <p>Our research focuses on combustion modelling for low- and zero-carbon fuels and the cooling of electric machines. We use machine learning to develop surrogate models that accelerate simulations of reacting flows and heat transfer.</p>
    <div class="actions">
      <a href="/research/">Explore our research <span aria-hidden="true">→</span></a>
      <a href="/join/">Open positions <span aria-hidden="true">→</span></a>
    </div>
  </div>
</div>

<section id="themes" class="wrap block themes">
  <div class="rowhead"><h2>Research themes</h2><a href="/projects/">Research projects</a></div>
  <div class="theme-pair">
    <a href="/research/#reactive-flows">
      <span class="theme-index" aria-hidden="true">01</span>
      <h3>Combustion and reactive flows</h3>
      <p>We study the fundamental combustion properties of ammonia and hydrogen, including ignition delay and laminar burning velocity. We model liquid ammonia sprays and plasma-assisted combustion, and use scientific machine learning to develop reduced-order models of chemical kinetics and quantify their uncertainty.</p>
      <span class="read-theme">Explore reactive flows <span aria-hidden="true">→</span></span>
    </a>
    <a href="/research/#thermal-management">
      <span class="theme-index" aria-hidden="true">02</span>
      <h3>Oil cooling of electric motors</h3>
      <p>We investigate how oil jets and sprays remove heat from the windings of high-power-density electric motors. We combine experiments and flow simulations with scientific machine learning to quantify uncertainty in heat transfer predictions and optimise nozzle design and placement.</p>
      <span class="read-theme">Explore motor cooling <span aria-hidden="true">→</span></span>
    </a>
  </div>
</section>

<section class="band">
  <div class="wrap block leader">
    <img src="/assets/img/prof_pic.jpg" alt="Dr Amin Paykani" width="240" height="274" loading="lazy">
    <div>
      <span class="kicker">Principal investigator</span>
      <h2>Dr Amin Paykani</h2>
      <p>Reader in Sustainable Propulsion Systems and Research Lead for the Centre for Intelligent Transport at Queen Mary University of London.</p>
      <p>He coordinates <a href="/projects/#grant-ascend">ASCEND</a>, a €3.7 million European doctoral network that will train 12 researchers in modelling for clean energy and propulsion.</p>
      <div class="actions"><a href="/cv/">About Amin Paykani</a><a href="/team/">Meet the group</a></div>
    </div>
  </div>
</section>

<section class="wrap block updates">
  <div class="rowhead"><h2>Recent news</h2><a href="/news/">All news</a></div>
  <div class="news-scroll" role="region" aria-label="Recent news, newest first" id="news-feed" tabindex="0">
    {% include recent.html %}
  </div>
  <div class="actions" id="news-controls" hidden style="display:none">
    <button type="button" aria-controls="news-feed" data-step="-1" style="color:var(--teal);min-height:44px"><span aria-hidden="true">↑</span> Newer updates</button>
    <button type="button" aria-controls="news-feed" data-step="1" style="color:var(--teal);min-height:44px">Older updates <span aria-hidden="true">↓</span></button>
  </div>
  <script>
  (() => {
    const feed = document.getElementById('news-feed');
    const controls = document.getElementById('news-controls');
    const [up, down] = controls.querySelectorAll('button');
    const refresh = () => {
      const end = feed.scrollHeight - feed.clientHeight;
      controls.hidden = end <= 1;
      controls.style.display = controls.hidden ? 'none' : 'flex';
      up.disabled = feed.scrollTop <= 1;
      down.disabled = feed.scrollTop >= end - 1;
      for (const button of [up, down]) button.style.opacity = button.disabled ? '0.75' : '1';
    };
    for (const button of [up, down]) {
      button.addEventListener('click', () => {
        feed.scrollBy({
          top: Number(button.dataset.step) * Math.max(1, feed.clientHeight - 48),
          behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'
        });
      });
    }
    feed.addEventListener('scroll', refresh, {passive:true});
    window.addEventListener('resize', refresh);
    window.addEventListener('load', refresh);
    if (document.fonts) document.fonts.ready.then(refresh);
    refresh();
  })();
  </script>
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
