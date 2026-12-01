---
title: "An empty collection"
part: 3
eyebrow: "Part 3 of 5 · Empty"
heading: "An empty collection"
lede: "A collection with no products is a finished page, not a broken grid. Filters that match nothing are a different empty state, and the Filters series owns that one."
description: "When collection.products is empty, the page still has its title and a sentence. A filtered empty grid is not this case."
---
<h2>No products is a sentence</h2>
<p>Inside the paginate tag, <code>collection.products</code> is the page you are on. <code>collection.products_count</code> is the total. A collection that really has nothing has a count of 0.</p>
<pre><code>{%- if collection.products_count == 0 -%}
  &lt;p&gt;{{ 'collections.general.empty' | t }}&lt;/p&gt;
{%- else -%}
  &lt;ul class="collection__grid"&gt;
    {%- for product in collection.products -%}
      &lt;li&gt;{%- render 'product-card', product: product, eager: forloop.first -%}&lt;/li&gt;
    {%- endfor -%}
  &lt;/ul&gt;
{%- endif -%}</code></pre>
<p>The title and the description stay. The grid does not render an empty <code>ul</code>. A collection that has products, and a filter that matches none of them, still has a count above 0. That empty grid is the Filters series, because the products are there and the URL is what hid them.</p>
<h2>Try it yourself</h2>
<ol class="steps">
<li>Open a collection with no products. The title should show, and the empty sentence should show, with no empty cards.</li>
<li>Add one product. The sentence should go, and one card should render.</li>
<li>On a collection that has products, apply a filter that matches nothing. That state should wait for the Filters series. It is not this sentence.</li>
</ol>
