---
title: "The predictive search API"
part: 3
eyebrow: "Part 3 of 5 · Search suggestions"
heading: "The predictive search API"
lede: "The Search series showed a theme that built its dropdown on the full search page. Shopify also has a dedicated, lighter endpoint for exactly this job, and it's what Dawn uses."
description: "The Search series showed a theme that built its dropdown on the full search page. Shopify also has a dedicated, lighter endpoint for exactly this job, and it's what Dawn uses."
---
<h2>Two ways to build a search dropdown</h2>
<div class="tablewrap"><table>
<tr><th></th><th><code>/search?…&amp;section_id=</code></th><th><code>/search/suggest</code></th></tr>
<tr><td>Used by</td><td>The theme in the <a href="../../search/predictive-search-the-dropdown/">Search series</a></td><td>Dawn and newer themes</td></tr>
<tr><td>Runs</td><td>A full search</td><td>A suggestion search, built for typing</td></tr>
<tr><td>Returns</td><td>Products, plus articles and pages if asked</td><td>Products, collections, pages, articles <em>and</em> suggested search terms</td></tr>
<tr><td>Liquid object</td><td><code>search</code></td><td><code>predictive_search</code></td></tr>
<tr><td>Partial last word</td><td>Needs <code>*</code> or <code>options[prefix]=last</code></td><td>Built in</td></tr>
</table></div>
<h2>The JSON version</h2>

<pre><code>/search/suggest.json?q=linen&amp;resources[type]=product,query&amp;resources[limit]=4</code></pre>

<div class="tablewrap"><table>
<tr><th>Parameter</th><th>Default</th><th>Allowed</th></tr>
<tr><td><code>q</code></td><td>Required</td><td>The text typed so far</td></tr>
<tr><td><code>resources[type]</code></td><td><code>query,product,collection,page</code></td><td>Any of <code>product</code>, <code>collection</code>, <code>page</code>, <code>article</code>, <code>query</code></td></tr>
<tr><td><code>resources[limit]</code></td><td>10</td><td>1 to 10</td></tr>
<tr><td><code>resources[limit_scope]</code></td><td><code>all</code></td><td><code>all</code> (limit in total) or <code>each</code> (limit per type)</td></tr>
<tr><td><code>resources[options][unavailable_products]</code></td><td><code>last</code></td><td><code>show</code>, <code>hide</code> or <code>last</code></td></tr>
</table></div>
<p>The answer groups results by type under <code>resources.results</code>: <code>queries</code>, <code>products</code>, <code>collections</code>, <code>pages</code> and <code>articles</code>. The <code>queries</code> are suggested search terms ("linen shirt", "linen trousers"), each with a <code>styled_text</code> that highlights what was typed.</p>
<p>You may also see <code>resources[options][fields]</code> in older code. Shopify has deprecated it: products always search all their fields, and the docs say a future update will ignore the parameter entirely.</p>
<h2>The section version</h2>
<p>For the dropdown itself, ask for HTML, exactly as the Search series did, but on the suggest URL:</p>

<pre><code>/search/suggest?q=linen&amp;resources[type]=product,query&amp;<mark>section_id=predictive-search</mark></code></pre>

<p class="file">sections/predictive-search.liquid (trimmed)</p>

<pre><code>{%- if predictive_search.performed -%}
  {%- for query in predictive_search.resources.queries -%}
    &lt;a href="{{ query.url }}"&gt;{{ query.styled_text }}&lt;/a&gt;
  {%- endfor -%}
  {%- for product in predictive_search.resources.products -%}
    {%- render 'product-card', product: product -%}
  {%- endfor -%}
{%- endif -%}</code></pre>

<p>Debounce the input and cancel stale requests, exactly as before. The endpoint is built for typing, but it still answers <code>429</code> with a <code>Retry-After</code> header if you hit it too hard.</p>
<h2>Things worth knowing</h2>
<ul>
<li>At most 10 results per type.</li>
<li>To keep a product out of suggestions, make it unlisted or use the <code>seo.hidden</code> metafield.</li>
<li>Collection suggestions only match the store's main language.</li>
<li>Predictive search only works in supported languages. The store's <code>&lt;script id="shopify-features"&gt;</code> tag in the <code>&lt;head&gt;</code> has a <code>predictiveSearch</code> flag that says whether it's on.</li>
<li>An unsupported shopper language gets <code>417</code>; a bad parameter gets <code>422</code> with a description.</li>
</ul>
