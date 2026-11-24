---
title: "Selling plans in the cart"
part: 5
eyebrow: "Part 5 of 6 · The cart"
heading: "Selling plans in the cart"
lede: "The plan travels with add to cart, lives on the cart line, and can even be changed from the cart drawer. Everything from the Cart series still applies, with one more field."
description: "The plan travels with add to cart, lives on the cart line, and can even be changed from the cart drawer. Everything from the Cart series still applies, with one more field."
---
<h2>Adding with a plan</h2>
<p>With the picker from Part 3 inside the form, FormData already includes <code>selling_plan</code>. With JSON, add it to the item:</p>

<pre><code>fetch(window.Shopify.routes.root + 'cart/add.js', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    items: [{ id: 41234567890123, quantity: 1, <mark>selling_plan: 690123456</mark> }]
  })
});</code></pre>

<p>As the Cart series mentioned, the same variant on a different plan becomes a <em>separate line</em>. A one-time bag and a subscription bag of the same coffee sit side by side.</p>
<h2>Showing the plan on the line</h2>
<p class="file">snippets/cart-item.liquid</p>

<pre><code>{{ item.product.title }}
{%- if item.selling_plan_allocation -%}
  &lt;p class="cart-item__plan"&gt;{{ item.selling_plan_allocation.selling_plan.name }}&lt;/p&gt;
{%- endif -%}
{{ item.final_line_price | money }}</code></pre>

<p>The same information is in the cart JSON: each item from <code>/cart.js</code> has a <code>selling_plan_allocation</code> with the price fields and the <code>selling_plan</code> inside it. If you're refreshing the drawer with bundled sections, you don't need to read it in JavaScript at all.</p>
<h2>Changing the plan from the cart</h2>
<p>"Switch to subscription and save 10%" in the drawer is a strong upsell. It's a <code>change.js</code> call with three rules, all from Shopify's docs:</p>

<pre><code>fetch(window.Shopify.routes.root + 'cart/change.js', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    <mark>line: 2</mark>,                  // must use line, not id
    <mark>quantity: 1</mark>,              // always send it; it defaults to 1
    selling_plan: 690123456   // or null to switch back to one-time
  })
});</code></pre>

<ul>
<li>Changing the plan needs <code>line</code>, the 1-based position, not the key.</li>
<li>Always send <code>quantity</code>; leave it out and the line drops to 1.</li>
<li><code>null</code> or an empty string removes the plan.</li>
</ul>
<p>The line's key changes afterwards, and it may merge with another line. So re-render the whole drawer (Cart series, Part 6) rather than patching one line.</p>
<h2>Pre-orders and try before you buy: "pay today"</h2>
<p>For these plans, the shopper may pay nothing, or a deposit, at checkout. The allocation tells you how much:</p>

<pre><code>{%- assign allocation = item.selling_plan_allocation -%}
{%- if allocation.checkout_charge_amount != allocation.price -%}
  Pay today: {{ allocation.checkout_charge_amount | money }}
  · Later: {{ allocation.remaining_balance_charge_amount | money }}
{%- endif -%}</code></pre>

<p>Shopify's docs note that for subscriptions the checkout charge is always 100%, so this only shows for pre-orders and try before you buy.</p>
