---
title: "Volume pricing"
part: 2
eyebrow: "Part 2 of 4 · Price breaks"
heading: "Volume pricing: price breaks"
lede: "\"£10 each, £9 each for 10 or more, £8 for 50 or more.\" Volume pricing comes with quantity rules in Shopify's B2B catalogs, and the theme shows the breaks as a small table."
description: "\"£10 each, £9 each for 10 or more, £8 for 50 or more.\" Volume pricing comes with quantity rules in Shopify's B2B catalogs, and the theme shows the breaks as a small table."
---
<h2>The Liquid</h2>
<div class="tablewrap"><table>
<tr><th>Property</th><th>What it holds</th></tr>
<tr><td><code>product.quantity_price_breaks_configured?</code></td><td>Whether any variant has price breaks for this customer</td></tr>
<tr><td><code>variant.quantity_price_breaks</code></td><td>The breaks for this variant, for the current customer</td></tr>
<tr><td><code>price_break.minimum_quantity</code></td><td>From how many units the price applies</td></tr>
<tr><td><code>price_break.price</code></td><td>The price per unit from that quantity</td></tr>
</table></div>
<p>Shopify's help docs note volume pricing is supported in its free themes from version 11.0.0.</p>
<h2>The table</h2>
<p class="file">snippets/volume-pricing.liquid</p>

<pre><code>{%- assign v = product.selected_or_first_available_variant -%}
{%- if product.quantity_price_breaks_configured? and v.quantity_price_breaks.size &gt; 0 -%}
  &lt;table id="volume-{{ section.id }}" class="volume-pricing"&gt;
    &lt;caption&gt;Volume pricing&lt;/caption&gt;
    &lt;thead&gt;&lt;tr&gt;&lt;th scope="col"&gt;Quantity&lt;/th&gt;&lt;th scope="col"&gt;Price each&lt;/th&gt;&lt;/tr&gt;&lt;/thead&gt;
    &lt;tbody&gt;
      &lt;tr&gt;&lt;td&gt;{{ v.quantity_rule.min }}+&lt;/td&gt;&lt;td&gt;{{ v.price | money }}&lt;/td&gt;&lt;/tr&gt;
      {%- for price_break in v.quantity_price_breaks -%}
        &lt;tr&gt;&lt;td&gt;{{ price_break.minimum_quantity }}+&lt;/td&gt;&lt;td&gt;{{ price_break.price | money }}&lt;/td&gt;&lt;/tr&gt;
      {%- endfor -%}
    &lt;/tbody&gt;
  &lt;/table&gt;
{%- endif -%}</code></pre>

<p>The first row is the normal price from the minimum quantity; the breaks follow. Like every other price on the page, it belongs to one variant, so give it a section-based <code>id</code> and add it to the list of things the variant picker swaps.</p>
<h2>Showing the price for the chosen quantity</h2>
<p>Some designs update "£9.00 each" as the quantity changes. Do it with the numbers Liquid already printed, not your own formatting: put each break's minimum and its formatted price on the table rows as data attributes, and pick the highest minimum not above the chosen quantity.</p>

<pre><code>&lt;tr data-min="{{ price_break.minimum_quantity }}" data-price="{{ price_break.price | money | escape }}"&gt;…&lt;/tr&gt;</code></pre>

<pre><code>function priceFor(quantity, table) {
  const rows = [...table.querySelectorAll('tr[data-min]')]
    .filter((row) =&gt; Number(row.dataset.min) &lt;= quantity);
  return rows.at(-1)?.dataset.price;       // rows are in ascending order
}</code></pre>

<div class="note"><strong>The cart decides</strong>The table is information. The price actually charged is worked out by Shopify in the cart and checkout. If the two ever disagree, trust the cart, and check that the table is being re-rendered with the variant.</div>
