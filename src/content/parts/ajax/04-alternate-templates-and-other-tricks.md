---
title: "Alternate templates and other tricks"
part: 4
eyebrow: "Part 4 of 5 · Tricks"
heading: "Alternate templates, and other tricks"
lede: "Sometimes no endpoint gives you quite what you need: a product's metafields as JSON, or a page in a different layout. The theme can make its own."
description: "Sometimes no endpoint gives you quite what you need: a product's metafields as JSON, or a page in a different layout. The theme can make its own."
---
<h2>The <code>view</code> parameter</h2>
<p>Any page can be rendered with an <strong>alternate template</strong> by adding <code>?view=name</code>. Shopify looks for a template with that suffix:</p>
<div class="tablewrap"><table>
<tr><th>You request</th><th>Shopify renders</th></tr>
<tr><td><code>/products/linen-overshirt</code></td><td><code>templates/product.json</code></td></tr>
<tr><td><code>/products/linen-overshirt?view=<mark>quick</mark></code></td><td><code>templates/product.<mark>quick</mark>.json</code> (or <code>.liquid</code>)</td></tr>
</table></div>
<p>It's the same product, the same URL and the same data, drawn by a different template.</p>
<h2>Your own JSON endpoint</h2>
<p>A Liquid alternate template with no layout can print anything you like, including JSON with the metafields <code>product.js</code> leaves out:</p>
<p class="file">templates/product.data.liquid</p>

<pre><code>{%- layout none -%}
{
  "id": {{ product.id }},
  "title": {{ product.title | json }},
  "care": {{ product.metafields.custom.care_instructions.value | json }},
  "variants": [
    {%- for variant in product.variants -%}
      { "id": {{ variant.id }}, "available": {{ variant.available }},
        "price": {{ variant.price | money | json }} }{% unless forloop.last %},{% endunless %}
    {%- endfor -%}
  ]
}</code></pre>

<pre><code>const data = await (await fetch(productUrl + '?view=data')).json();</code></pre>

<p>Notice the price is already formatted by <code>| money</code>, so JavaScript doesn't have to. And every string goes through <code>| json</code>, which adds the quotes and escapes anything awkward. Never print a string into JSON without it.</p>
<div class="note"><strong>It's public</strong>Anyone can open <code>?view=data</code>. Only print what you'd happily show on the product page itself. It's a convenience, not a private API.</div>
<h2>Or skip the request entirely</h2>
<p>If the data is needed on the page that's already loading, don't fetch it at all. Print it once into a JSON script tag:</p>
<p class="file">sections/main-product.liquid</p>

<pre><code>&lt;script type="application/json" id="product-data-{{ section.id }}"&gt;
  {{ product.metafields.custom.size_chart.value | json }}
&lt;/script&gt;</code></pre>

<pre><code>const sizeChart = JSON.parse(document.getElementById('product-data-' + sectionId).textContent);</code></pre>

<p>No request, no waiting, and the data is always in step with the HTML around it.</p>
<h2>The endpoints you'll see but shouldn't build on</h2>
<p>Look around and you'll find more JSON on Shopify stores: <code>/products.json</code>, <code>/collections/{handle}/products.json</code> and others. They work today, but they aren't in Shopify's Ajax reference, so there's no promise they'll stay the same. The lesson from the Search series applies: lean on documented features, not lucky discoveries.</p>
