---
title: "What needs shipping"
part: 2
eyebrow: "Part 2 of 4 · Shipping"
heading: "Lines that never need an address"
lede: "A gift card and a download don't go in a parcel. The variant already knows that, and the cart knows whether the whole order still needs one."
description: "A gift card and a download don't go in a parcel. The variant already knows that, and the cart knows whether the whole order still needs one."
---
<h2>The flag on the variant</h2>
<p><code>variant.requires_shipping</code> is false for gift cards and for products the merchant marked as not requiring shipping. Everything else is true, including a shirt that's currently sold out.</p>
<p class="file">snippets/product-price.liquid</p>

<pre><code>{%- unless variant.requires_shipping -%}
  &lt;p&gt;{{ 'products.product.no_shipping' | t }}&lt;/p&gt;
{%- endunless -%}</code></pre>

<p>The same flag is on the cart line, as <code>item.requires_shipping</code>, so the cart can mark the gift card line without guessing from the title.</p>
<h2>The flag on the cart</h2>
<p><code>cart.requires_shipping</code> is true if <em>any</em> line needs an address. A cart with a shirt and a gift card still needs shipping. A cart with only gift cards does not, and checkout won't ask for an address.</p>
<p class="file">sections/main-cart.liquid</p>

<pre><code>{%- if cart.requires_shipping -%}
  &lt;p&gt;{{ 'cart.shipping_at_checkout' | t }}&lt;/p&gt;
{%- endif -%}
{%- if cart.taxes_included -%}
  &lt;p&gt;{{ 'cart.taxes_included' | t }}&lt;/p&gt;
{%- endif -%}</code></pre>

<div class="note"><strong>Don't collect the address yourself</strong>The theme never asks for a shipping address in the cart. Checkout already does, and only when <code>cart.requires_shipping</code> is true. A form you add will disagree with markets, pickup and local delivery.</div>
<h2>Try it yourself</h2>
<ol class="steps">
<li>Open a gift card product and print <code>variant.requires_shipping</code>. It should be false.</li>
<li>Add only that gift card. <code>cart.requires_shipping</code> in the cart template should be false.</li>
<li>Add a normal product beside it. The cart flag flips to true, and the gift card line stays false.</li>
</ol>
<p>Part 3 is the extra form a gift card needs when it's going to someone else.</p>
