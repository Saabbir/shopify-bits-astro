---
title: "Line item properties"
part: 3
eyebrow: "Part 3 of 5 · Properties"
heading: "Line item properties"
lede: "Engraving, a gift note, and a delivery date ride on the line as properties. The name is properties[Label]. A leading underscore hides the property from the shopper."
description: "Line item properties use properties[Label]. They are cart line data, not variant options. A name starting with an underscore stays off the pack slip the shopper sees."
---
<h2>A field on this line only</h2>
<p>A property is not an option. Options choose the variant. Properties are extra text on that one line. The Cart API series reads them back as <code>line.properties</code>. The form only has to send them.</p>
<pre><code>&lt;label for="Engraving-{{ section.id }}"&gt;{{ 'products.product.engraving' | t }}&lt;/label&gt;
&lt;input id="Engraving-{{ section.id }}" type="text" name="properties[Engraving]" maxlength="20"&gt;</code></pre>
<p>The label in the brackets is what the cart and the order show. Two lines of the same variant with different engraving are different lines. An empty property is still sent. Leave the input out when the merchant turned the field off, so the line stays clean.</p>
<div class="note"><strong>An underscore hides it</strong><code>properties[_Gift wrap]</code> is stored and can be read in Liquid, and it is omitted from the shopper-facing cart and from the packing slip. Use that for a flag the theme needs and the shopper should not edit. The gift-card recipient fields in the Fulfillment series are a fixed set of these names. Copy those names. Do not invent a second set.</div>
<h2>Try it yourself</h2>
<ol class="steps">
<li>Submit with an engraving. The cart line should show the label and the text.</li>
<li>Add the same variant again with a different engraving. The cart should show two lines.</li>
<li>Rename the field to <code>properties[_Engraving]</code> and submit. The value should be absent from the cart page the shopper sees, and present on <code>line.properties</code> in the theme.</li>
</ol>
