---
title: "The product and the form"
part: 3
eyebrow: "Part 3 of 5 · The form"
heading: "The product and the form"
lede: "Pass the chosen product into the product form. The section's product is an assign, and a snippet cannot see an assign unless you pass it."
description: "Render product-form with product: chosen. The heading blocks render beside it."
---
<h2>Pass the product in</h2>
<pre><code>{%- for block in section.blocks -%}
  &lt;div {{ block.shopify_attributes }}&gt;
    {%- if block.type == 'heading' and block.settings.heading != blank -%}
      &lt;h2&gt;{{ block.settings.heading | escape }}&lt;/h2&gt;
    {%- elsif block.type == 'text' -%}
      {{ block.settings.text }}
    {%- endif -%}
  &lt;/div&gt;
{%- endfor -%}
&lt;h3&gt;{{ chosen.title | escape }}&lt;/h3&gt;
&lt;p&gt;{{ chosen.price | money }}&lt;/p&gt;
{%- if chosen.featured_image != blank -%}
  {{ chosen.featured_image | image_tag: widths: '400, 800', sizes: '(min-width: 750px) 40vw, 100vw', loading: 'lazy' }}
{%- endif -%}
{%- render 'product-form', product: chosen -%}</code></pre>
<p>The product form snippet reads <code>product</code>. On a homepage the template has no product, and the assign in this section stays in this section. Passing <code>product: chosen</code> is what the snippet series required of a nested render. <code>section</code> is already visible, so the form id still includes <code>section.id</code>.</p>
<h2>Try it yourself</h2>
<ol class="steps">
<li>On the homepage, submit the form with JavaScript off. The cart should gain that product.</li>
<li>Remove the <code>product:</code> parameter and reload. The form should have no variant, because the snippet cannot see the assign.</li>
<li>Put the parameter back. A sold-out product should render a disabled button.</li>
</ol>

