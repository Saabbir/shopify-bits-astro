---
title: "The Liquid objects"
part: 2
eyebrow: "Part 2 of 6 · The objects"
heading: "The Liquid objects, one by one"
lede: "There are four objects and a handful of product properties. Here's each one, what it holds, and which ones you'll actually use."
description: "There are four objects and a handful of product properties. Here's each one, what it holds, and which ones you'll actually use."
---
<h2>On the product</h2>
<div class="tablewrap"><table>
<tr><th>Property</th><th>What it holds</th></tr>
<tr><td><code>product.selling_plan_groups</code></td><td>Every group available for this product's variants</td></tr>
<tr><td><code>product.requires_selling_plan</code></td><td><code>true</code> if every variant needs a plan, so there's no one-time purchase</td></tr>
<tr><td><code>product.selected_selling_plan</code></td><td>The plan chosen through the <code>selling_plan</code> URL parameter, if any</td></tr>
<tr><td><code>product.selected_or_first_available_selling_plan_allocation</code></td><td>The selected allocation, or the first one on the first available variant. <code>nil</code> if the product has no plans.</td></tr>
</table></div>
<h2>The group: <code>selling_plan_group</code></h2>
<div class="tablewrap"><table>
<tr><th>Property</th><th>What it holds</th></tr>
<tr><td><code>name</code></td><td>The group's name, like "Subscribe and save"</td></tr>
<tr><td><code>id</code></td><td>Its ID, used to match allocations to groups</td></tr>
<tr><td><code>options</code></td><td>Its options, like "Deliver every"</td></tr>
<tr><td><code>selling_plans</code></td><td>The plans in the group</td></tr>
<tr><td><code>selling_plan_selected</code></td><td><code>true</code> if the selected plan (from the URL) is in this group</td></tr>
<tr><td><code>app_id</code></td><td>An optional tag the app can set, handy for finding one app's groups</td></tr>
</table></div>
<h2>The plan: <code>selling_plan</code></h2>
<div class="tablewrap"><table>
<tr><th>Property</th><th>What it holds</th></tr>
<tr><td><code>id</code></td><td>The ID you send with add to cart</td></tr>
<tr><td><code>name</code></td><td>Like "Delivered every 2 weeks". Shown at checkout next to the line.</td></tr>
<tr><td><code>description</code></td><td>Longer text from the app; may be empty</td></tr>
<tr><td><code>price_adjustments</code></td><td>Up to two rules, like "10% off" (Part 4)</td></tr>
<tr><td><code>recurring_deliveries</code></td><td><code>true</code> if the plan delivers more than once</td></tr>
<tr><td><code>selected</code></td><td><code>true</code> if chosen through the <code>selling_plan</code> URL parameter</td></tr>
<tr><td><code>checkout_charge</code></td><td>How much is charged at checkout, for pre-orders and try before you buy (Part 5)</td></tr>
</table></div>
<h2>The allocation: <code>selling_plan_allocation</code></h2>
<p>Reached through <code>variant.selling_plan_allocations</code> on the product page, and <code>item.selling_plan_allocation</code> on a cart line.</p>
<div class="tablewrap"><table>
<tr><th>Property</th><th>What it holds</th></tr>
<tr><td><code>price</code></td><td>This variant's price on this plan</td></tr>
<tr><td><code>compare_at_price</code></td><td>The price without the plan</td></tr>
<tr><td><code>per_delivery_price</code></td><td>For multi-delivery plans: the price divided by the number of deliveries</td></tr>
<tr><td><code>selling_plan</code></td><td>The plan itself</td></tr>
<tr><td><code>selling_plan_group_id</code></td><td>Which group it belongs to</td></tr>
<tr><td><code>checkout_charge_amount</code></td><td>What's paid at checkout</td></tr>
<tr><td><code>remaining_balance_charge_amount</code></td><td>What's still owed after checkout</td></tr>
</table></div>
<p>All the money values are whole numbers in the currency's smallest unit, as everywhere else in Shopify. Format them with <code>| money</code>.</p>
<h2>A debugging snippet worth keeping</h2>
<p>Drop this on a product template while you work, then remove it:</p>

<pre><code>{%- for group in product.selling_plan_groups -%}
  &lt;p&gt;&lt;strong&gt;{{ group.name }}&lt;/strong&gt; ({{ group.id }})&lt;/p&gt;
  {%- for plan in group.selling_plans -%}
    &lt;p&gt;— {{ plan.name }} · plan {{ plan.id }} · {{ plan.price_adjustments.size }} adjustment(s)&lt;/p&gt;
  {%- endfor -%}
{%- endfor -%}

{%- for allocation in product.selected_or_first_available_variant.selling_plan_allocations -%}
  &lt;p&gt;{{ allocation.selling_plan.name }}: {{ allocation.price | money }} (was {{ allocation.compare_at_price | money }})&lt;/p&gt;
{%- endfor -%}</code></pre>
