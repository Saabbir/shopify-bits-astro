---
title: "Show each discount once"
part: 2
eyebrow: "Part 2 of 4 · Once"
heading: "Show each discount once"
lede: "Adding the cart-level total on top of the line totals counts the same saving twice. Read the allocation that matches the row you are printing."
description: "Print cart-level discounts beside the total. Print line allocations beside the line. Do not add them together."
---
<h2>The row that owns the amount</h2>
<pre><code>{%- for discount in cart.cart_level_discount_applications -%}
  &lt;p&gt;{{ discount.title | escape }} &amp;minus;{{ discount.total_allocated_amount | money }}&lt;/p&gt;
{%- endfor -%}

{%- for line in cart.items -%}
  &lt;p&gt;{{ line.final_line_price | money }}&lt;/p&gt;
  {%- for discount in line.discount_allocations -%}
    &lt;p&gt;{{ discount.discount_application.title | escape }}&lt;/p&gt;
  {%- endfor -%}
{%- endfor -%}</code></pre>
<p>The cart total is <code>cart.total_price</code>. It already has the discounts applied. Showing the allocation explains the total. Adding the allocation to the total, or adding a line allocation on top of <code>final_line_price</code>, charges the explanation twice. The Cart series also notes that <code>/cart/add.js</code> does not return the other lines' new discounts. After a change, render the cart section again and read these objects from that HTML, or from <code>/cart.js</code>.</p>
<h2>Try it yourself</h2>
<ol class="steps">
<li>With both a line sale and an order code, each title should appear once.</li>
<li>The sum of the line final prices, minus the cart-level amounts, should match cart.total_price.</li>
<li>Add a product with the Ajax API, then refresh the cart section. The new allocations should be in the refreshed markup.</li>
</ol>

