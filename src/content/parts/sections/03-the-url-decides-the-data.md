---
title: "The URL decides the data"
part: 3
eyebrow: "Part 3 of 6 · Context"
heading: "The URL decides what the section knows"
lede: "A section rendered on its own still needs to know which product, which collection, which page of results. It gets all of that from the URL you request, and only from the URL."
description: "A section rendered on its own still needs to know which product, which collection, which page of results. It gets all of that from the URL you request, and only from the URL."
---
<h2>Same section, different URLs</h2>
<p>Take Dawn's main product section. Request it on different URLs and it sees different data:</p>
<div class="tablewrap"><table>
<tr><th>You request</th><th>The section sees</th></tr>
<tr><td><code>/products/linen-overshirt?section_id=…</code></td><td>The overshirt, with its first available variant selected</td></tr>
<tr><td><code>/products/linen-overshirt?<mark>variant=41234567890456</mark>&amp;section_id=…</code></td><td>The overshirt with that variant selected: its price, its image, its stock</td></tr>
<tr><td><code>/collections/shirts?<mark>page=2</mark>&amp;section_id=…</code></td><td>The second page of shirts</td></tr>
<tr><td><code>/collections/shirts?<mark>filter.v.availability=1&amp;sort_by=price-ascending</mark>&amp;section_id=…</code></td><td>Only in-stock shirts, cheapest first</td></tr>
<tr><td><code>/search?<mark>q=linen</mark>&amp;section_id=…</code></td><td>Search results for "linen"</td></tr>
</table></div>
<p>This is how a variant picker updates the price without reloading the page, and how collection filters work without a reload. The theme builds the URL the page <em>would</em> have, and asks for just the sections that change.</p>
<h2>Variant switching, step by step</h2>
<div class="flow">
<div class="step"><b>1. Pick a size</b>The shopper clicks "L".</div>
<div class="arrow">→</div>
<div class="step"><b>2. Build the URL</b><code>?variant=…&amp;section_id=…</code></div>
<div class="arrow">→</div>
<div class="step"><b>3. Shopify renders</b>The section, as if that variant were in the address bar.</div>
<div class="arrow">→</div>
<div class="step"><b>4. Swap</b>Price, image, buy button.</div>
<div class="arrow">→</div>
<div class="step"><b>5. Update the address bar</b>So a copied link keeps the size.</div>
</div>
<p>Newer Dawn versions build the URL from the chosen option values rather than a variant ID, but the idea is identical: describe the page in the URL, let Liquid do the rest.</p>
<h2>What the URL can't carry</h2>
<p>Liquid can only see parameters Shopify itself understands: <code>variant</code>, <code>page</code>, <code>q</code>, <code>sort_by</code>, the <code>filter.</code> family, <code>selling_plan</code> and so on. It can't read parameters you make up.</p>

<pre><code>/products/linen-overshirt?<span class="del">highlight=red</span>&amp;section_id=…   <span class="c">← the section never sees "highlight"</span></code></pre>

<p>And, as in Part 1, you can't pass section settings. If a section needs to behave differently, give it its own file (a small static section), or use an alternate template, which the Ajax API series covers.</p>
<h2>Use locale-aware paths</h2>
<p>On a store with several languages or markets, the same product lives at <code>/products/…</code> and <code>/fr/products/…</code>. Build the URL from where the shopper already is, so the section comes back in their language and currency:</p>

<pre><code>// The current page, keeping its locale prefix
fetch(window.location.pathname + '?section_id=' + sectionId);

// The store root, with the locale prefix
fetch(window.Shopify.routes.root + '?sections=' + ids.join(','));</code></pre>

<p>Liquid gives you locale-aware URLs too: <code>product.url</code>, <code>collection.url</code> and the <code>routes</code> object already include the prefix.</p>
