---
title: "The form that adds"
part: 1
eyebrow: "Part 1 of 5 · The form"
heading: "The form that adds"
lede: "Add to cart is a form. JavaScript can send it later. With JavaScript off, the same fields still post, and the cart still gains a line."
description: "The product form posts the variant id and a quantity. The button is type submit. The form id matches the one the quantity element already uses."
---
<h2>The names Shopify reads</h2>
<p>The HTML series named the two fields. This is the form around them. <code>{% form 'product', product %}</code> prints the form, the action, and the hidden fields Shopify needs. The variant series replaces the control that chooses the id. The id itself stays <code>name="id"</code>.</p>
<p class="file">snippets/product-form.liquid</p>

<pre><code>{%- assign form_id = 'product-form-' | append: section.id -%}
{%- assign current = product.selected_or_first_available_variant -%}
{% form 'product', product, id: form_id %}
  &lt;input type="hidden" name="id" value="{{ current.id }}"&gt;
  &lt;label for="Quantity-{{ section.id }}"&gt;{{ 'products.product.quantity' | t }}&lt;/label&gt;
  &lt;input id="Quantity-{{ section.id }}" type="number" name="quantity" value="1" min="1"&gt;
  &lt;button type="submit" name="add" {% unless current.available %}disabled{% endunless %}&gt;
    {%- if current.available -%}
      {{ 'products.product.add_to_cart' | t }}
    {%- else -%}
      {{ 'products.product.sold_out' | t }}
    {%- endif -%}
  &lt;/button&gt;
{% endform %}</code></pre>

<p>The form id is <code>product-form-</code> plus <code>section.id</code>. That is the id the quantity element already points at with its <code>form</code> attribute, so the stepper can sit outside the form and still submit with it. A button with no type, inside this form, adds the product. Gallery arrows and dialog openers in the same section use <code>type="button"</code>.</p>
<div class="note"><strong>One current variant</strong><code>selected_or_first_available_variant</code> is the variant in the URL, or the first one that can be bought. When every variant is sold out, it is the first variant, and <code>available</code> is false, so the button is disabled and the label says sold out.</div>
<h2>Try it yourself</h2>
<ol class="steps">
<li>Disable JavaScript and submit the form. The cart page should show the variant, with quantity 1.</li>
<li>Open a sold-out product. The button should be disabled, and the label should be the sold-out string.</li>
<li>Put a "next image" button inside the form with no <code>type</code>. Clicking it should add the product. Give it <code>type="button"</code> and the click should only move the image.</li>
</ol>
