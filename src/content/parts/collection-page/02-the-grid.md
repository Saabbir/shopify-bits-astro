---
title: "The grid"
part: 2
eyebrow: "Part 2 of 5 · Cards"
heading: "The grid"
lede: "The grid is the product card, once per product on this page. Paginate sets how many. A featured collection uses limit instead, because paginate reads the page query."
description: "Paginate collection.products and render product-card. The first card on the page can load early. The rest wait."
---
<h2>A page of cards</h2>
<p class="file">sections/main-collection.liquid</p>

<pre><code>{%- paginate collection.products by section.settings.per_page -%}
  &lt;ul class="collection__grid"&gt;
    {%- for product in collection.products -%}
      &lt;li&gt;
        {%- render 'product-card',
             product: product,
             eager: forloop.first -%}
      &lt;/li&gt;
    {%- endfor -%}
  &lt;/ul&gt;
  {{ paginate | default_pagination }}
{%- endpaginate -%}</code></pre>

<p><code>per_page</code> is a range setting. The Pagination series replaces <code>default_pagination</code> with load-more and infinite scroll. The card is the snippet series. This loop is the only new piece: the collection's own products, for this page of results.</p>
<p>The first card on the page may be the largest image, so it can load eager. Cards after it stay lazy. A hero above the grid, from the homepage, is a different page. Here the collection image, when it is present and large, is the one the Page speed series would mark eager, and the cards wait.</p>
<h2>Try it yourself</h2>
<ol class="steps">
<li>Set the page size to 8 and open a collection with more products. The grid should show 8, and the pagination links should add <code>?page=2</code>.</li>
<li>Confirm each card is the shared <code>product-card</code> snippet, not a second copy of the markup.</li>
<li>On page 2, the first card of that page may be eager. Cards below it should be lazy.</li>
</ol>
