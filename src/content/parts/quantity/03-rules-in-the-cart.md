---
title: "Rules in the cart"
part: 3
eyebrow: "Part 3 of 4 · The cart"
heading: "Rules in the cart"
lede: "Quantity rules apply to the whole order, not to one click. If the maximum is 100 and 90 are already in the cart, the product page should know that."
description: "Quantity rules apply to the whole order, not to one click. If the maximum is 100 and 90 are already in the cart, the product page should know that."
---
<h2>The cart's quantity input</h2>
<p>The cart line's input needs the same <code>min</code>, <code>max</code> and <code>step</code> as on the product page. The rule is on the line's variant:</p>
<p class="file">snippets/cart-item.liquid</p>

<pre><code>{%- assign rule = item.variant.quantity_rule -%}
&lt;input type="number" name="updates[]" value="{{ item.quantity }}"
       min="0" step="{{ rule.increment }}" {% if rule.max %}max="{{ rule.max }}"{% endif %}
       data-line-key="{{ item.key }}" aria-label="Quantity for {{ item.product.title | escape }}"&gt;
{%- if rule.min &gt; 1 -%}&lt;small&gt;Minimum {{ rule.min }}&lt;/small&gt;{%- endif -%}</code></pre>

<p><code>min="0"</code> rather than the rule's minimum, because 0 is how a line is removed (Cart series, Part 3). The minimum is shown in words.</p>
<h2>What's already in the cart</h2>
<p>On the product page, show how many of this variant are already in the cart, so the shopper understands why "+" stops early:</p>

<pre><code>{%- assign in_cart = 0 -%}
{%- for item in cart.items -%}
  {%- if item.variant_id == v.id -%}{%- assign in_cart = in_cart | plus: item.quantity -%}{%- endif -%}
{%- endfor -%}
{%- if in_cart &gt; 0 -%}&lt;p&gt;{{ in_cart }} in cart&lt;/p&gt;{%- endif -%}</code></pre>

<p>Then lower the input's <code>max</code> by that amount. Because it's Liquid, it's right on first load; because the section re-renders on variant change and the drawer re-renders on cart changes, it stays right.</p>
<h2>When a request breaks a rule</h2>
<p>The input attributes stop most mistakes, but a determined shopper (or an app) can still send a bad quantity. Shopify enforces the rules in the cart, so handle a failed request exactly as the Cart series did: check <code>response.ok</code>, show Shopify's <code>description</code>, and re-read the cart before redrawing. Never assume the cart holds the quantity you asked for.</p>
