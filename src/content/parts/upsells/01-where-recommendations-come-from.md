---
title: "Where recommendations come from"
part: 1
eyebrow: "Part 1 of 6 · The basics"
heading: "Where Shopify's recommendations come from"
lede: "\"You may also like\" and \"Pairs well with\" look like theme features. The choosing is done by Shopify; the theme just asks, and shows the answer."
description: "\"You may also like\" and \"Pairs well with\" look like theme features. The choosing is done by Shopify; the theme just asks, and shows the answer."
---
<h2>Recommendations are just a URL</h2>
<p>Like search and the cart, recommendations have their own Ajax URL. Give it a product ID and it answers with recommended products:</p>

<pre><code>/recommendations/products.json?product_id=<mark>8123456789012</mark>&amp;limit=4&amp;intent=related</code></pre>

<div class="tablewrap"><table>
<tr><th>Parameter</th><th>Meaning</th></tr>
<tr><td><code>product_id</code></td><td>Required. The product to base the recommendations on.</td></tr>
<tr><td><code>limit</code></td><td>How many products, from 1 to 10. The default is 10.</td></tr>
<tr><td><code>intent</code></td><td><code>related</code> (the default) or <code>complementary</code>.</td></tr>
</table></div>
<p>As always, start the URL with <code>window.Shopify.routes.root</code> so it stays in the shopper's language.</p>
<h2>Two kinds of recommendation</h2>
<div class="tablewrap"><table>
<tr><th></th><th>Related</th><th>Complementary</th></tr>
<tr><td>Answers</td><td>"What else might they look at instead?"</td><td>"What goes <em>with</em> this?"</td></tr>
<tr><td>Example for a linen shirt</td><td>Other shirts</td><td>Chinos, a belt</td></tr>
<tr><td>Chosen by</td><td>Shopify, automatically</td><td>The merchant, in the Search &amp; Discovery app</td></tr>
<tr><td>Empty when</td><td>Rarely; Shopify has little data on a new store</td><td>Nobody has set any up for that product</td></tr>
<tr><td>Typical heading</td><td>You may also like</td><td>Pair it with</td></tr>
</table></div>
<div class="note"><strong>Two separate jobs, again</strong>As with search ranking, Shopify (and the merchant, through Search &amp; Discovery) decides <em>which</em> products are recommended. The theme only decides <em>where</em> and <em>how</em> they appear. When a client asks "why is this product recommended?", the answer is almost never in theme code.</div>
<h2>What comes back</h2>

<pre><code>{
  "intent": "related",
  "products": [
    {
      "id": 8123456789345,
      "title": "Linen Chinos",
      "handle": "linen-chinos",
      "price": 8500,
      "available": true,
      "url": "/products/linen-chinos?pr_prod_strat=…&amp;pr_rec_pid=…",
      "variants": [ … ]
    }
  ]
}</code></pre>

<p>Two details matter later. Prices are whole numbers in the smallest unit, as in the cart. And each <code>url</code> carries tracking parameters (<code>pr_prod_strat</code>, <code>pr_rec_pid</code> and friends) that feed Shopify's recommendation reports. Keep them (Part 3).</p>
<h2>When it fails</h2>
<ul>
<li><code>404</code>: the product doesn't exist, or isn't published to the Online Store.</li>
<li><code>422</code>: <code>product_id</code> is missing, or <code>intent</code> isn't one of the two allowed values.</li>
</ul>
<h2>Try it yourself</h2>
<ol class="steps">
<li>On any store, open a product and add <code>.js</code> to its URL, like <code>/products/linen-overshirt.js</code>. Copy the <code>id</code>.</li>
<li>Open <code>/recommendations/products.json?product_id=THAT_ID&amp;limit=4</code>.</li>
<li>Add <code>&amp;intent=complementary</code>. On most stores you'll get an empty list, because nobody set any up.</li>
</ol>
<p>The JSON is good for poking around. To actually show recommendations, a section is better, and that's Part 2.</p>
