---
title: "Size charts"
part: 2
eyebrow: "Part 2 of 5 · Size charts"
heading: "Size charts, shared across products"
lede: "The size chart is the textbook metaobject: a handful of charts, each used by dozens of products, shown in a dialog next to the size picker."
description: "The size chart is the textbook metaobject: a handful of charts, each used by dozens of products, shown in a dialog next to the size picker."
---
<h2>The setup</h2>
<ol class="steps">
<li>A metaobject definition <strong>Size chart</strong> (<code>size_chart</code>) with fields <code>title</code> (single line text), <code>table</code> (rich text) and <code>diagram</code> (file, image). Storefront access on.</li>
<li>Entries: "Shirts", "Trousers", "Knitwear".</li>
<li>A product metafield <strong><code>custom.size_chart</code></strong> of type metaobject reference, pointing at Size chart.</li>
<li>On each product, pick its chart.</li>
</ol>
<h2>The Liquid</h2>
<p class="file">snippets/size-chart.liquid</p>

<pre><code>{%- assign chart = product.metafields.custom.size_chart.value -%}
{%- if chart -%}
  &lt;button type="button" class="link" onclick="this.nextElementSibling.showModal()"&gt;Size guide&lt;/button&gt;
  &lt;dialog class="size-chart" aria-labelledby="size-chart-title-{{ section.id }}"&gt;
    &lt;h2 id="size-chart-title-{{ section.id }}"&gt;{{ chart.title.value }}&lt;/h2&gt;
    {{ chart.table | metafield_tag }}
    {%- if chart.diagram.value -%}
      {{ chart.diagram.value | image_url: width: 900 | image_tag: sizes: '(min-width: 750px) 600px, 90vw' }}
    {%- endif -%}
    &lt;form method="dialog"&gt;&lt;button&gt;Close&lt;/button&gt;&lt;/form&gt;
  &lt;/dialog&gt;
{%- endif -%}</code></pre>

<ul>
<li><strong><code>.value</code> on the reference</strong> gives the metaobject; each of its fields is read the same way, with <code>.value</code>.</li>
<li><strong><code>metafield_tag</code></strong> turns rich text into proper HTML, tables included.</li>
<li><strong>No chart, no button.</strong> The <code>if chart</code> keeps empty dialogs off products that don't need one.</li>
<li><strong><code>&lt;form method="dialog"&gt;</code></strong> closes the dialog without any JavaScript.</li>
</ul>
<h2>A fallback by product type</h2>
<p>Picking a chart on 300 products is tedious. A fallback by product type, using a chart's handle, covers most of them:</p>

<pre><code>{%- assign chart = product.metafields.custom.size_chart.value -%}
{%- unless chart -%}
  {%- assign type_handle = product.type | handle -%}
  {%- assign chart = metaobjects.size_chart[type_handle] -%}
{%- endunless -%}</code></pre>

<p>Now any product whose type is "Shirts" uses the entry with the handle <code>shirts</code>, unless it picks its own. Shopify's docs note that reading entries by handle like this is limited to 20 different handles per page, which is plenty for a product page.</p>
<h2>Make the table readable on phones</h2>

<pre><code>.size-chart table { display: block; overflow-x: auto; }
.size-chart th, .size-chart td { white-space: nowrap; padding: 8px 12px; }</code></pre>

<p>A wide measurement table should scroll sideways inside the dialog, never squash into unreadable columns.</p>
