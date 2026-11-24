---
title: "How paginate works"
part: 1
eyebrow: "Part 1 of 5 · The basics"
heading: "How <code>paginate</code> works"
lede: "A collection might have 3,000 products, but Liquid won't loop over 3,000 of anything. The <code>paginate</code> tag cuts the list into pages, and a URL parameter says which page you're on."
description: "A collection might have 3,000 products, but Liquid won't loop over 3,000 of anything. The paginate tag cuts the list into pages, and a URL parameter says which page you're on."
---
<h2>Why you need it</h2>
<p>Shopify's docs say a <code>for</code> loop over a list like <code>collection.products</code> gets at most 50 items without pagination. Wrap it in <code>paginate</code> and you choose the page size, and shoppers can reach the rest.</p>

<pre><code>{%- paginate collection.products by 24 -%}
  {%- for product in collection.products -%}
    {%- render 'product-card', product: product -%}
  {%- endfor -%}

  {{ paginate | default_pagination }}
{%- endpaginate -%}</code></pre>

<p>The search page in the first series did exactly this with <code>search.results by 36</code>.</p>
<h2>The page is in the URL</h2>

<pre><code>/collections/shirts?<mark>page=2</mark></code></pre>

<p>That's all a page is: the same collection, with <code>page=2</code>. It combines with everything else from earlier series: <code>?filter.v.option.color=Navy&amp;sort_by=price-ascending&amp;page=2</code> is the second page of navy shirts, cheapest first.</p>
<h2>The limits</h2>
<ul>
<li>The page size must be between 1 and 250.</li>
<li>Shoppers can page up to the 25,000th item, and no further. For bigger lists, filter them first.</li>
<li>You can paginate <code>collection.products</code>, <code>search.results</code>, <code>blog.articles</code>, <code>collections</code>, <code>product.variants</code>, customer orders and a few more.</li>
</ul>
<div class="note"><strong>Two paginated lists on one page</strong>Lists from section settings (a "product list" setting, for example) get their own page parameter so they can paginate independently. You can read it from <code>paginate.page_param</code> instead of assuming it's <code>page</code>.</div>
<h2>The <code>paginate</code> object</h2>
<div class="tablewrap"><table>
<tr><th>Property</th><th>What it holds</th></tr>
<tr><td><code>paginate.current_page</code></td><td>The page number you're on</td></tr>
<tr><td><code>paginate.pages</code></td><td>How many pages there are</td></tr>
<tr><td><code>paginate.items</code></td><td>How many items in total</td></tr>
<tr><td><code>paginate.page_size</code></td><td>Items per page</td></tr>
<tr><td><code>paginate.previous</code>, <code>paginate.next</code></td><td>Links to the neighbouring pages (with <code>.url</code>), or empty</td></tr>
<tr><td><code>paginate.parts</code></td><td>Every link for a numbered pager (Part 2)</td></tr>
</table></div>
<h2>Try it yourself</h2>
<ol class="steps">
<li>Open a big collection and add <code>?page=2</code>.</li>
<li>Add a filter and a sort to the same URL. The page parameter still works.</li>
<li>Try <code>?page=9999</code>. You get an empty page, not an error. Part 2 handles that.</li>
</ol>
