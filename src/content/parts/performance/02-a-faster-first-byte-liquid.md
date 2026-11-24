---
title: "A faster first byte: Liquid"
part: 2
eyebrow: "Part 2 of 5 · Server time"
heading: "A faster first byte: Liquid"
lede: "Before the browser can do anything, Shopify has to render your Liquid. Shopify's guide is clear that Liquid rendering drives time to first byte, and every later metric waits for it."
description: "Before the browser can do anything, Shopify has to render your Liquid. Shopify's guide is clear that Liquid rendering drives time to first byte, and every later metric waits for it."
---
<h2>Find the slow lines first</h2>
<p>The <strong>Shopify Theme Inspector for Chrome</strong> shows a flame graph of a page's Liquid render: which sections, snippets and lines took the time. Shopify's advice is to use it to find the slowest lines before optimising anything. Guessing usually optimises the wrong thing.</p>
<h2>The usual causes</h2>
<div class="tablewrap"><table>
<tr><th>Pattern</th><th>Why it's slow</th><th>Fix</th></tr>
<tr><td>Loops inside loops</td><td>24 products × 30 variants × 5 options is 3,600 iterations</td><td>Precompute outside, or use the object that already has the answer</td></tr>
<tr><td>Metafields read inside a loop</td><td>Repeated lookups on every iteration</td><td>Assign once, outside the loop</td></tr>
<tr><td>Looping over every variant</td><td>Loads them all (Variant switcher series)</td><td><code>options_with_values</code> and <code>option_values</code></td></tr>
<tr><td><code>product | json</code></td><td>Serialises everything, including all variants</td><td>Print only the fields JavaScript needs</td></tr>
<tr><td>Many product queries on one page</td><td>Each collection or product list is more work</td><td>Fewer, smaller lists; lazy-load below the fold</td></tr>
</table></div>
<h2>A typical fix</h2>

<pre><code><span class="del">{%- for product in collection.products -%}
  {%- if shop.metafields.custom.badge_tags.value contains product.tags.first -%} … {%- endif -%}
  {%- for variant in product.variants -%}
    {%- if variant.available -%}{%- assign in_stock = true -%}{%- endif -%}
  {%- endfor -%}
{%- endfor -%}</span>

<span class="add">{%- assign badge_tags = shop.metafields.custom.badge_tags.value -%}
{%- for product in collection.products -%}
  {%- if badge_tags contains product.tags.first -%} … {%- endif -%}
  {%- assign in_stock = product.available -%}
{%- endfor -%}</span></code></pre>

<p>Two changes: the shop metafield is read once instead of once per product, and <code>product.available</code> replaces the inner loop, because it already knows whether any variant is in stock. The old version was doing Shopify's work again, 24 times.</p>
<p>Shopify's guide estimates that small Liquid optimisations like these save 25 to 50 milliseconds of first-byte time on complex themes. Not dramatic alone, but it's time every visitor waits, on every page.</p>
<h2>Render less in the first place</h2>
<p>The fastest Liquid is the Liquid that doesn't run on the first request. Recommendations, recently viewed, pickup availability and mega menu images can all load after the page (earlier series did exactly this). They still cost a request, but not the first byte.</p>
