---
title: "A shipping threshold"
part: 3
eyebrow: "Part 3 of 4 · The bar"
heading: "A shipping threshold"
lede: "A free-shipping bar compares cart.total_price with a threshold stored in the smallest currency unit. Multiplying a major-unit setting by 100 is wrong for a currency that has no cents."
description: "Store the threshold in the smallest unit and compare it with cart.total_price."
---
<h2>The same unit as the cart</h2>
<pre><code>{%- assign threshold = section.settings.threshold -%}
{%- assign remaining = threshold | minus: cart.total_price -%}
{%- assign amount = remaining | money -%}
{%- if remaining &lt;= 0 -%}
  &lt;p&gt;{{ 'sections.shipping.unlocked' | t }}&lt;/p&gt;
{%- else -%}
  &lt;p&gt;{{ 'sections.shipping.remaining' | t: amount: amount }}&lt;/p&gt;
{%- endif -%}</code></pre>
<p>Set the range, or the number, in the smallest unit the shop's currency uses. For a currency with cents, 5000 is 50.00. For a currency with no minor unit, 5000 is 5000. <code>cart.total_price</code> is already in that unit. Compare them directly. A progress value is <code>cart.total_price | times: 100 | divided_by: threshold</code>, capped at 100, and only when the threshold is greater than zero.</p>
<p>Format the remaining amount before you pass it to <code>t</code>. The translation receives a string, which is what <code>money</code> returns.</p>
<h2>Try it yourself</h2>
<ol class="steps">
<li>Set the threshold and a cart below it. The message should show the gap, formatted as money.</li>
<li>Add enough to pass it. The unlocked message should replace the gap.</li>
<li>In a currency with no minor unit, the threshold should match the cart's unit. Do not multiply the setting by 100.</li>
</ol>

