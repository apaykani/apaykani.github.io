---
layout: group
title: Research
permalink: /research/
description: Our research connects chemical kinetics, fluid mechanics and heat transfer. We use experiments and detailed simulations to develop and test models for combustion and electric machine cooling.
---
<div class="pagehead"><div class="wrap"><h1>Research</h1><p>Our research connects chemical kinetics, fluid mechanics and heat transfer. We use experiments and detailed simulations to develop and test models for combustion and electric machine cooling.</p></div></div>
<div class="wrap inner research-overview">
  <section class="pg-research" id="reactive-flows" aria-labelledby="reactive-title">
    <div class="pg-research-text">
      <h2 id="reactive-title">Combustion and reactive flows</h2>
      <p id="sustainable-fuels">We investigate how fuel composition, temperature and pressure affect ignition delay and laminar burning velocity in ammonia and hydrogen mixtures. In a study of <a href="/publications/fuel-blends/">ammonia, hydrogen and methane blends</a>, we identified compositions with flame speeds comparable to that of a stoichiometric methane–air flame.</p>
      <p>Our spray models describe how a liquid ammonia jet breaks up into droplets after injection. In our work on plasma-assisted combustion, we study how short electrical pulses alter the chemical pathways that govern ignition in hydrogen and ammonia mixtures.</p>
      <p id="scientific-ml">Solving detailed chemical kinetics can account for much of the cost of a reacting flow simulation. We develop reduced-order models and machine learning surrogates to accelerate these calculations. We use uncertainty estimates to decide when to switch back to the detailed solver.</p>
      <p>In tests on hydrogen and ammonia–hydrogen mixtures, our <a href="/publications/chemical-kinetics/">ensemble of neural networks</a> ran up to 9.4 times as fast as the CVODE solver while estimating uncertainty in its predictions.</p>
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
      <p>We combine experiments with computational fluid dynamics to determine how nozzle geometry, spacing and angle affect oil coverage and local heat transfer. In <a href="/publications/cooling-design/">simulations of hairpin windings</a>, a 2 mm axial jet removed more heat than a radial jet at an oil flow rate of 0.75 kg/min. The preferred orientation varied with operating conditions.</p>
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
