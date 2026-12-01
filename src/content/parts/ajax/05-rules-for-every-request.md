---
title: "Rules for every request"
part: 5
eyebrow: "Part 5 of 5 · The rules"
heading: "The rules for every request, and a checklist"
lede: "Every series on this site ended up repeating the same few habits. Here they are in one place, with the reasons, and a table for picking the right tool."
description: "Every series on this site ended up repeating the same few habits. Here they are in one place, with the reasons, and a table for picking the right tool."
---
<h2>1. Locale-aware URLs, always</h2>
<p>A store can serve the same page at <code>/products/…</code>, <code>/fr/products/…</code> and <code>/en-us/products/…</code>. A request to the bare path drops the shopper back into the default language, and sometimes the default currency.</p>

<pre><code>window.Shopify.routes.root + 'cart/add.js'     // in JavaScript
{{ routes.cart_add_url }}                       // in Liquid
window.location.pathname + '?section_id=…'      // "this page", in JavaScript</code></pre>

<h2>2. Money is an integer; let Liquid format it</h2>
<p>Every Ajax endpoint returns prices in the smallest unit of the shopper's currency. Formatting them in JavaScript means re-creating the shop's money format for every currency, including the ones without cents. Wherever you can, get HTML from a section instead, or format with <code>| money</code> in an alternate template.</p>
<h2>3. Check every response</h2>

<pre><code>async function shopifyFetch(url, options) {
  const response = await fetch(url, options);
  const text = await response.text();
  const data = text ? JSON.parse(text) : null;

  if (response.status === 429) {
    const wait = Number(response.headers.get('Retry-After')) || 2;
    throw new Error(`Too many requests, try again in ${wait}s`);
  }
  if (!response.ok) {
    throw new Error(data?.description || data?.message || `Request failed: ${response.status}`);
  }
  return data;
}</code></pre>

<div class="tablewrap"><table>
<tr><th>Status</th><th>Usually means</th></tr>
<tr><td class="num">400</td><td>A cart line that isn't there, or bad <code>sections</code> parameters</td></tr>
<tr><td class="num">404</td><td>Unknown product, variant or section</td></tr>
<tr><td class="num">417</td><td>Predictive search isn't available in the shopper's language</td></tr>
<tr><td class="num">422</td><td>Sold out, not enough stock, or an invalid parameter</td></tr>
<tr><td class="num">429</td><td>Too many requests; wait as long as <code>Retry-After</code> says</td></tr>
</table></div>
<h2>4. Fewer, calmer requests</h2>
<ul>
<li><strong>Debounce</strong> anything driven by typing.</li>
<li><strong>Queue</strong> cart changes so they run one at a time.</li>
<li><strong>Cancel</strong> requests whose answer no longer matters.</li>
<li><strong>Bundle</strong>: up to five sections per request, and sections inside cart requests.</li>
<li><strong>Wait</strong> until a block is visible before fetching it.</li>
</ul>
<h2>Which tool for which job</h2>
<div class="tablewrap"><table>
<tr><th>You want to…</th><th>Use</th></tr>
<tr><td>Read or change the cart</td><td>Cart API, with bundled <code>sections</code></td></tr>
<tr><td>Update part of the page after a choice</td><td>Section Rendering API</td></tr>
<tr><td>Find a variant ID from options</td><td><code>product.js</code></td></tr>
<tr><td>Show suggestions while typing</td><td><code>/search/suggest</code> with a section</td></tr>
<tr><td>Show "you may also like"</td><td>Product Recommendations API with a section</td></tr>
<tr><td>Get metafields into JavaScript</td><td>A JSON script tag, or an alternate template</td></tr>
<tr><td>Anything with private data</td><td>Not the theme: an app with a server</td></tr>
</table></div>
<h2>Your checklist for next time</h2>
<ul>
<li><strong>Start every URL from <code>window.Shopify.routes.root</code></strong> or a Liquid route.</li>
<li><strong>Treat prices as integers in the smallest unit.</strong> Prefer <code>| money</code> to JavaScript formatting.</li>
<li><strong>Check <code>response.ok</code></strong> and show Shopify's <code>description</code>.</li>
<li><strong>Respect <code>429</code> and <code>Retry-After</code>.</strong></li>
<li><strong>JSON for logic, sections for HTML.</strong></li>
<li><strong>Use <code>.js</code> and documented endpoints.</strong> Undocumented JSON can change without notice.</li>
<li><strong>Escape everything you print into JSON with <code>| json</code>.</strong></li>
<li><strong>Nothing secret in theme code.</strong> Ever.</li>
</ul>
<p>That's the series. You've gone from a plain search URL to every way a theme talks to Shopify without reloading the page. That completes level 3. Next on the path, level 4: <a href="../../variants/options-values-and-variants/">The variant switcher</a>.</p>
