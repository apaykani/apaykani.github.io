---
layout: group
title: Research
permalink: /research/
description: We combine experiments, physics-based modelling and scientific machine learning to study how low- and zero-carbon fuels burn and how oil jets and sprays cool electric machines.
---
<div class="pagehead"><div class="wrap"><h1>Research</h1><p>We combine experiments, physics-based modelling and scientific machine learning to study how low- and zero-carbon fuels burn and how oil jets and sprays cool electric machines.</p></div></div>
<div class="wrap inner research-overview">
  <section class="pg-research" id="reactive-flows" aria-labelledby="reactive-title">
    <div class="pg-research-text">
      <h2 id="reactive-title">Combustion and reactive flows</h2>
      <p id="sustainable-fuels">We study how ammonia and hydrogen ignite and how flames propagate through mixtures of these fuels with air. To interpret flame speed measurements, we model the expansion of spherical flames. We showed how <a href="/publications/#faghih2023cnf">radiative heat loss</a> affects the inferred laminar burning velocity and developed a correction for ammonia–air flames.</p>
      <p id="scientific-ml">To predict laminar burning velocities across a wider range of fuel compositions, pressures and temperatures, we combined <a href="/publications/#ustun2023energyai">experimental data with detailed flame simulations</a>. We then extended this work to <a href="/publications/fuel-blends/">blends of ammonia, hydrogen and methane</a>. Our neural network predicted laminar burning velocity with a mean absolute error of 2.29 cm/s on the test set. In our benchmark, the trained network made about 11,000 predictions in the time the one-dimensional flame solver took to make one.</p>
      <p>We also use machine learning to accelerate the chemistry calculations within reacting flow simulations. Building on our work with <a href="/publications/#ustun2024ijhe">Gaussian processes for hydrogen autoignition</a>, we developed <a href="/publications/chemical-kinetics/">ensembles of neural networks</a> that estimate uncertainty as they advance the chemical state. In zero-dimensional tests, the mean speed-up relative to CVODE was 9.4× for hydrogen–air and 7.2× for ammonia–hydrogen–air.</p>
      <p>For liquid ammonia, spray formation influences how the fuel mixes with air before ignition. With Kyushu University, we are developing <a href="/projects/#grant-ispf">surrogate models for directly injected ammonia sprays</a> to predict spray behaviour from limited experimental and simulation data.</p>
      <p>With the York Plasma Institute, we study <a href="/projects/#grant-leverhulme">plasma-assisted combustion</a>. We investigate how short electrical pulses alter the chemical pathways that lead to ignition in hydrogen and ammonia–hydrogen mixtures.</p>
      <p class="pg-small"><strong>Projects</strong> · <a href="/projects/#grant-ascend">ASCEND</a> · <a href="/projects/#grant-leverhulme">Plasma-assisted combustion</a> · <a href="/projects/#grant-ispf">Ammonia sprays</a> · <a href="/projects/#ammonia-ml">Ammonia fuel blends</a></p>
      <p class="pg-small"><strong>Resources</strong> · <a href="/software/#de-chem">DE-Chem</a> · <a href="/software/#flame-speed">Flame-speed data and models</a></p>
      <details><summary>Related papers</summary>
        <ul>
          <li><a href="/publications/#ustun2023energyai">Predicting ammonia–hydrogen flame speeds (2023)</a></li>
          <li><a href="/publications/#ustun2025poci">Deep ensembles for stiff chemical kinetics</a> (2025)</li>
          <li><a href="/publications/#ustun2024ijhe">Gaussian processes for hydrogen auto-ignition</a> (2024)</li>
          <li><a href="/publications/#ustun2024fuel">Burning velocity of ammonia, hydrogen and methane blends</a> (2024)</li>
          <li><a href="/publications/#mashruk2024ef">Nitrogen oxide emissions from ammonia combustion</a> (2024)</li>
          <li><a href="/publications/#faghih2023cnf">Radiation effects in flame-speed measurements</a> (2023)</li>
          <li><a href="/publications/#paykani2022pecs">Synthesis gas in transport engines</a> (2022)</li>
          <li><a href="/publications/#paykani2021fuel">Fuel blend optimisation for spark-ignition engines</a> (2021)</li>
        </ul>
      </details>
    </div>
  </section>
  <section class="pg-section pg-research" id="thermal-management" aria-labelledby="thermal-title">
    <div class="pg-research-text">
      <h2 id="thermal-title">Oil cooling of electric motors</h2>
      <p>We study direct oil cooling of the copper end windings in high-power-density electric motors. Our aim is to remove more heat from the hottest parts of the windings without increasing the power needed to circulate the oil.</p>
      <p>We combine experiments with computational fluid dynamics to determine how nozzle geometry, spacing and angle affect oil coverage and local heat transfer. In <a href="/publications/cooling-design/">simulations of hairpin windings</a>, a 2 mm axial jet achieved a higher heat transfer coefficient than a radial jet at an oil flow rate of 0.75 kg/min. The preferred orientation varied with operating conditions.</p>
      <p>We use scientific machine learning to build surrogate models that allow us to compare nozzle arrangements and oil flow rates without running a full simulation for each design. Quantifying uncertainty in the predicted cooling performance helps us identify which designs need further testing.</p>
      <p class="pg-small"><strong>Projects</strong> · <a href="/projects/#oil-rig">QMUL oil-jet test rig</a> · <a href="/projects/#grant-idla">Electric motor cooling with Dyson and EPSRC</a></p>
      <details><summary>Related papers</summary>
        <ul>
          <li><a href="/publications/#maddumage2025ieee">Experiments with multiple oil jets</a> (2025)</li>
          <li><a href="/publications/#maddumage2025ate">Computational study of oil-jet cooling</a> (2025)</li>
          <li><a href="/publications/#maddumage2023wemdcd">Oil-jet cooling of hairpin windings</a> (2023)</li>
        </ul>
      </details>
    </div>
  </section>
</div>
