---
layout: group
title: Publications
permalink: /publications/
description: Research highlights and selected publications from the Paykani Research Group.
---
<div class="pagehead"><div class="wrap"><h1>Publications</h1>
<p>Browse the <a href="#papers">paper list</a> or see the full record on <a href="https://scholar.google.com/citations?user=PmNTn-IAAAAJ&amp;hl=en">Google Scholar</a> and <a href="https://orcid.org/0000-0002-1344-5549">ORCID</a>. Explore our <a href="/software/">code and datasets</a>.</p></div></div>
<div class="wrap inner">
<section><h2>Research highlights</h2>
<div class="highlights">
{% include cards.html %}
</div>
</section>
<section id="papers" class="pg-section">
<h2>Selected papers by year</h2>
<div class="tools">
<input id="query" type="search" aria-label="Search papers" placeholder="Search by title, author or journal">
<select id="year" aria-label="Publication year"><option value="">All years</option></select>
<button id="clear" type="button">Reset</button>
</div>
<div id="count" role="status"></div>
<div class="listing">
{% bibliography --template group_entry %}
</div>
</section>
</div>
