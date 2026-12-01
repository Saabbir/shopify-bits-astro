---
title: "Schema and the empty state"
part: 2
eyebrow: "Part 2 of 5 · Empty"
heading: "Schema and the empty state"
lede: "A product setting is blank until the merchant picks one, and it has no default. A product that was deleted is blank too."
description: "Guard section.settings.product. Blocks for a heading and text sit beside the form."
---
<h2>Blank means no product</h2>
<pre><code>{%- assign chosen = section.settings.product -%}
{%- if chosen == blank -%}
  &lt;p&gt;{{ 'sections.featured_product.pick' | t }}&lt;/p&gt;
{%- endif -%}
{% schema %}
{
  "name": "Featured product",
  "settings": [
    { "type": "product", "id": "product", "label": "Product" }
  ],
  "blocks": [
    { "type": "heading", "name": "Heading", "settings": [{ "type": "text", "id": "heading", "label": "Heading", "default": "Featured" }] },
    { "type": "text", "name": "Text", "settings": [{ "type": "richtext", "id": "text", "label": "Text", "default": "&lt;p&gt;A short description.&lt;/p&gt;" }] }
  ],
  "presets": [{ "name": "Featured product", "blocks": [{ "type": "heading" }, { "type": "text" }] }]
}
{% endschema %}</code></pre>
<p>Printing the product setting on its own prints the handle, the same way a collection setting does. The title is <code>chosen.title</code>. A product the merchant deletes comes back blank. Show the sentence. Do not render a form for nil.</p>
<h2>Try it yourself</h2>
<ol class="steps">
<li>Leave the product empty. The sentence should show and the form should not.</li>
<li>Choose a product, then delete it in the admin. Reload. The sentence should be back.</li>
<li>Add the section from the preset. A heading block and a text block should already be there, with no product yet.</li>
</ol>

