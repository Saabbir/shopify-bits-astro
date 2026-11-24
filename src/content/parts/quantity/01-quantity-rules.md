---
title: "Quantity rules"
part: 1
eyebrow: "Part 1 of 4 · The basics"
heading: "Quantity rules: minimums, maximums and steps"
lede: "\"Sold in packs of 6.\" \"Minimum order 12.\" \"Maximum 100 per order.\" On Shopify these are quantity rules, set per variant, and the theme's job is to make the quantity input obey them."
description: "\"Sold in packs of 6.\" \"Minimum order 12.\" \"Maximum 100 per order.\" On Shopify these are quantity rules, set per variant, and the theme's job is to make the quantity input obey them."
---
<h2>Where they come from</h2>
<p>Quantity rules are part of Shopify's B2B features: a merchant sets them on a variant inside a B2B catalog, and they apply to the business customers using that catalog. Shopify's help docs say its free themes support them from version 8.0.0.</p>
<p>That last point matters: the same product page can show different rules (and prices, Part 2) to a logged-in wholesale buyer and to everyone else. Liquid already knows who's looking, so the theme just reads the values.</p>
<h2>The <code>quantity_rule</code> object</h2>
<div class="tablewrap"><table>
<tr><th>Property</th><th>Meaning</th><th>Default</th></tr>
<tr><td><code>variant.quantity_rule.min</code></td><td>The smallest quantity allowed</td><td class="num">1</td></tr>
<tr><td><code>variant.quantity_rule.max</code></td><td>The largest, or <code>nil</code> for no limit</td><td class="num">nil</td></tr>
<tr><td><code>variant.quantity_rule.increment</code></td><td>Quantities must go up in steps of this</td><td class="num">1</td></tr>
</table></div>
<p>With no rule, you get the defaults, so the same code works for every customer and every store.</p>
<h2>Make the input obey</h2>
<p class="file">snippets/quantity-input.liquid</p>

<pre><code>{%- assign rule = variant.quantity_rule -%}
&lt;label for="qty-{{ section.id }}"&gt;Quantity&lt;/label&gt;
&lt;quantity-input&gt;
  &lt;button type="button" name="minus" aria-label="Decrease quantity"&gt;−&lt;/button&gt;
  &lt;input id="qty-{{ section.id }}" type="number" name="quantity"
         value="{{ rule.min }}" min="{{ rule.min }}" step="{{ rule.increment }}"
         {% if rule.max %}max="{{ rule.max }}"{% endif %}
         form="product-form-{{ section.id }}"&gt;
  &lt;button type="button" name="plus" aria-label="Increase quantity"&gt;+&lt;/button&gt;
&lt;/quantity-input&gt;

{%- if rule.min &gt; 1 or rule.max or rule.increment &gt; 1 -%}
  &lt;p class="qty-rules"&gt;
    {%- if rule.increment &gt; 1 -%}Sold in multiples of {{ rule.increment }}. {% endif -%}
    {%- if rule.min &gt; 1 -%}Minimum {{ rule.min }}. {% endif -%}
    {%- if rule.max -%}Maximum {{ rule.max }}.{%- endif -%}
  &lt;/p&gt;
{%- endif -%}</code></pre>

<ul>
<li><strong>Start at the minimum</strong>, not at 1, or the first click on "Add" fails.</li>
<li><strong><code>min</code>, <code>max</code> and <code>step</code></strong> make the browser's own number input respect the rule, including the arrow keys.</li>
<li><strong>Say the rule in words.</strong> A "+" that jumps from 6 to 12 confuses people who haven't been told.</li>
</ul>
<p>The plus and minus buttons should step by <code>increment</code> and stop at <code>min</code> and <code>max</code>. The input's own <code>stepUp()</code> and <code>stepDown()</code> methods do exactly that.</p>
