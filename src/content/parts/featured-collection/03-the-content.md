---
title: "The grid"
part: 3
eyebrow: "Part 3 of 5 · Cards"
heading: "The grid"
lede: "The loop uses limit, renders product-card, and passes show_vendor. View all is the collection URL."
description: "Limit the loop. Pass show_vendor into the card. Link view-all to collection.url."
---
<h2>The shared card, a few times</h2>
<pre><code>&lt;h2&gt;{{ section.settings.heading | escape }}&lt;/h2&gt;
&lt;ul&gt;
  {%- for product in chosen.products limit: section.settings.limit -%}
    &lt;li&gt;
      {%- render 'product-card',
           product: product,
           show_vendor: section.settings.show_vendor,
           eager: forloop.first -%}
    &lt;/li&gt;
  {%- endfor -%}
&lt;/ul&gt;
&lt;a href="{{ chosen.url }}"&gt;{{ 'sections.featured_collection.view_all' | t }}&lt;/a&gt;</code></pre>
<p><code>limit</code> on the loop is the newer behavior the Liquid series taught: it also limits what is fetched. <code>paginate</code> would read <code>?page=</code> from the homepage URL and is the wrong tool for a fixed row. The first card may load eager. The rest wait.</p>
<h2>Try it yourself</h2>
<ol class="steps">
<li>Set the limit to 4 on a collection of 20. Four cards should render.</li>
<li>Turn the vendor on. Only this section's cards should show it, because the flag was passed in.</li>
<li>Follow view all. It should be the collection page, with the full paginated grid.</li>
</ol>

