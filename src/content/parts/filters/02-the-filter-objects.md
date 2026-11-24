---
title: "The filter objects"
part: 2
eyebrow: "Part 2 of 6 · The objects"
heading: "The filter objects in Liquid"
lede: "Shopify hands the theme every filter for the current page, with its values, counts and ready-made URLs. You rarely have to build a filter URL yourself."
description: "Shopify hands the theme every filter for the current page, with its values, counts and ready-made URLs. You rarely have to build a filter URL yourself."
---
<h2>Where they live</h2>
<p>On a collection page: <code>collection.filters</code>. On the search page: <code>search.filters</code>. Both are lists of <code>filter</code> objects, in the order the merchant set.</p>
<h2>The <code>filter</code></h2>
<div class="tablewrap"><table>
<tr><th>Property</th><th>What it holds</th></tr>
<tr><td><code>label</code></td><td>The name shoppers see, like "Color"</td></tr>
<tr><td><code>type</code></td><td><code>list</code>, <code>boolean</code> or <code>price_range</code></td></tr>
<tr><td><code>param_name</code></td><td>The URL parameter, like <code>filter.v.option.color</code></td></tr>
<tr><td><code>values</code></td><td>Every value (list and boolean filters)</td></tr>
<tr><td><code>active_values</code></td><td>The values currently applied</td></tr>
<tr><td><code>presentation</code></td><td><code>text</code>, <code>swatch</code> or <code>image</code>, for list filters</td></tr>
<tr><td><code>operator</code></td><td><code>AND</code> or <code>OR</code>: how several chosen values combine</td></tr>
<tr><td><code>min_value</code>, <code>max_value</code>, <code>range_max</code></td><td>Price range filters only: the chosen bounds and the highest price in the results</td></tr>
<tr><td><code>true_value</code>, <code>false_value</code></td><td>Boolean filters only: the two options</td></tr>
<tr><td><code>url_to_remove</code></td><td>This page's URL with this whole filter removed</td></tr>
</table></div>
<h2>The <code>filter_value</code></h2>
<div class="tablewrap"><table>
<tr><th>Property</th><th>What it holds</th></tr>
<tr><td><code>label</code></td><td>"Navy"</td></tr>
<tr><td><code>param_name</code>, <code>value</code></td><td>The pair to send: <code>filter.v.option.color</code> and <code>Navy</code></td></tr>
<tr><td><code>active</code></td><td>Whether it's applied right now</td></tr>
<tr><td><code>count</code></td><td>How many results it would give</td></tr>
<tr><td><code>url_to_add</code>, <code>url_to_remove</code></td><td>This page's URL with this value added or removed</td></tr>
<tr><td><code>swatch</code>, <code>image</code></td><td>For swatch and image presentations</td></tr>
</table></div>
<p>Notice <code>url_to_add</code> and <code>url_to_remove</code>. Shopify's docs say both drop the page number, which is what you want: after changing a filter, page 3 may not exist any more.</p>
<h2>A first look</h2>

<pre><code>{%- for filter in collection.filters -%}
  &lt;h3&gt;{{ filter.label }} &lt;small&gt;({{ filter.type }})&lt;/small&gt;&lt;/h3&gt;
  {%- for value in filter.values -%}
    &lt;a href="{% if value.active %}{{ value.url_to_remove }}{% else %}{{ value.url_to_add }}{% endif %}"&gt;
      {{ value.label }} ({{ value.count }}){% if value.active %} ✓{% endif %}
    &lt;/a&gt;
  {%- endfor -%}
{%- endfor -%}</code></pre>

<p>That's a fully working filter UI with no JavaScript and no form: every value is a link to the page with it toggled. It's ugly, but it's a perfect starting point and a good fallback.</p>
<h2>Variant filters change the product cards</h2>
<p>One subtle effect: when a variant-level filter is applied, like Color: Navy, Shopify's docs say <code>product.featured_media</code> and <code>product.url</code> switch to the first matching variant. So with no extra code, the card shows the navy photo and links to the navy variant.</p>
