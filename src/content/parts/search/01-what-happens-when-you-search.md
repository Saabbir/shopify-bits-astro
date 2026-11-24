---
title: "What happens when you search"
part: 1
eyebrow: "Part 1 of 6 · The basics"
heading: "What happens when you search a Shopify store"
lede: "Before we touch the dropdown that appears while you type, let's look at the plain, old-fashioned search page. Everything else is built on top of it."
description: "Before we touch the dropdown that appears while you type, let's look at the plain, old-fashioned search page. Everything else is built on top of it."
---
<h2>Search is just a URL</h2>
<p>On every Shopify store there is a page at <code>/search</code>. You can use it without any search box at all. Paste this into your browser:</p>

<pre><code>https://your-store.com/search?q=overshirt&amp;type=product</code></pre>

<p>That's the whole search. The bits after the <code>?</code> are called <strong>query parameters</strong>, and each one tells Shopify something:</p>
<ul>
<li><code>q=overshirt</code> is the thing you searched for. "q" is short for query.</li>
<li><code>type=product</code> says "only show me products". Without it, Shopify might also return blog articles and pages.</li>
</ul>
<p>When you type into the search box in the header and press Enter, the browser builds exactly this URL for you. You can see it in the header form in our theme:</p>
<p class="file">sections/header.liquid</p>

<pre><code>&lt;form action="{{ routes.search_url }}" role="search"&gt;
  &lt;input type="search" name="q" ...&gt;
  &lt;input type="hidden" name="type" value="product"&gt;
&lt;/form&gt;</code></pre>

<p>The input is called <code>q</code>, and a hidden input adds <code>type=product</code>. Submit the form and you land on <code>/search?q=...&amp;type=product</code>.</p>
<h2>Shopify does the searching, the theme does the showing</h2>
<p>This is the most important idea in the whole series, so it's worth saying slowly:</p>
<div class="note"><strong>Two separate jobs</strong>Shopify's servers decide <em>which</em> products match and in <em>what order</em>. Our theme only decides <em>how they look</em>. We never write the matching logic ourselves.</div>
<p>Shopify reads <code>q</code>, finds the matching products and hands the theme a Liquid object called <code>search</code>. Our template then loops over it and draws the product cards.</p>
<p class="file">sections/main-search.liquid (trimmed)</p>

<pre><code>{%- paginate search.results by 36 -%}
  {{ 'search.general.results_with_terms_count' | t:
       count: search.results_count, terms: search.terms }}

  {%- for result in search.results -%}
    {%- render 'product-item', product: result -%}
  {%- endfor -%}

  {%- render 'pagination', paginate: paginate -%}
{%- endpaginate -%}</code></pre>

<h3>The three things worth remembering</h3>
<div class="tablewrap"><table>
<tr><th>Liquid</th><th>What it holds</th></tr>
<tr><td><code>search.terms</code></td><td>The text the shopper typed, exactly as it arrived in <code>q</code>.</td></tr>
<tr><td><code>search.results_count</code></td><td>How many results matched in total. This is the number in "13 results for…".</td></tr>
<tr><td><code>search.results</code></td><td>The matching products, already sorted by relevance. We show 36 per page.</td></tr>
</table></div>
<p>Keep <code>search.terms</code> in mind. It plays a big part in the bug later, because it holds <em>exactly</em> what was in the URL, including any odd characters.</p>
<h2>Try it yourself</h2>
<ol class="steps">
<li>Open <code>your-store.com/search?q=jumper&amp;type=product</code>.</li>
<li>Note the result count at the top.</li>
<li>Remove <code>&amp;type=product</code> from the URL and reload. You may see journal articles mixed in.</li>
</ol>
<p>That's the plain search page. In Part 2 we'll look at the dropdown that shows results while you're still typing.</p>
