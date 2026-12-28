---
layout: group
title: Projects and funding
description: Research grants, facilities and outcomes in combustion and electric propulsion.
permalink: /projects/
---
<div class="pagehead"><div class="wrap"><h1>Projects and funding</h1><p><a href="#current">Current and forthcoming projects</a> · <a href="#completed">Completed projects</a></p></div></div>
<div class="wrap inner">
{% comment %}
  One block per grant. Left column: funder and scheme. Right column: title, a sentence on the work, then the facts.
  Worth adding to each entry when you have them to hand: the grant reference, the award value, and the start and end dates.
  Completed grants can go in a second list under a "Completed" heading, using the same block.
{% endcomment %}

<h2 id="current">Current and forthcoming projects</h2>
<div class="pg-list">
  <section class="pg-item" aria-labelledby="grant-ascend">
    <div class="pg-item-label"><strong>European Union</strong>Horizon Europe<br>MSCA Doctoral Network</div>
    <div>
      <h3 id="grant-ascend">ASCEND</h3>
      <p>Queen Mary coordinates ASCEND (Next-Generation Accelerated and Scalable Modelling Frameworks for Chemically Reactive Flows). The network will train 12 doctoral researchers to use AI and high-performance computing to model reactive flows for clean energy and propulsion.</p>
      <p class="pg-details"><strong>Role:</strong> Coordinator<br><strong>Project period:</strong> March 2027 to February 2031<br>
      <strong>Network funding:</strong> €3.7 million<br>
      <strong>Doctoral positions:</strong> applications open February 2027, starting September 2027 (<a href="/join/#ascend-phds">two positions at Queen Mary</a>)</p>
      <p class="pg-details"><a href="https://www.sems.qmul.ac.uk/news/7518/queen-mary-to-lead-3-7m-european-doctoral-network-advancing-ai-accelerated-modelling-for-clean-energy-and-propulsion/">Queen Mary announcement</a></p>
    </div>
  </section>

  <section class="pg-item" aria-labelledby="grant-leverhulme">
    <div class="pg-item-label"><strong>The Leverhulme Trust</strong>Research Project Grant</div>
    <div>
      <h3 id="grant-leverhulme">Understanding enhancement pathways of non-equilibrium reactive plasmas</h3>
      <p>With the York Plasma Institute, we study how short electrical pulses change the chemical reactions that help hydrogen and ammonia mixtures ignite.</p>
      <p class="pg-details"><strong>Role:</strong> Principal investigator<br>
      <strong>Project period:</strong> August 2026 to July 2028</p>
    </div>
  </section>

  <section class="pg-item" aria-labelledby="grant-idla">
    <div class="pg-item-label"><strong>EPSRC</strong>Industrial Doctoral Landscape Award<br>with Dyson Technology</div>
    <div>
      <h3 id="grant-idla">Machine Learning-Driven Thermal Optimisation for High-Power Density Electric Motors</h3>
      <p>A four-year PhD studentship combining experiments, CFD and physics-informed machine learning to develop direct oil-cooling of electric motor windings.</p>
      <p class="pg-details"><strong>Role:</strong> Principal investigator<br>
      <strong>Start:</strong> October 2027 (<a href="/join/#dyson-phd">PhD details</a>)</p>
    </div>
  </section>

  <section class="pg-item" aria-labelledby="grant-ispf">
    <div class="pg-item-label"><strong>The Royal Society</strong>International Science Partnerships Fund</div>
    <div>
      <h3 id="grant-ispf">Liquid-ammonia sprays, with Kyushu University</h3>
      <p>Computational fluid dynamics and machine learning for liquid-ammonia direct-injection sprays, in collaboration with Kyushu University, Japan.</p>
      <p class="pg-details"><strong>Project period:</strong> January 2025 to December 2027</p>
    </div>
  </section>
</div>

<section class="past-work" aria-labelledby="completed">
  <h2 id="completed">Completed projects</h2>
  <article id="oil-rig" class="grant-story">
    <div>
      <p class="kicker">Royal Society Research Grant · 2023–2025</p>
      <h3>Oil-jet cooling of electric motors</h3>
      <p>Where should a jet of oil strike a motor winding to remove the most heat? This grant enabled us to build a test rig at Queen Mary University of London to study how oil reaches the copper end windings of electric traction motors.</p>
      <p>We used the rig to investigate cooling with multiple nozzles. Alongside these experiments, we simulated how nozzle diameter, orientation and oil flow rate affect heat transfer.</p>
      <p class="pg-small">Grant reference <strong>RGS&#92;R1&#92;231009</strong></p>
      <p class="pg-details"><a href="/publications/oil-jets/">Multi-nozzle experiments</a> · <a href="/publications/cooling-design/">Oil-jet simulations</a></p>
    </div>
    <figure><a href="/assets/img/qmul-oil-rig.jpg"><img src="/assets/img/qmul-oil-rig.jpg" width="768" height="1024" loading="lazy" alt="Transparent cylindrical enclosure with oil supply lines and nozzle mounts on the motor test bench"></a><figcaption>Oil-jet cooling test rig at Queen Mary University of London.</figcaption></figure>
  </article>
  <article id="ammonia-ml" class="grant-story">
    <div>
      <p class="kicker">EPSRC New Investigator Award · 2021–2023</p>
      <h3>Optimal fuel blends for ammonia fuelled thermal propulsion systems</h3>
      <p>Ammonia burns slowly in air. How much does adding hydrogen change the speed of the flame? This award at the University of Hertfordshire laid the foundations for our work on machine learning for ammonia combustion.</p>
      <p>We trained models to predict laminar burning velocity across different fuel blends and compared their predictions with published measurements. We later extended this approach to mixtures of ammonia, hydrogen and methane.</p>
      <p class="pg-small">Principal investigator · Dr Amin Paykani<br>February 2021 – September 2023 · £204,704<br><a href="https://ukerc.rl.ac.uk/cgi-bin/ercri5.pl?GChoose=gregsum&amp;GRN=EP%2FT033800%2F1&amp;GrantOrg=37&amp;GrantRegion=9&amp;HTC=101E9C0C&amp;SHTC=54BC61D%3B">EP/T033800/1</a></p>
      <p class="pg-details"><a href="https://doi.org/10.1016/j.egyai.2023.100270">Flame-speed study</a> · <a href="/software/#flame-speed">Data and models for ternary blends</a></p>
    </div>
    <figure><a href="/assets/img/ammonia-hydrogen-speed.png"><img src="/assets/img/ammonia-hydrogen-speed.png" width="872" height="658" loading="lazy" alt="The model curve follows the measured rise and fall in flame speed as the fuel-to-air ratio increases."></a><figcaption>Predicted flame speed (line) and published measurements (symbols) for a fuel blend with 40% hydrogen at 298 K and 1 atm. Üstün et al. (2023).</figcaption></figure>
  </article>
</section>

<section class="pg-section" aria-labelledby="eu-acknowledgement">
  <h2 id="eu-acknowledgement">Acknowledgement</h2>
  <p class="pg-eu"><img src="/assets/img/eu-emblem.jpg" alt="Flag of the European Union" width="90" height="60" loading="lazy"><span>Funded by the European Union</span></p>
  <p class="pg-small pg-intro">ASCEND is funded by the European Union. Views and opinions expressed are however those of the author(s) only and do not necessarily reflect those of the European Union or the European Research Executive Agency (REA). Neither the European Union nor the granting authority can be held responsible for them.</p>
</section>
</div>
