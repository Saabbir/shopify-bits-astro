---
title: "A discount checklist"
part: 4
eyebrow: "Part 4 of 4 · Checklist"
heading: "A discount checklist"
lede: "Cart-level and line-level discounts are printed once, beside the row that owns them, and the shipping bar uses the cart's own unit."
description: "Two lists, no double count, a threshold in the smallest unit, a refreshed cart after add.js."
---
<h2>Before the bar ships</h2>
<ul>
<li><strong>Cart-level discounts come from <code>cart.cart_level_discount_applications</code>.</strong></li>
<li><strong>Line discounts come from <code>line.discount_allocations</code>.</strong> The line price you charge is <code>final_line_price</code>.</li>
<li><strong>Each amount is shown once</strong> and formatted with <code>money</code>.</li>
<li><strong>The threshold is in the smallest currency unit</strong>, compared with <code>cart.total_price</code>.</li>
<li><strong>After <code>add.js</code>, the cart section is rendered again</strong> so later lines show their new discounts.</li>
</ul>

<p>Next on the path: <a href="../../upsells/where-recommendations-come-from/">Upsells and recommendations</a>.</p>
