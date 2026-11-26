---
title: "One canonical URL"
part: 2
eyebrow: "Part 2 of 5 · Canonical"
heading: "One canonical URL, the one Shopify computed"
lede: "The same collection can be reached with a sort parameter, a filter, a page number and a market prefix. canonical_url is the address Shopify wants search engines to treat as the page. Build your own and you will disagree with it."
description: "The same collection can be reached with a sort parameter, a filter, a page number and a market prefix. canonical_url is the address Shopify wants search engines to treat as the page. Build your own and you will disagree with it."
---
<h2>Print the object</h2>
<p class="file">layout/theme.liquid</p>

<pre><code>&lt;link rel="canonical" href="{{ canonical_url }}"&gt;</code></pre>

<p>That one line is the whole feature. <code>canonical_url</code> already includes the market prefix and the locale, and it follows the page Shopify considers canonical. A string you assemble from <code>shop.url</code> and <code>request.path</code> drops the locale, or keeps a tracking query, or points page 2 of a collection at a URL the filters rewrote.</p>
<h2>Ways themes create a second URL</h2>
<ul>
<li><strong>A canonical that ignores the market.</strong> The French page then claims to be the English page. The Markets series is why every URL, including this one, has to be locale-aware. The object already is.</li>
<li><strong>Canonicals in a section as well as the layout.</strong> Two <code>&lt;link rel="canonical"&gt;</code> tags is how a product template "helps" and then contradicts the layout.</li>
<li><strong>Pointing every filtered view at the unfiltered collection by hand.</strong> If you need that, you're reimplementing <code>canonical_url</code>. Check what it outputs on a filtered URL before replacing it.</li>
</ul>
<div class="note"><strong>Look at it on a real page</strong>View source on a product, a collection at page 2, and a translated URL. The href should be absolute, on the right host, with the right locale. If it isn't, the store's domain and market settings are the place to fix, not a Liquid concatenation.</div>
<p>Part 3 is the structured data that sits next to this tag and describes the product the URL points at.</p>
