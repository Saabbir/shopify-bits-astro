---
title: "The column count"
part: 4
eyebrow: "Part 4 of 5 · Layout"
heading: "The column count"
lede: "The range setting becomes a custom property on this section, and the grid reads it."
description: "Set --columns on the section id. The grid uses repeat."
---
<h2>Columns from the setting</h2>
<pre><code>{% style %}
  #shopify-section-{{ section.id }} { --columns: {{ section.settings.columns }}; }
{% endstyle %}</code></pre>
<pre><code>.multicolumn__grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 16px;
}
@media (min-width: 750px) {
  .multicolumn__grid { grid-template-columns: repeat(var(--columns, 3), minmax(0, 1fr)); }
}
.multicolumn__grid img { width: 100%; aspect-ratio: 1; object-fit: cover; }</code></pre>
<p>On a phone the columns stack. The image ratio is reserved. Changing the range in the editor re-renders the section, and the style block updates with it. No script.</p>
<h2>Try it yourself</h2>
<ol class="steps">
<li>Set columns to 2, then 4. Only this section's grid should change.</li>
<li>Confirm a second multicolumn on the page keeps its own count.</li>
<li>The images should not shift the row when they arrive.</li>
</ol>

