---
title: "The product card"
part: 3
eyebrow: "Part 3 of 5 · The card"
heading: "The product card"
lede: "One snippet prints the image, the title, the vendor, and the price. The link owns the image and the title. Anything that acts on the page sits beside that link."
description: "snippets/product-card.liquid takes product, show_vendor, and eager. The image alt falls back to the title. The price is in cents. The quick-add button is a sibling of the link."
---
<h2>The markup every grid shares</h2>
<p class="file">snippets/product-card.liquid</p>

<pre><code>{%- liquid
  if eager or forloop.first
    assign loading = 'eager'
  else
    assign loading = 'lazy'
  endif
  assign image = product.featured_image
  if image.alt != blank
    assign alt = image.alt
  else
    assign alt = product.title
  endif
-%}
&lt;div class="product-card"&gt;
  &lt;a href="{{ product.url }}"&gt;
    {%- if image != blank -%}
      {{ image | image_tag:
           widths: '400, 600, 800',
           sizes: '(min-width: 1000px) 25vw, 50vw',
           loading: loading,
           alt: alt }}
    {%- endif -%}
    &lt;h3&gt;{{ product.title | escape }}&lt;/h3&gt;
  &lt;/a&gt;
  {%- if show_vendor and product.vendor != blank -%}
    &lt;p&gt;{{ product.vendor | escape }}&lt;/p&gt;
  {%- endif -%}
  &lt;p&gt;
    {{ product.price | money }}
    {%- if product.compare_at_price &gt; product.price -%}
      &lt;s&gt;{{ product.compare_at_price | money }}&lt;/s&gt;
    {%- endif -%}
  &lt;/p&gt;
  {%- render 'rating', product: product -%}
&lt;/div&gt;</code></pre>

<p><code>eager</code> comes from the caller's loop. <code>forloop.first</code> is set when this snippet was rendered with <code>for</code>. Either one loads the first card immediately. The HTML series owns the alt fallback: the image's alt when it has one, the product title when it does not. Pass that string to <code>image_tag</code> without escaping it first.</p>
<p><code>product.price</code> is already in cents. <code>money</code> formats it. <code>compare_at_price</code> is shown when it is higher than the price. When <code>product.price_varies</code> is true, that price is the lowest one, and the product page shows the selected variant. The heading is an <code>h3</code> because the section around the grid owns the <code>h2</code>.</p>
<div class="note"><strong>The link and the button are siblings</strong>The HTML series splits them. The link wraps the image and the title. Quick buy adds its button after the link, in this same file, when that series is wired up. A button inside the link is invalid markup, and the browser will rewrite the tree.</div>
<h2>Try it yourself</h2>
<ol class="steps">
<li>Render the card for one product whose image alt is set, and one whose alt is empty. The first <code>img</code> should use the admin alt. The second should use the product title.</li>
<li>Give a variant a compare-at price above its price, and another where the two are equal. Only the higher compare-at should render, struck through.</li>
<li>Inspect the card. The <code>a</code> should contain the image and the title. A quick-add button, once Quick buy is added, should be a sibling of that link.</li>
</ol>
