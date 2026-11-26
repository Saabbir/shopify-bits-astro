---
title: "Structured data"
part: 3
eyebrow: "Part 3 of 5 · Structured data"
heading: "Let the structured_data filter describe the product"
lede: "Product and article pages can hand search engines a JSON-LD description. Shopify already builds it. A second copy, assembled with append, is where prices turn into 0.00 and quotes break the JSON."
description: "Product and article pages can hand search engines a JSON-LD description. Shopify already builds it. A second copy, assembled with append, is where prices turn into 0.00 and quotes break the JSON."
---
<h2>The filter</h2>
<p><code>structured_data</code> works on a product and on an article. A product with variants becomes a <code>ProductGroup</code>. A product without variants becomes a <code>Product</code>. An article becomes an <code>Article</code>. It does not cover collections, and it does not include the review rating from the Reviews series.</p>
<p class="file">sections/main-product.liquid</p>

<pre><code>&lt;script type="application/ld+json"&gt;
  {{ product | structured_data }}
&lt;/script&gt;</code></pre>

<p class="file">sections/main-article.liquid</p>

<pre><code>&lt;script type="application/ld+json"&gt;
  {{ article | structured_data }}
&lt;/script&gt;</code></pre>

<p>One of each per page. The product form, the quick view and a featured-product section should not each emit another copy, or a quick view modal publishes a second product.</p>
<h2>When you're tempted to write your own</h2>
<p>Building JSON with <code>append</code> and <code>money_without_currency</code> applies the money filter to the whole string and can print <code>0.00</code>. A locale that uses a comma as the decimal mark then produces a price schema.org won't accept. The filter avoids both. If you do write a field yourself, output the number with <code>| json</code> and a plain decimal (<code>divided_by: 100.0</code>), never a money filter.</p>
<p>Reviews are the one field the filter leaves out. The <a href="../../reviews/reviews-checklist/">Reviews series</a> covers where that rating may go: inside the single product object, and only when the metafield exists. An app block that already prints product JSON-LD means you remove one of the two.</p>
<div class="note"><strong>Validate against the page, not the snippet</strong>View source, find every <code>application/ld+json</code> script, and check there is one product and it matches the visible price. A rich-result test on a duplicated schema is how this bug usually surfaces.</div>
