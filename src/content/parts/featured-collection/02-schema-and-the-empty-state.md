---
title: "Schema and the empty state"
part: 2
eyebrow: "Part 2 of 5 · Empty"
heading: "Schema and the empty state"
lede: "Without a collection, the section is a sentence. With a collection that has no products, it is a different sentence."
description: "A blank collection setting and a collection with a product count of zero are two empty states."
---
<h2>Two ways to have nothing</h2>
<p class="file">sections/featured-collection.liquid</p>
<pre><code>{%- assign chosen = section.settings.collection -%}
{%- if chosen == blank -%}
  &lt;p&gt;{{ 'sections.featured_collection.pick' | t }}&lt;/p&gt;
{%- elsif chosen.products_count == 0 -%}
  &lt;h2&gt;{{ section.settings.heading | escape }}&lt;/h2&gt;
  &lt;p&gt;{{ 'sections.featured_collection.empty' | t }}&lt;/p&gt;
{%- endif -%}
{% schema %}
{
  "name": "Featured collection",
  "settings": [
    { "type": "text", "id": "heading", "label": "Heading", "default": "Featured" },
    { "type": "collection", "id": "collection", "label": "Collection" },
    { "type": "range", "id": "limit", "min": 2, "max": 12, "step": 1, "label": "Products", "default": 4 },
    { "type": "range", "id": "columns", "min": 2, "max": 4, "step": 1, "label": "Columns", "default": 4 },
    { "type": "checkbox", "id": "show_vendor", "label": "Show vendor", "default": false }
  ]
}
{% endschema %}</code></pre>
<p>A collection setting has no default. Printing <code>section.settings.collection</code> alone prints a handle once one is chosen. The count is what tells an empty collection from a missing one.</p>
<h2>Try it yourself</h2>
<ol class="steps">
<li>Leave the collection unset. The pick-a-collection sentence should show, and the heading can stay.</li>
<li>Point it at a collection with no products. The empty-collection sentence should show.</li>
<li>Add a product to that collection. The sentence should be replaced by cards.</li>
</ol>

