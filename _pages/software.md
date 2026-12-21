---
layout: group
title: Software & Data
permalink: /software/
description: Code, models and training data from our research on combustion and chemical kinetics.
---
<div class="pagehead"><div class="wrap"><h1>Software &amp; Data</h1><p>Code, models and training data from our research on combustion and chemical kinetics.</p></div></div>
<div class="wrap inner">
<section class="resource" id="de-chem">
<div><span class="kicker">Chemical kinetics · 2025</span><h2>DE-Chem</h2>
<p>How much confidence should we place in a neural network’s prediction of chemical composition? DE-Chem trains several networks on the same problem and uses the spread of their predictions to estimate uncertainty.</p>
<p>The repository includes Python tools for preparing data, training ensembles in TensorFlow and evaluating predictions against reference calculations.</p>
<p class="pg-small">Cihat Emre Üstün and Amin Paykani · <em>Proceedings of the Combustion Institute</em></p>
<div class="actions"><a class="button" href="https://github.com/cihatemreustunn/DE-Chem">View code on GitHub</a><a href="https://doi.org/10.1016/j.proci.2025.105896">Read the paper</a></div></div>
<figure><a href="/assets/img/research_sciml.jpg"><img src="/assets/img/research_sciml.jpg" alt="DE-Chem workflow from reference simulations to predictions with uncertainty estimates"></a><figcaption>Model training and prediction workflow, Üstün and Paykani (2025).</figcaption></figure></section>
<section class="resource pg-section" id="flame-speed">
<div><span class="kicker">Flame speed · 2024</span><h2>Ammonia, hydrogen and methane blends</h2>
<p>Explore how the proportions of three fuels affect laminar burning velocity in premixed flames. The repository contains the training dataset, trained models and a Jupyter notebook that explains how to build and evaluate the models.</p>
<p class="pg-small">Cihat Emre Üstün, Sven Eckart, Agustin Valera-Medina and Amin Paykani · <em>Fuel</em></p>
<div class="actions"><a class="button" href="https://github.com/cihatemreustunn/Ternaryblendsproject">Get data and models</a><a href="https://doi.org/10.1016/j.fuel.2024.131581">Read the paper</a></div></div>
<figure><img src="/assets/img/blends.svg" alt="Ternary diagram of ammonia, hydrogen and methane"><figcaption>Fuel composition diagram. Each corner represents a pure fuel.</figcaption></figure></section>
<section class="pg-section plain"><h2>Credit and reuse</h2><p>Dr Cihat Emre Üstün, a former PhD student and postdoctoral researcher in the group, hosts both repositories. Please cite the corresponding paper and check the repository’s licence before reusing the material.</p></section>
</div>
