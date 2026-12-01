---
title: "Two places a discount shows"
part: 1
eyebrow: "Part 1 of 4 · The cart"
heading: "Two places a discount shows"
lede: "A discount is either on the cart or on a line. The cart object lists both, and the line price the shopper sees already includes the line's own discount."
description: "cart.cart_level_discount_applications is the cart. line.discount_allocations is the line."
---
<h2>Cart level, and line level</h2>
<p>An order discount, and a discount that applies once to the whole cart, is <code>cart.cart_level_discount_applications</code>. Each entry has a <code>title</code> and a <code>total_allocated_amount</code>, in the smallest currency unit, so <code>money</code> formats it. A discount on one line is <code>line.discount_allocations</code> on that <code>line_item</code>. The line's <code>final_line_price</code> is what the shopper pays for the line. <code>original_line_price</code> is the price before the line's discounts.</p>
<h2>Try it yourself</h2>
<ol class="steps">
<li>Apply a code that takes an amount off the order. It should appear once, from the cart-level list.</li>
<li>Apply a sale that changes one product. That line should show its own allocation.</li>
<li>Format both amounts with money. Do not divide by 100 first.</li>
</ol>

