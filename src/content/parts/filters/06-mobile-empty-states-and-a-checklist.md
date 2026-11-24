---
title: "Mobile, empty states and a checklist"
part: 6
eyebrow: "Part 6 of 6 · Finishing"
heading: "Mobile filters, empty results, and a checklist"
lede: "On a phone, filters live in a drawer. Shoppers will also filter themselves into zero results. Both need a little thought."
description: "On a phone, filters live in a drawer. Shoppers will also filter themselves into zero results. Both need a little thought."
---
<h2>The mobile drawer</h2>
<p>Use the same form in a <code>&lt;dialog&gt;</code>. On a phone, instant updates behind a full-screen drawer are invisible and wasteful, so many themes switch to an explicit button that also shows the result:</p>

<pre><code>&lt;dialog id="filter-drawer" aria-label="Filters"&gt;
  {%- render 'facets', collection: collection -%}
  &lt;footer&gt;
    &lt;a href="{{ collection.url }}" data-clear&gt;Clear all&lt;/a&gt;
    &lt;button type="submit" form="facets"&gt;Show {{ collection.products_count }} results&lt;/button&gt;
  &lt;/footer&gt;
&lt;/dialog&gt;</code></pre>

<p><code>collection.products_count</code> is the count <em>after</em> filtering, so if the footer is part of what Part 5 swaps, the button always says how many products the shopper will get. <code>showModal()</code> traps focus inside the drawer and closes it with Esc; more on <code>&lt;dialog&gt;</code> in the Quick buy series.</p>
<h2>Zero results</h2>
<p>"No products found" with nothing else is a dead end. Give the shopper a way back:</p>

<pre><code>{%- if collection.products_count == 0 -%}
  &lt;p&gt;No products match those filters.&lt;/p&gt;
  &lt;p&gt;
    {%- for filter in collection.filters -%}
      {%- for value in filter.active_values -%}
        &lt;a href="{{ value.url_to_remove }}"&gt;Remove {{ value.label }}&lt;/a&gt;
      {%- endfor -%}
    {%- endfor -%}
    &lt;a href="{{ collection.url }}"&gt;Clear all filters&lt;/a&gt;
  &lt;/p&gt;
{%- endif -%}</code></pre>

<p>Disabling values with a count of 0 (Part 3) prevents most of these in the first place.</p>
<h2>Testing it properly</h2>
<ol class="steps">
<li>Tick two values in one filter: results are one <em>or</em> the other.</li>
<li>Add a value from another filter: results narrow (AND).</li>
<li>Set a price range of 20 to 50: the URL says <code>gte=20&amp;lte=50</code>, and prices match.</li>
<li>Change the sort, then a filter: the sort stays.</li>
<li>Go to page 2, then change a filter: you're back on page 1.</li>
<li>Press Back after each change: the previous state returns.</li>
<li>Reload a filtered URL: the same results and the same ticked boxes.</li>
<li>Turn JavaScript off: the form still works with full page loads.</li>
<li>On the search page: filtering keeps the search terms.</li>
</ol>
<h2>Your checklist for next time</h2>
<ul>
<li><strong>Filters are URL parameters.</strong> <code>filter.p.*</code> for products, <code>filter.v.*</code> for variants.</li>
<li><strong>Merchants create filters in Search &amp; Discovery.</strong> Up to 25; none on collections over 5,000 products.</li>
<li><strong>Draw from <code>collection.filters</code> or <code>search.filters</code></strong>, by <code>type</code>.</li>
<li><strong>Use a GET form</strong> named with <code>param_name</code> and <code>value</code>.</li>
<li><strong>Use Shopify's <code>url_to_add</code> and <code>url_to_remove</code></strong> instead of building URLs.</li>
<li><strong>Keep <code>sort_by</code> (and <code>q</code> on search)</strong> when filters change.</li>
<li><strong>Prices in the URL are in normal units</strong>, Liquid's in the smallest unit.</li>
<li><strong>Instant updates</strong>: debounce, section rendering, swap the counts, push history, handle Back.</li>
<li><strong>Never strand the shopper</strong> on zero results.</li>
</ul>
<p>That's the series. Next on the path: <a href="../../pagination/how-paginate-works/">Pagination, load more and infinite scroll</a>.</p>
