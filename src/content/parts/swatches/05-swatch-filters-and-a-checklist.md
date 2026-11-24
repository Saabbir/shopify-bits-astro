---
title: "Swatch filters and a checklist"
part: 5
eyebrow: "Part 5 of 5 · Filters"
heading: "Swatch filters, and a checklist"
lede: "The same swatch data powers colour filters on collection pages. One setting in Search &amp; Discovery, one branch in the filter template, and the same snippet draws them."
description: "The same swatch data powers colour filters on collection pages. One setting in Search & Discovery, one branch in the filter template, and the same snippet draws them."
---
<h2>Filters that know they're swatches</h2>
<p>When a merchant sets up a colour filter in Search &amp; Discovery, they can choose how it's displayed. The theme sees that choice as <code>filter.presentation</code>, which is <code>text</code>, <code>swatch</code> or <code>image</code>. Each filter value then has its own <code>swatch</code>, just like option values.</p>
<p class="file">snippets/filter-list.liquid</p>

<pre><code>{%- for value in filter.values -%}
  &lt;label class="filter-value{% if filter.presentation == 'swatch' %} filter-value--swatch{% endif %}"&gt;
    &lt;input type="checkbox"
           name="{{ value.param_name }}" value="{{ value.value }}"
           {% if value.active %}checked{% endif %}
           {% if value.count == 0 and value.active == false %}disabled{% endif %}&gt;
    {%- if filter.presentation == 'swatch' -%}
      {%- render 'swatch', swatch: value.swatch, label: value.label, size: 28 -%}
    {%- endif -%}
    &lt;span&gt;{{ value.label }} ({{ value.count }})&lt;/span&gt;
  &lt;/label&gt;
{%- endfor -%}</code></pre>

<p>The label text stays visible next to the swatch here. In a filter list, words help people scan, and they're needed for accessibility anyway. The Filtering and sorting series builds the rest of this form.</p>
<h2>Testing it properly</h2>
<ol class="steps">
<li>A product whose Color option is connected to the category metafield: swatches show, with the right colours.</li>
<li>A product whose option isn't connected: text buttons, no broken empty circles.</li>
<li>A patterned value with an image: the image shows, not a flat colour.</li>
<li>A white or cream swatch on a white background: it has a visible edge.</li>
<li>A sold-out colour: a diagonal line, and "unavailable" read out by a screen reader.</li>
<li>Product cards: hover swaps the image; tapping opens that colour.</li>
<li>Colour filter set to swatch display: swatches with labels and counts.</li>
</ol>
<h2>Your checklist for next time</h2>
<ul>
<li><strong>Swatch data comes from option values linked to category metafields.</strong> Read <code>option_value.swatch</code>.</li>
<li><strong>Image beats colour; always have a text fallback.</strong></li>
<li><strong>Decide swatches from the data, not the option's name.</strong></li>
<li><strong>Keep swatches as real radios or links</strong> with the value's name as text.</li>
<li><strong>Show selected and unavailable with shape</strong>, not only colour.</li>
<li><strong>Give pale swatches an edge</strong> using <code>swatch.color.lightness</code>.</li>
<li><strong>Request small images</strong> with <code>image_url: width:</code>.</li>
<li><strong>Limit swatches on cards</strong> and link each to its variant.</li>
<li><strong>Use <code>filter.presentation</code></strong> and <code>filter_value.swatch</code> for swatch filters.</li>
</ul>
<p>That's the series. Next on the path: <a href="../../filters/filters-are-url-parameters/">Filtering and sorting</a>.</p>
