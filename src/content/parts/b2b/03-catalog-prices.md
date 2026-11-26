---
title: "Catalog prices"
part: 3
eyebrow: "Part 3 of 4 · Catalogs"
heading: "The price is already the catalog price"
lede: "You don't apply a wholesale discount in Liquid. With a location current, variant.price is that location's price, and the quantity rules are already filled in."
description: "You don't apply a wholesale discount in Liquid. With a location current, variant.price is that location's price, and the quantity rules are already filled in."
---
<h2>Read the same objects as everyone else</h2>
<p>A catalog decides, for one location, which products are visible, what they cost, and the quantity rules and volume price breaks. Shopify applies that catalog before the theme renders. <code>variant.price</code>, <code>variant.quantity_rule</code> and <code>variant.quantity_price_breaks</code> are already the right values. The <a href="../../quantity/quantity-rules/">Quantity series</a> is how to show them.</p>
<p>Products the catalog doesn't include are simply absent. Don't keep a second, hard-coded wholesale collection in the theme.</p>
<h2>Hiding the public price</h2>
<p>A closed wholesale store sometimes shows prices only to signed-in company buyers. That's a choice, not the default, and it uses <code>customer.b2b?</code> rather than a tag you hope the merchant remembered.</p>
<p class="file">snippets/price.liquid</p>

<pre><code>{%- if customer.b2b? -%}
  &lt;p&gt;{{ variant.price | money }}&lt;/p&gt;
{%- else -%}
  &lt;a href="{{ routes.account_login_url }}"&gt;{{ 'b2b.log_in_for_price' | t }}&lt;/a&gt;
{%- endif -%}</code></pre>

<p>The same test hides Add to cart. Leave it off a normal mixed store, where retail shoppers and companies share one theme and both should see a price. <code>| money</code> follows the market, so a French company location still formats in euros.</p>
<div class="note"><strong>After a location switch, don't trust JavaScript</strong>A price you copied into a custom element at page load belongs to the previous location. Re-render the price section, or do the simple thing and let the full page load that <code>url_to_set_as_current</code> already triggers.</div>
<h2>Try it yourself</h2>
<ol class="steps">
<li>As a retail shopper, note the price of a product that has a B2B catalog price.</li>
<li>Sign in and select a location whose catalog changes that price. Reload. <code>variant.price</code> should match the catalog, with no extra maths in the theme.</li>
<li>Switch location. Quantity minimums from the Quantity series should move with the price.</li>
</ol>
