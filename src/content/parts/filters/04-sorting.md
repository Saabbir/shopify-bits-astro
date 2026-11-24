---
title: "Sorting"
part: 4
eyebrow: "Part 4 of 6 · Sorting"
heading: "Sorting"
lede: "Sorting is the simplest of the lot: one URL parameter, a list of options Liquid already gives you, and a select box."
description: "Sorting is the simplest of the lot: one URL parameter, a list of options Liquid already gives you, and a select box."
---
<h2>One parameter</h2>

<pre><code>/collections/shirts?<mark>sort_by=price-ascending</mark></code></pre>

<div class="tablewrap"><table>
<tr><th>Value</th><th>Order</th></tr>
<tr><td><code>manual</code></td><td>The merchant's own order ("Featured")</td></tr>
<tr><td><code>best-selling</code></td><td>Best selling first</td></tr>
<tr><td><code>title-ascending</code>, <code>title-descending</code></td><td>A–Z, Z–A</td></tr>
<tr><td><code>price-ascending</code>, <code>price-descending</code></td><td>Cheapest first, dearest first</td></tr>
<tr><td><code>created-ascending</code>, <code>created-descending</code></td><td>Oldest first, newest first</td></tr>
</table></div>
<h2>Let Liquid list the options</h2>
<p>Don't hard-code that table. <code>collection.sort_options</code> gives you each option's translated <code>name</code> and its <code>value</code>, and <code>collection.sort_by</code> tells you the current one (empty when the collection's default is in use, which <code>collection.default_sort_by</code> holds).</p>

<pre><code>{%- assign current = collection.sort_by | default: collection.default_sort_by -%}
&lt;label for="sort"&gt;Sort by&lt;/label&gt;
&lt;select id="sort" name="sort_by" form="facets"&gt;
  {%- for option in collection.sort_options -%}
    &lt;option value="{{ option.value }}" {% if option.value == current %}selected{% endif %}&gt;
      {{ option.name }}
    &lt;/option&gt;
  {%- endfor -%}
&lt;/select&gt;</code></pre>

<p>The <code>form="facets"</code> attribute makes the select part of the filter form from Part 3, even if it sits somewhere else in the layout. Then filters and sort travel together in one URL. (If you do this, drop the hidden <code>sort_by</code> input from Part 3 so it isn't sent twice.)</p>
<h2>Search has its own options</h2>
<p>On the search page, use <code>search.sort_options</code> and <code>search.sort_by</code>. Search adds a "Relevance" option and doesn't offer the manual order, because there is no merchant order for search results.</p>
<div class="note"><strong>Sorting isn't ranking</strong>The Search series explained that relevance ranking is Shopify's job. Sorting is different: it's a fixed rule the shopper chooses. If a client asks why "Featured" looks wrong, the answer is the collection's manual order in the admin, not theme code.</div>
