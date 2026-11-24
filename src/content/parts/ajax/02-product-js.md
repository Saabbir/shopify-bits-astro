---
title: "product.js"
part: 2
eyebrow: "Part 2 of 5 · Products"
heading: "<code>product.js</code>: a product as JSON"
lede: "Add <code>.js</code> to any product URL and you get the product as data: its variants, options, prices and images. It's the quickest way to answer \"which variant is this?\" in JavaScript."
description: "Add .js to any product URL and you get the product as data: its variants, options, prices and images. It's the quickest way to answer \"which variant is this?\" in JavaScript."
---
<h2>Try it</h2>

<pre><code>https://your-store.com/products/linen-overshirt<mark>.js</mark></code></pre>

<pre><code>{
  "id": 8123456789012,
  "title": "Linen Overshirt",
  "handle": "linen-overshirt",
  "price": 7500,
  "available": true,
  "options": [ { "name": "Size", "position": 1, "values": ["S", "M", "L"] } ],
  "variants": [
    { "id": 41234567890123, "title": "M", "option1": "M", "price": 7500, "available": true, "sku": "LO-M" }
  ],
  "images": [ "//cdn.shopify.com/…/overshirt.jpg" ],
  "url": "/products/linen-overshirt"
}</code></pre>

<p>Prices are whole numbers again (<code>7500</code>), in the shopper's currency. A product can return up to 250 variants. Products that sell on selling plans also include <code>requires_selling_plan</code>, <code>selling_plan_groups</code> and each variant's <code>selling_plan_allocations</code>, the same shape as the Liquid objects covered later in the Selling plans series.</p>
<h2>A common job: options to variant</h2>
<p>A custom size and colour picker gives you option values. Add to cart needs a variant ID. <code>product.js</code> bridges the two:</p>
<p class="file">assets/variant-lookup.js</p>

<pre><code>async function findVariant(handle, chosen) {         // chosen = ['M', 'Navy']
  const url = window.Shopify.routes.root + 'products/' + handle + '.js';
  const product = await (await fetch(url)).json();
  return product.variants.find((variant) =&gt;
    chosen.every((value, i) =&gt; variant.options[i] === value)
  );
}

const variant = await findVariant('linen-overshirt', ['M']);
// variant.id → 41234567890123, variant.available → true</code></pre>

<h2>When not to use it</h2>
<p><code>product.js</code> is data only. It doesn't include metafields, and it can't render a price the way the store formats money. If you're about to build product HTML from it in JavaScript, stop: request the product section instead (Section Rendering series), and Liquid will draw it with everything the theme already knows.</p>
<div class="tablewrap"><table>
<tr><th>You need</th><th>Use</th></tr>
<tr><td>A variant ID, stock or a raw price for logic</td><td><code>product.js</code></td></tr>
<tr><td>Product HTML (quick view, new variant's price block)</td><td>A section request</td></tr>
<tr><td>Metafields in JavaScript</td><td>Print them into the page with Liquid's <code>| json</code> filter, or an alternate template (Part 4)</td></tr>
</table></div>
<div class="note"><strong><code>.js</code>, not <code>.json</code></strong>You'll see <code>/products/{handle}.json</code> in older code. It answers too, but in a different shape, and it isn't the endpoint Shopify's Ajax reference documents. Stick with <code>.js</code>.</div>
