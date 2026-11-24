---
title: "How results are counted and ranked"
part: 4
eyebrow: "Part 4 of 6 · Relevance"
heading: "How Shopify decides what shows up first"
lede: "Getting the right products into the results is one problem. Getting them near the <em>top</em> is a different one, and it's mostly out of the theme's hands."
description: "Getting the right products into the results is one problem. Getting them near the top is a different one, and it's mostly out of the theme's hands."
---
<h2>Matching vs. ranking</h2>
<p>Think of search as two passes:</p>
<ol class="steps">
<li><strong>Matching:</strong> which products count as results at all? This gives you <code>search.results_count</code>.</li>
<li><strong>Ranking:</strong> in what order? This is the order of <code>search.results</code>.</li>
</ol>
<p>A healthy search has a sensible count <em>and</em> a sensible order. When we investigated a client store we found one problem in each pass, and they had different causes.</p>
<h2>What Shopify looks at</h2>
<p>Shopify searches a product's title, product type, vendor, tags, variant titles and SKUs, and the description. It also does some fuzzy matching: it allows small typos and matches close word forms. That's why searching <code>mars</code> also returns "Marsden" and even "Maroon". The words are close in spelling.</p>
<p>Shopify then scores each match and sorts by that score. The exact formula isn't public, and it changes as Shopify improves it. Newer products, popularity and which field the word matched in can all play a part.</p>
<h2>What we can and can't change</h2>
<div class="tablewrap"><table>
<tr><th>Lever</th><th>Who controls it</th><th>Effect</th></tr>
<tr><td>Which URL and options we send</td><td>Theme (us)</td><td>Changes which products match</td></tr>
<tr><td>How results look</td><td>Theme (us)</td><td>Cards, badges, layout</td></tr>
<tr><td>Product boosts</td><td>Search &amp; Discovery app (merchant)</td><td>Pushes chosen products up for chosen searches</td></tr>
<tr><td>Synonyms</td><td>Search &amp; Discovery app (merchant)</td><td>"puffer" also matches "padded", and so on</td></tr>
<tr><td>Product titles, tags, types</td><td>Product data (merchant)</td><td>Better data, better matches</td></tr>
<tr><td>The ranking formula</td><td>Shopify only</td><td>Nobody outside Shopify can change it</td></tr>
</table></div>
<h2>Search &amp; Discovery in one paragraph</h2>
<p><strong>Search &amp; Discovery</strong> is Shopify's free app for tuning search. Merchants use it to add synonym groups, boost specific products for specific searches, and set up filters. When a client says "this exact product should be first when people search for it", the answer is almost always a boost in Search &amp; Discovery, not theme code.</p>
<div class="note"><strong>A rule of thumb</strong>If the <em>count</em> is wrong, look at the request the theme sends. If the count is right but the <em>order</em> is off, look at Search &amp; Discovery and the product data.</div>
