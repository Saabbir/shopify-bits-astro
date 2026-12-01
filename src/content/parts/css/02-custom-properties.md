---
title: "Custom properties"
part: 2
eyebrow: "Part 2 of 6 · Tokens"
heading: "Custom properties"
lede: "A section should not repeat a hex code every time a merchant picks a colour. Print the choice once, as a custom property, and let the rules use it."
description: "Print a color setting once as a custom property on the section, using the color's rgb channel list, and reference it from the section's rules."
---
<h2>Print the setting once</h2>
<p>A color setting returns a color drop. <code>.rgb</code> is the channel list, <code>32 32 32</code>, which is what <code>rgb()</code> wants. Stored that way, the same token can take an alpha later: <code>rgb(var(--color-foreground) / 0.7)</code>.</p>
<p class="file">sections/image-with-text.liquid</p>

<pre><code>{% style %}
  #shopify-section-{{ section.id }} {
    --color-background: {{ section.settings.background.rgb }};
    --color-foreground: {{ section.settings.foreground.rgb }};
  }
{% endstyle %}</code></pre>

<pre><code>.image-with-text {
  background: rgb(var(--color-background));
  color: rgb(var(--color-foreground));
}</code></pre>

<p>Custom properties inherit, so the class can live in <code>{% stylesheet %}</code> with no Liquid in it. The wrapper's variables are the ones the card reads. The first block stays in <code>{% style %}</code>.</p>
<p>Guard an optional color. An empty setting interpolated into <code>rgb()</code> produces a declaration the browser drops, along with anything else on that line.</p>

<pre><code>{% style %}
  #shopify-section-{{ section.id }} {
    {%- if section.settings.background != blank -%}
      --color-background: {{ section.settings.background.rgb }};
    {%- endif -%}
  }
{% endstyle %}</code></pre>

<h2>A token can be a measurement</h2>
<p>Columns, gap, and alignment are the same pattern. The merchant's range setting becomes a number. The grid rule stays in the shared stylesheet.</p>

<pre><code>{% style %}
  #shopify-section-{{ section.id }} {
    --columns: {{ section.settings.columns }};
    --gap: {{ section.settings.gap }}px;
  }
{% endstyle %}</code></pre>

<pre><code>.collection-grid {
  display: grid;
  grid-template-columns: repeat(var(--columns, 4), minmax(0, 1fr));
  gap: var(--gap, 16px);
}</code></pre>

<p>The fallback after the comma applies when this section never set the token, which is what a section looks like before the merchant opens it. <a href="../../color-schemes/a-scheme-travels-together/">Color schemes</a> share a whole set of these tokens across sections. A single section only needs the properties it actually reads.</p>
<h2>Try it yourself</h2>
<ol class="steps">
<li>Add a <code>color</code> setting and print it as <code>--color-foreground</code> using <code>.rgb</code>. Change it in the editor. The section should update without a reload of the CSS file.</li>
<li>Clear the setting. The section should fall back to the theme's text colour, because the empty value was not printed.</li>
<li>Add the section a second time with a different colour. Inspect both wrappers and confirm each id carries its own variables.</li>
</ol>
