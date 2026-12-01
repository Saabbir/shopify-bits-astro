---
title: "Columns, or a carousel"
part: 4
eyebrow: "Part 4 of 5 · Layout"
heading: "Columns, or a carousel"
lede: "Columns come from the range setting, through a custom property. A carousel setting reuses the slider element instead of a second card markup."
description: "The grid reads --columns. A carousel option uses theme-swiper around the same cards."
---
<h2>The same cards, two layouts</h2>
<pre><code>{% style %}
  #shopify-section-{{ section.id }} { --columns: {{ section.settings.columns }}; }
{% endstyle %}</code></pre>
<pre><code>.featured-collection__grid {
  display: grid;
  grid-template-columns: repeat(var(--columns, 4), minmax(0, 1fr));
  gap: 16px;
}</code></pre>
<p>When the merchant chooses a carousel, wrap the same <code>li</code> cards in <code>theme-swiper</code> from the Sliders series, with a peek. Do not write a second card. The element destroys itself when the editor reloads the section, so changing the column count and changing carousel on and off both leave a working row.</p>
<h2>Try it yourself</h2>
<ol class="steps">
<li>Set columns to 2. The grid should show two, from the custom property on this section id only.</li>
<li>Switch the section to a carousel. The cards should be the same snippet, inside the slider element.</li>
<li>Toggle the setting in the theme editor twice. The row should still respond, with a single slider instance.</li>
</ol>

