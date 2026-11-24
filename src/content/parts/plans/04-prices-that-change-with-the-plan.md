---
title: "Prices that change with the plan"
part: 4
eyebrow: "Part 4 of 6 · Prices"
heading: "Prices that change with the plan"
lede: "Pick a plan and the price should change. Pick another size and both the price and the list of plans can change. Here's where each number comes from."
description: "Pick a plan and the price should change. Pick another size and both the price and the list of plans can change. Here's where each number comes from."
---
<h2>Three prices on every allocation</h2>
<div class="tablewrap"><table>
<tr><th>Property</th><th>Example</th><th>Show it as</th></tr>
<tr><td><code>allocation.price</code></td><td class="num">1350</td><td>The price: £13.50</td></tr>
<tr><td><code>allocation.compare_at_price</code></td><td class="num">1500</td><td>Struck through: <s>£15.00</s></td></tr>
<tr><td><code>allocation.per_delivery_price</code></td><td class="num">1350</td><td>Matters for prepaid plans (below)</td></tr>
</table></div>

<pre><code>{%- assign allocation = product.selected_or_first_available_selling_plan_allocation -%}
{%- if allocation and allocation.compare_at_price &gt; allocation.price -%}
  &lt;s&gt;{{ allocation.compare_at_price | money }}&lt;/s&gt;
{%- endif -%}
{{ allocation.price | money }}</code></pre>

<h2>"Save 10%": reading the adjustment</h2>
<p>The discount is described by the plan's <code>price_adjustments</code>. There can be up to two, so a plan can say "20% off the first order, then 10%".</p>
<div class="tablewrap"><table>
<tr><th><code>value_type</code></th><th><code>value</code> means</th><th>Label</th></tr>
<tr><td><code>percentage</code></td><td>The percent off</td><td>Save {{ value }}%</td></tr>
<tr><td><code>fixed_amount</code></td><td>The amount off, in the smallest unit</td><td>Save {{ value | money }}</td></tr>
<tr><td><code>price</code></td><td>The new price itself, in the smallest unit</td><td>Now {{ value | money }}</td></tr>
</table></div>
<p>Each adjustment also has an <code>order_count</code>: how many orders it applies to, before the next one takes over.</p>

<pre><code>{%- assign adjustment = allocation.selling_plan.price_adjustments.first -%}
{%- case adjustment.value_type -%}
  {%- when 'percentage' -%}  Save {{ adjustment.value }}%
  {%- when 'fixed_amount' -%} Save {{ adjustment.value | money }}
{%- endcase -%}</code></pre>

<p>Better still, work out the saving from the actual prices, <code>compare_at_price</code> minus <code>price</code>. That's always right for this variant, whatever rule produced it.</p>
<h2>Prepaid plans: one payment, several deliveries</h2>
<p>A "prepay for 3 months" plan charges once for several deliveries. Then <code>price</code> is the whole payment and <code>per_delivery_price</code> is that split across deliveries:</p>

<pre><code>{%- if allocation.per_delivery_price != allocation.price -%}
  {{ allocation.per_delivery_price | money }} per delivery
  · {{ allocation.price | money }} charged today
{%- endif -%}</code></pre>

<h2>When the variant changes</h2>
<p>Allocations belong to a variant, so changing size can change every price on the picker, and can remove plans that aren't offered for the new size. Rebuilding that in JavaScript is a lot of fiddly code.</p>
<p>The easier way is the one from the Section Rendering series: re-render the product section for the new variant, and include the chosen plan in the URL so it stays selected:</p>

<pre><code>/products/house-blend?variant=41234567890456&amp;<mark>selling_plan=690123456</mark>&amp;section_id=template--5678__main</code></pre>

<p>Shopify understands <code>selling_plan</code> in the URL, so the new HTML comes back with that plan checked (if the new variant has it), and the price block shows the right allocation. One request, every number correct.</p>
<div class="note"><strong>Currencies without cents</strong>Shopify's docs note that for currencies with no subunit, like yen, two zeros are still added: 1000 yen arrives as <code>100000</code>. Another reason to let <code>| money</code> format prices instead of dividing by 100 in JavaScript.</div>
