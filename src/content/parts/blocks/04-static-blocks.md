---
title: "Static blocks"
part: 4
eyebrow: "Part 4 of 6 · Static blocks"
heading: "Static blocks"
lede: "Some parts of a section should always be there: a product card's title and price, a header's logo. Static blocks are theme blocks the code places, which merchants can style and hide but not remove or move."
description: "Some parts of a section should always be there: a product card's title and price, a header's logo. Static blocks are theme blocks the code places, which merchants can style and hide but not remove or move."
---
<h2>The tag</h2>

<pre><code>{% content_for 'block', type: 'product-title', id: 'title' %}
{% content_for 'block', type: 'price', id: 'price' %}

&lt;div class="card__extras"&gt;
  {% content_for 'blocks' %}
&lt;/div&gt;</code></pre>

<ul>
<li><strong><code>type</code></strong> is a file in <code>blocks/</code>.</li>
<li><strong><code>id</code></strong> is required, and you write it yourself as a fixed string. It only has to be unique within its immediate parent.</li>
<li><strong>Mixing works.</strong> The static blocks above sit before the dynamic ones, and the theme editor's sidebar shows them in that same order.</li>
</ul>
<h2>Static vs. dynamic</h2>
<div class="tablewrap"><table>
<tr><th></th><th>Static (<code>content_for 'block'</code>)</th><th>Dynamic (<code>content_for 'blocks'</code>)</th></tr>
<tr><td>Placed by</td><td>The code</td><td>The merchant</td></tr>
<tr><td>Merchant can</td><td>Change settings, hide</td><td>Add, remove, reorder, duplicate, change settings</td></tr>
<tr><td>Inside <code>if</code> or <code>for</code></td><td class="good">Yes</td><td class="bad">No</td></tr>
<tr><td>Counts toward <code>max_blocks</code></td><td>No</td><td>Yes</td></tr>
<tr><td>Saved in the JSON template</td><td>With <code>"static": true</code>, outside <code>block_order</code></td><td>In <code>block_order</code></td></tr>
</table></div>
<h2>Passing values to a static block</h2>
<p>Static blocks can receive extra parameters, which they read by name:</p>

<pre><code>{% content_for 'block', type: 'badge', id: 'sale-badge', tone: 'accent' %}</code></pre>

<pre><code>{% comment %} blocks/badge.liquid {% endcomment %}
&lt;span class="badge badge--{{ tone | default: 'neutral' }}" {{ block.shopify_attributes }}&gt;…&lt;/span&gt;</code></pre>

<p>That's the one exception to "blocks can't receive variables" from Part 2, and it only applies to static blocks.</p>
<h2>Conditional static blocks</h2>
<p>Because static blocks can sit inside an <code>if</code>, a product card can include a "Sold out" badge only when it's needed. Shopify's docs note the theme editor marks a conditionally rendered static block with a dotted eye icon, so merchants understand why it sometimes doesn't appear.</p>

<pre><code>{%- unless closest.product.available -%}
  {% content_for 'block', type: 'badge', id: 'sold-out', tone: 'muted' %}
{%- endunless -%}</code></pre>

<p>(<code>closest.product</code> is Part 5.)</p>
<div class="note"><strong>Presets and static blocks</strong>If a parent's presets don't mention a static block, it's still added with default settings. To give it different settings in a preset, the preset entry needs the same <code>"id"</code> and <code>"static": true</code>.</div>
