---
title: "Three levels of quick"
part: 1
eyebrow: "Part 1 of 5 · The basics"
heading: "Three levels of \"quick\""
lede: "\"Quick buy\", \"quick add\" and \"quick view\" get used for different things. Pinning down which one a design means saves a lot of rework, because each is a different amount of product page squeezed into a card."
description: "\"Quick buy\", \"quick add\" and \"quick view\" get used for different things. Pinning down which one a design means saves a lot of rework, because each is a different amount of product page squeezed into a card."
---
<h2>The three levels</h2>
<div class="tablewrap"><table>
<tr><th>Level</th><th>What the shopper does</th><th>Works for</th><th>Built from</th></tr>
<tr><td><strong>Quick add</strong></td><td>Taps "Add" on the card</td><td>Products with one variant</td><td><code>add.js</code> with the variant ID</td></tr>
<tr><td><strong>Quick buy</strong></td><td>Taps a size on the card</td><td>Products with one option, like Size</td><td>Option values on the card, then <code>add.js</code></td></tr>
<tr><td><strong>Quick view</strong></td><td>Opens a modal with images, picker and form</td><td>Everything else</td><td>A product section in a <code>&lt;dialog&gt;</code></td></tr>
</table></div>
<p>Most good themes use all three, chosen per product: a single-variant candle gets "Add", a t-shirt in five sizes gets size buttons, and a shirt in four colours and five sizes opens the modal.</p>
<h2>The deciding Liquid</h2>

<pre><code>{%- if product.has_only_default_variant -%}
  {%- comment -%} Quick add: one tap {%- endcomment -%}
{%- elsif product.options.size == 1 -%}
  {%- comment -%} Quick buy: one row of values {%- endcomment -%}
{%- else -%}
  {%- comment -%} Quick view: open the modal {%- endcomment -%}
{%- endif -%}</code></pre>

<p>You met <code>has_only_default_variant</code> in the Upsells series; it's <code>true</code> when the product has no real options.</p>
<h2>What every level shares</h2>
<ul>
<li><strong>The Cart API rules:</strong> variant ID, check <code>response.ok</code>, queue requests, bundled sections to refresh the drawer.</li>
<li><strong>A link underneath.</strong> Every quick control sits next to a normal link to the product page, for no-JavaScript, for "open in new tab", and for search engines.</li>
<li><strong>Selling plans respected.</strong> If <code>product.requires_selling_plan</code> is true, a one-tap add can't work: there's a plan to choose. Send those to quick view.</li>
</ul>
<div class="note"><strong>Recap</strong>Quick add for single-variant products, quick buy for one option, quick view for the rest. Decide per product in Liquid.</div>
