---
title: "The product section"
part: 2
eyebrow: "Part 2 of 5 · The section"
heading: "The product section"
lede: "The section is offered only on the product template, and only once. A product with no media still has a title and a form."
description: "limit 1, enabled_on product, the title escaped, the form rendered."
---
<h2>Once, on the product template</h2>
<pre><code>&lt;div class="product"&gt;
  &lt;div class="product__media"&gt;
    {%- render 'product-media', product: product -%}
  &lt;/div&gt;
  &lt;div class="product__info"&gt;
    &lt;h1&gt;{{ product.title | escape }}&lt;/h1&gt;
    &lt;p&gt;{{ product.price | money }}&lt;/p&gt;
    {%- render 'product-form', product: product -%}
  &lt;/div&gt;
&lt;/div&gt;
{% schema %}
{
  "name": "Product",
  "limit": 1,
  "enabled_on": { "templates": ["product"] },
  "settings": [
    { "type": "checkbox", "id": "show_vendor", "label": "Show vendor", "default": false }
  ]
}
{% endschema %}</code></pre>
<p><code>limit</code> of 1 and <code>enabled_on</code> the product template mean the editor will not offer a second copy, and will not offer it on the homepage. <code>product</code> exists on this template, and passing it into the snippets keeps the contract the snippet series set. The media snippet is the one the media series builds. If it is not in the theme yet, the featured image and <code>image_tag</code> hold the place.</p>
<h2>Try it yourself</h2>
<ol class="steps">
<li>Try to add the section on the homepage. It should not be in the list.</li>
<li>On a product with no images, the title and the form should still render.</li>
<li>The price should be the money filter, in the shop's currency.</li>
</ol>

