---
title: "The same card everywhere"
part: 4
eyebrow: "Part 4 of 5 · Callers"
heading: "The same card everywhere"
lede: "Collection, search, and recommendations each have a list of products. They render the same snippet. The card does not reach into section.settings to find out how."
description: "Featured collection, search, and recommendations all render product-card. show_vendor and eager are parameters. The card stays free of section.settings."
---
<h2>The caller knows the list</h2>
<p>A featured collection is a setting. Search results and recommendations are their own objects. All three are product drops by the time the card sees them, so the snippet stays the same.</p>
<p class="file">sections/featured-collection.liquid</p>

<pre><code>{%- assign collection = section.settings.collection -%}
{%- if collection != blank -%}
  &lt;ul&gt;
    {%- for product in collection.products limit: 4 -%}
      &lt;li&gt;
        {%- render 'product-card',
             product: product,
             show_vendor: section.settings.show_vendor,
             eager: forloop.first -%}
      &lt;/li&gt;
    {%- endfor -%}
  &lt;/ul&gt;
{%- endif -%}</code></pre>

<p>The section checks that a collection was chosen. The loop's <code>limit</code> is how many cards this section wants. <code>show_vendor</code> is that section's setting, passed in, because a search page has no such setting and the card still has to render there.</p>
<pre><code>{%- for product in search.results -%}
  &lt;li&gt;{%- render 'product-card', product: product -%}&lt;/li&gt;
{%- endfor -%}

{%- for product in recommendations.products -%}
  &lt;li&gt;{%- render 'product-card', product: product -%}&lt;/li&gt;
{%- endfor -%}</code></pre>

<p>Search owns the query, the pagination, and the ranking. Recommendations own where the list comes from, and the Recently viewed series fetches this same card through a small section so a handle stored in the browser becomes the real markup. None of those series redraw the image and the price.</p>
<div class="note"><strong>Leave section.settings in the section</strong>A card that reads <code>section.settings.show_vendor</code> works in the featured collection and prints nothing from a snippet, a block, or the recently viewed fragment. The parameter is what those callers can all supply. Omit it and the vendor stays hidden, which is the right default for search.</div>
<h2>Try it yourself</h2>
<ol class="steps">
<li>Point a featured collection at a collection and turn on its vendor setting. The vendor should show on those cards.</li>
<li>Search for a product in that collection. The same card should render, without the vendor, because search did not pass <code>show_vendor</code>.</li>
<li>Change the image widths in <code>snippets/product-card.liquid</code>. Collection, search, and recommendations should all pick up the change from that one file.</li>
</ol>
