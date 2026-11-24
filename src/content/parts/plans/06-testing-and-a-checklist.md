---
title: "Testing and a checklist"
part: 6
eyebrow: "Part 6 of 6 · Testing"
heading: "Testing selling plans, and a checklist"
lede: "Selling plans multiply the cases: plans or no plans, optional or required, one group or several, per variant. A small test matrix catches nearly every bug."
description: "Selling plans multiply the cases: plans or no plans, optional or required, one group or several, per variant. A small test matrix catches nearly every bug."
---
<h2>Preselect a plan from the URL</h2>
<p>The <code>selling_plan</code> URL parameter is your best test tool, and a useful marketing link:</p>

<pre><code>/products/house-blend?variant=41234567890123&amp;selling_plan=690123456</code></pre>

<p>That sets <code>selling_plan.selected</code>, <code>group.selling_plan_selected</code> and <code>product.selected_selling_plan</code>, so the picker from Part 3 opens with that plan chosen. If it doesn't, the picker is ignoring the selection.</p>
<h2>The test matrix</h2>
<div class="tablewrap"><table>
<tr><th>Product</th><th>Expect</th></tr>
<tr><td>No selling plans</td><td>No picker at all; normal price</td></tr>
<tr><td>Optional plans</td><td>"One-time purchase" first and selected</td></tr>
<tr><td>Requires a plan</td><td>No one-time option; first plan selected; hidden input filled on load</td></tr>
<tr><td>Two groups</td><td>Both group names, each with its own plans</td></tr>
<tr><td>A variant without plans</td><td>Picker disappears when that variant is chosen</td></tr>
<tr><td>Prepaid plan</td><td>Per-delivery price and the amount charged today</td></tr>
<tr><td>Pre-order with a deposit</td><td>"Pay today" and "Later" amounts in the cart</td></tr>
</table></div>
<h2>For each one, check the request</h2>
<ol class="steps">
<li>Choose a plan and add to cart with the Network tab open.</li>
<li>The <code>add.js</code> request body should include <code>selling_plan</code> with the right ID. If it's missing, the hidden input is outside the form.</li>
<li>Choose one-time and add again. The body should have an empty <code>selling_plan</code>, and the cart should now show two lines.</li>
<li>Open the cart page and the drawer: the plan name shows under the subscription line.</li>
<li>Go to checkout: the plan name shows next to the line there too.</li>
<li>Switch variants with a plan selected: prices update and the plan stays selected if the new variant offers it.</li>
</ol>
<h2>Your checklist for next time</h2>
<ul>
<li><strong>Apps create plans; the theme shows them.</strong> Prices and billing aren't the theme's to change.</li>
<li><strong>Groups are like products, plans like variants, allocations tie a plan to a variant with a price.</strong></li>
<li><strong>Build options from <code>variant.selling_plan_allocations</code></strong>, grouped by <code>selling_plan_group_id</code>.</li>
<li><strong>One hidden <code>selling_plan</code> input inside the product form.</strong> Empty means one-time.</li>
<li><strong>Hide one-time when <code>product.requires_selling_plan</code></strong> and preselect the first plan.</li>
<li><strong>Show <code>allocation.price</code>, strike <code>compare_at_price</code></strong>, and per-delivery for prepaid plans.</li>
<li><strong>On variant change, re-render with <code>?variant=…&amp;selling_plan=…</code>.</strong></li>
<li><strong>In the cart, show <code>item.selling_plan_allocation.selling_plan.name</code>.</strong> Change plans with <code>change.js</code>, <code>line</code> and <code>quantity</code>.</li>
</ul>
<p>That's the series. Next on the path: <a href="../../quantity/quantity-rules/">Quantity rules and volume pricing</a>.</p>
