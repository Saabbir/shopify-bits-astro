---
title: "The variant, without JavaScript"
part: 2
eyebrow: "Part 2 of 5 · The id"
heading: "The variant, without JavaScript"
lede: "A hidden id is enough once a picker exists. Until that picker is there, a select named id is the whole control, and it works with JavaScript off."
description: "A select named id submits the variant. The variant series can replace the select later. The submitted name stays id."
---
<h2>A select that is the id</h2>
<p>A hidden input and a select cannot both be <code>name="id"</code>. The select is the field. Each option's value is <code>variant.id</code>. The selected option is the current variant.</p>
<pre><code>&lt;label for="Variant-{{ section.id }}"&gt;{{ 'products.product.variant' | t }}&lt;/label&gt;
&lt;select id="Variant-{{ section.id }}" name="id"&gt;
  {%- for variant in product.variants -%}
    &lt;option value="{{ variant.id }}"
      {% if variant == current %}selected{% endif %}
      {% unless variant.available %}disabled{% endunless %}&gt;
      {{ variant.title | escape }} — {{ variant.price | money }}
    &lt;/option&gt;
  {%- endfor -%}
&lt;/select&gt;</code></pre>
<p>The variant series builds radios and option values on top of this, and writes the chosen id into one field named <code>id</code>. Selling plans add <code>name="selling_plan"</code> beside it. Those series own the picker. This form owns the field they fill.</p>
<p>A product with one variant still needs the field. Hide the select with CSS when <code>product.has_only_default_variant</code> is true, and keep the option in the form. Removing the field submits an add with no variant.</p>
<h2>Try it yourself</h2>
<ol class="steps">
<li>On a product with two variants, choose the second and submit with JavaScript off. The cart line should be that variant.</li>
<li>Confirm a sold-out option is disabled, and that a shopper cannot submit it from the select.</li>
<li>On a single-variant product, hide the select and submit. The line should still be that variant, because the option is in the form.</li>
</ol>
