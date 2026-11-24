---
title: "Properties, attributes and notes"
part: 4
eyebrow: "Part 4 of 6 · Extra data"
heading: "Properties, attributes and notes"
lede: "A cart carries more than products. An engraving, a gift message, \"please leave it with the neighbour\": each one has its own place, and picking the wrong one causes odd bugs."
description: "A cart carries more than products. An engraving, a gift message, \"please leave it with the neighbour\": each one has its own place, and picking the wrong one causes odd bugs."
---
<h2>Four places for extra data</h2>
<div class="tablewrap"><table>
<tr><th>What</th><th>Belongs to</th><th>Set with</th><th>Example</th></tr>
<tr><td>Line item properties</td><td>One line</td><td><code>add.js</code> or <code>change.js</code></td><td>Engraving: A.R.</td></tr>
<tr><td>Cart attributes</td><td>The whole cart</td><td><code>update.js</code></td><td>Gift wrap: Yes</td></tr>
<tr><td>Cart note</td><td>The whole cart</td><td><code>update.js</code></td><td>Please leave it with the neighbour</td></tr>
<tr><td>Discount codes</td><td>The whole cart</td><td><code>update.js</code></td><td>WELCOME10</td></tr>
</table></div>
<p>A quick test: if the data would make sense on a <em>packing slip next to one item</em>, it's a line property. If it's about the whole order, it's an attribute or the note.</p>
<h2>Line item properties</h2>
<p>In a product form, any input named <code>properties[Something]</code> becomes a property on the line:</p>
<p class="file">sections/main-product.liquid</p>

<pre><code>&lt;label for="engraving"&gt;Engraving&lt;/label&gt;
&lt;input id="engraving" name="<mark>properties[Engraving]</mark>" maxlength="12"&gt;</code></pre>

<p>With JSON, it's the <code>properties</code> object on each item, as you saw in Part 2. Properties show up in the cart, at checkout and on the order in the admin.</p>
<h3>Private properties start with <code>_</code></h3>
<p>Apps and themes often need to tag a line with data the shopper shouldn't see, like <code>_bundle_id</code>. A key that starts with an underscore is hidden at checkout but still visible on the order in the admin.</p>
<p>The catch: Shopify doesn't hide them on <em>your</em> storefront. The theme has to skip them when it prints properties:</p>
<p class="file">snippets/cart-item-properties.liquid</p>

<pre><code>{%- for property in item.properties -%}
  {%- assign first_char = property.first | slice: 0 -%}
  {%- if property.last != blank and first_char != '_' -%}
    &lt;p&gt;{{ property.first }}: {{ property.last }}&lt;/p&gt;
  {%- endif -%}
{%- endfor -%}</code></pre>

<p>Dawn uses the same check. If a client says "a strange code is showing under items in the cart", this loop is usually missing it.</p>
<h3><code>change.js</code> replaces the whole properties object</h3>
<div class="note"><strong>Watch out</strong>Sending <code>properties</code> to <code>change.js</code> <em>overwrites</em> every property on the line. Send <code>{ Engraving: 'B.T.' }</code> and the line's <code>_bundle_id</code> is gone. Always send the full object, merged with what's already there. Shopify's docs also note you can't change properties back to empty once they're set; you'd have to remove the line and add it again.</div>
<p>And remember Part 3: changing properties gives the line a new key.</p>
<h2>Cart attributes</h2>
<p>Attributes are key–value pairs on the cart itself. In a cart form, inputs named <code>attributes[Something]</code> set them. From JavaScript, use <code>update.js</code>:</p>

<pre><code>fetch(window.Shopify.routes.root + 'cart/update.js', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ attributes: { 'Gift wrap': 'Yes' } })
});</code></pre>

<p>Attributes appear on the order in the admin, so they're a common way to pass "how did you hear about us" or delivery preferences through to the merchant.</p>
<p>Attributes with a <strong>double</strong> underscore, like <code>__tracking_id</code>, go one step further: Shopify keeps them out of Liquid and the Ajax API entirely. They're meant for apps, and the theme doesn't have to do anything to hide them.</p>
<h2>The cart note</h2>
<p>One free-text field for the whole order. Set it with <code>update.js</code> and <code>{ note: 'Please leave it with the neighbour' }</code>, or a <code>&lt;textarea name="note"&gt;</code> in the cart form.</p>
<h2>Discount codes</h2>
<p><code>update.js</code> also takes a <code>discount</code> field. Send one code, several separated by commas, or an empty string to remove them all:</p>

<pre><code>body: JSON.stringify({ discount: 'WELCOME10' })</code></pre>

<p>After applying a code, read the discount fields from the response (such as <code>total_discount</code> and <code>cart_level_discount_applications</code>) rather than working out the savings yourself.</p>
