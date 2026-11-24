---
title: "Filters are URL parameters"
part: 1
eyebrow: "Part 1 of 6 · The basics"
heading: "Filters are just URL parameters"
lede: "Like search in the very first series, collection filtering is a URL before it's anything else. Understand the URL and the rest of this series is plumbing."
description: "Like search in the very first series, collection filtering is a URL before it's anything else. Understand the URL and the rest of this series is plumbing."
---
<h2>Try one</h2>

<pre><code>/collections/all?<mark>filter.v.availability=1</mark></code></pre>

<p>Open that on any store with filters set up and you'll see only products that are in stock. Add a second one:</p>

<pre><code>/collections/all?filter.v.availability=1&amp;<mark>filter.v.option.color=Navy</mark></code></pre>

<p>Now it's in-stock <em>and</em> navy. Every checkbox on a filtered collection page just adds or removes one of these parameters.</p>
<h2>Reading a filter parameter</h2>
<p>Shopify's format is <code>filter.<em>scope</em>.<em>attribute</em>=<em>value</em></code>:</p>
<div class="tablewrap"><table>
<tr><th>Parameter</th><th>Means</th></tr>
<tr><td><code>filter.p.product_type=Shirts</code></td><td>Product level: product type is Shirts</td></tr>
<tr><td><code>filter.p.vendor=Acme</code></td><td>Product level: vendor</td></tr>
<tr><td><code>filter.p.m.custom.made_in=Portugal</code></td><td>Product metafield <code>custom.made_in</code></td></tr>
<tr><td><code>filter.v.option.color=Navy</code></td><td>Variant level: the Color option</td></tr>
<tr><td><code>filter.v.availability=1</code></td><td>In stock (<code>0</code> is out of stock)</td></tr>
<tr><td><code>filter.v.price.gte=20&amp;filter.v.price.lte=50</code></td><td>Price from 20 to 50</td></tr>
</table></div>
<p><code>p</code> filters look at the product, <code>v</code> filters at its variants. Several values for one filter can go comma-separated (<code>color=Navy,Sand</code>) or as repeated parameters.</p>
<h2>AND between filters, OR within one</h2>
<p>Shopify combines different filters with AND, and values inside one filter with OR:</p>

<pre><code>filter.v.option.color=Navy,Sand &amp; filter.v.option.size=M
→ (Navy OR Sand) AND M</code></pre>

<p>That matches how shoppers think: "navy or sand, in my size".</p>
<h2>Merchants create filters, themes show them</h2>
<div class="note"><strong>Two separate jobs, again</strong>Filters are created by the merchant in the Search &amp; Discovery app: which ones, in what order, with what labels. A filter that hasn't been created there does nothing, even if you type its parameter into the URL. The theme's job is to draw whatever filters exist and send the right parameters.</div>
<h2>Limits worth knowing</h2>
<ul>
<li>A store can have up to 25 filters.</li>
<li>Collections with more than 5,000 products don't show filters.</li>
<li>On the search page, filters are worked out from the first 1,000 results.</li>
</ul>
<p>If a client says "the filters disappeared on our All products page", check the product count before the code.</p>
