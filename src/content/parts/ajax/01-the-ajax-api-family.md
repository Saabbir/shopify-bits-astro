---
title: "The Ajax API family"
part: 1
eyebrow: "Part 1 of 5 · The map"
heading: "The whole Ajax API, on one page"
lede: "You've used most of the Ajax API across this site without it ever being introduced properly. Here's the full family, what it is, and what it isn't."
description: "You've used most of the Ajax API across this site without it ever being introduced properly. Here's the full family, what it is, and what it isn't."
---
<h2>Every endpoint, and where it's covered</h2>
<div class="tablewrap"><table>
<tr><th>URL</th><th>Job</th><th>Covered in</th></tr>
<tr><td><code>/cart.js</code> and <code>/cart/*.js</code></td><td>Read and change the cart</td><td><a href="../../cart/what-a-cart-really-is/">The Cart API</a></td></tr>
<tr><td><code>/products/{handle}.js</code></td><td>One product as JSON</td><td><a href="../../ajax/product-js/">Part 2</a></td></tr>
<tr><td><code>/search/suggest.json</code></td><td>Predictive search results as JSON</td><td><a href="../../ajax/the-predictive-search-api/">Part 3</a></td></tr>
<tr><td><code>/search/suggest?section_id=</code></td><td>Predictive search as a rendered section</td><td><a href="../../ajax/the-predictive-search-api/">Part 3</a></td></tr>
<tr><td><code>/recommendations/products.json</code></td><td>Recommended products as JSON</td><td><a href="../../upsells/where-recommendations-come-from/">Upsells</a></td></tr>
<tr><td><code>/recommendations/products?section_id=</code></td><td>Recommendations as a rendered section</td><td><a href="../../upsells/rendering-them-with-a-section/">Upsells</a></td></tr>
</table></div>
<p>The Section Rendering API isn't part of the Ajax API on paper, but they're used together so often that it's best to think of them as one toolkit: JSON when you need data, sections when you need HTML.</p>
<h2>What it is, and what it isn't</h2>
<p>Shopify has three APIs that people mix up. Only one of them is for theme JavaScript:</p>
<div class="tablewrap"><table>
<tr><th></th><th>Ajax API</th><th>Storefront API</th><th>Admin API</th></tr>
<tr><td>Runs from</td><td>The theme, in the shopper's browser</td><td>Any front end, including headless sites and apps</td><td>A server or app, never the browser</td></tr>
<tr><td>Style</td><td>Plain URLs, JSON</td><td>GraphQL</td><td>GraphQL</td></tr>
<tr><td>Needs a token?</td><td>No. It uses the shopper's cookies.</td><td>Yes, a storefront token</td><td>Yes, a private admin token</td></tr>
<tr><td>Can see</td><td>What the shopper can see</td><td>What the shopper can see, more flexibly</td><td>Everything: orders, customers, inventory</td></tr>
</table></div>
<div class="note"><strong>Never put an admin token in a theme</strong>Anything in theme JavaScript is public. If a feature needs admin data (stock counts across locations, order history), it belongs in an app with a server, not in theme code.</div>
<h2>Rules that apply to every endpoint</h2>
<ul>
<li><strong>Locale-aware URLs.</strong> Start every URL with <code>window.Shopify.routes.root</code>, or use Liquid's <code>routes</code> object.</li>
<li><strong>Prices are whole numbers in the smallest unit</strong>, in the shopper's currency. The cart's <code>currency</code> field tells you which.</li>
<li><strong><code>fetch</code> doesn't throw on errors.</strong> Check <code>response.ok</code>, then read the JSON's <code>message</code> and <code>description</code>.</li>
<li><strong>Public data only.</strong> If a product isn't published to the Online Store, the Ajax API can't see it.</li>
</ul>
<p>Part 5 comes back to these with the details.</p>
