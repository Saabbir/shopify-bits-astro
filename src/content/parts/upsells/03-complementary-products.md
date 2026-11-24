---
title: "Complementary products"
part: 3
eyebrow: "Part 3 of 6 · Pair it with"
heading: "Complementary products: \"pair it with\""
lede: "Related products are a guess. Complementary products are a decision the merchant makes, and they make the best upsells, because they add to the basket instead of replacing what's in it."
description: "Related products are a guess. Complementary products are a decision the merchant makes, and they make the best upsells, because they add to the basket instead of replacing what's in it."
---
<h2>Where they're set up</h2>
<p>Complementary products live in Shopify's free <strong>Search &amp; Discovery</strong> app, the same app that holds search boosts and synonyms from the Search series. For each product, the merchant picks which products go with it. The same place lets them tweak related recommendations too.</p>
<p>Until someone does that, <code>intent=complementary</code> returns nothing for that product. So the theme must cope gracefully with an empty answer, which the section from Part 2 already does.</p>
<h2>Asking for them</h2>
<p>Same URL, one parameter changed:</p>

<pre><code>{{ routes.product_recommendations_url }}?section_id={{ section.id }}&amp;product_id={{ product.id }}&amp;limit=3&amp;<mark>intent=complementary</mark></code></pre>

<p>Dawn uses this for its "Complementary products" block, which sits inside the product information, right next to the buy button. That position is the point: "pair it with" works best while the shopper is still deciding, not at the bottom of the page.</p>
<h2>Related or complementary, where?</h2>
<div class="tablewrap"><table>
<tr><th>Place</th><th>Best intent</th><th>Why</th></tr>
<tr><td>Next to the buy button</td><td>Complementary</td><td>Adds to the order without distracting from it</td></tr>
<tr><td>Bottom of the product page</td><td>Related</td><td>Catches shoppers who aren't sold on this one</td></tr>
<tr><td>Cart drawer</td><td>Complementary</td><td>The shopper has decided; suggest what goes with it (Part 4)</td></tr>
<tr><td>Empty cart, 404 page</td><td>Related, or a fixed collection</td><td>Gets them browsing again</td></tr>
</table></div>
<h2>Keep the tracking parameters</h2>
<p>Remember the <code>pr_prod_strat</code> and <code>pr_rec_pid</code> parameters on each recommended product's URL? Shopify uses them to report how often recommendations lead to sales. They're only there if you link with <code>product.url</code> as Shopify gives it.</p>

<pre><code><span class="del">&lt;a href="/products/{{ product.handle }}"&gt;</span>      <span class="c">← loses the tracking</span>
<span class="add">&lt;a href="{{ product.url }}"&gt;</span>                    <span class="c">← keeps it</span></code></pre>

<p>Building links from the handle also loses the locale prefix, so it's wrong twice.</p>
<div class="note"><strong>Recap</strong>Complementary recommendations are hand-picked in Search &amp; Discovery and requested with <code>intent=complementary</code>. Show them near the decision, expect them to be empty, and link with <code>product.url</code>.</div>
