---
title: "Hand-picked upsells and a checklist"
part: 6
eyebrow: "Part 6 of 6 · Control"
heading: "Hand-picked upsells, and a checklist"
lede: "Sometimes the merchant knows exactly what should be offered: always the care kit with the boots. Shopify's recommendations can do that through Search &amp; Discovery, but a metafield gives the theme full control."
description: "Sometimes the merchant knows exactly what should be offered: always the care kit with the boots. Shopify's recommendations can do that through Search & Discovery, but a metafield gives the theme full control."
---
<h2>A metafield of products</h2>
<p>In the admin, under Settings → Metafields and metaobjects → Products, the merchant adds a metafield definition, say <code>custom.upsells</code>, of type <strong>Product, list</strong>. Then on each product they pick the upsells.</p>
<p class="file">snippets/upsell-list.liquid</p>

<pre><code>{%- assign picked = product.metafields.custom.upsells.value -%}

{%- if picked != blank -%}
  {%- for upsell in picked limit: 2 -%}
    {%- render 'upsell-card', product: upsell -%}
  {%- endfor -%}
{%- else -%}
  {%- comment -%} Nothing hand-picked: fall back to Shopify's recommendations {%- endcomment -%}
  &lt;product-recommendations data-url="{{ routes.product_recommendations_url }}?section_id={{ section.id }}&amp;product_id={{ product.id }}&amp;limit=2&amp;intent=complementary"&gt;&lt;/product-recommendations&gt;
{%- endif -%}</code></pre>

<p>Hand-picked products render on the first page load, with no extra request. Only products without a hand-picked list fall back to the recommendations URL.</p>
<h2>Choosing an approach</h2>
<div class="tablewrap"><table>
<tr><th>Approach</th><th>Who picks</th><th>Extra request?</th><th>Good for</th></tr>
<tr><td>Related recommendations</td><td>Shopify</td><td>Yes</td><td>"You may also like", big catalogues</td></tr>
<tr><td>Complementary recommendations</td><td>Merchant, in Search &amp; Discovery</td><td>Yes</td><td>"Pair it with", no theme changes per product</td></tr>
<tr><td>Product list metafield</td><td>Merchant, on the product</td><td>No</td><td>Fixed pairings, fast first paint</td></tr>
<tr><td>An upsell app</td><td>The app's rules</td><td>Usually</td><td>Discounted bundles, A/B tests</td></tr>
</table></div>
<h2>Testing it properly</h2>
<ol class="steps">
<li>A product with complementary products set up: the block shows them.</li>
<li>A product with none: the block disappears, with no empty heading.</li>
<li>Add a recommended product to the cart: it disappears from the drawer upsell.</li>
<li>A multi-variant upsell shows "Choose options", not "Add".</li>
<li>A sold-out upsell isn't shown.</li>
<li>On a phone, the checkout button is still visible with the drawer open.</li>
<li>In the Network tab, recommendation requests only fire when the block scrolls into view.</li>
</ol>
<h2>Your checklist for next time</h2>
<ul>
<li><strong>Recommendations need a <code>product_id</code>.</strong> Read it from <code>{{ product.id }}</code> or <code>cart.items.first.product_id</code>.</li>
<li><strong>Related is automatic; complementary is set up in Search &amp; Discovery.</strong> Expect empty answers.</li>
<li><strong>Render with a section and the <code>recommendations</code> object.</strong> Check <code>performed?</code> and <code>products_count</code>.</li>
<li><strong>Fetch lazily</strong> when the block scrolls into view.</li>
<li><strong>Link with <code>product.url</code>.</strong> It keeps tracking and the locale.</li>
<li><strong>Filter out what's already in the cart, and what's sold out.</strong></li>
<li><strong>Recommendations can't come through bundled cart sections.</strong> Let the upsell element fetch its own after each re-render.</li>
<li><strong>One click only for single-variant products.</strong></li>
</ul>
<p>That's the series. Next on the path: <a href="../../quickbuy/three-levels-of-quick/">Quick buy and quick view</a>.</p>
