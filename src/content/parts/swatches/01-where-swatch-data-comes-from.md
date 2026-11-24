---
title: "Where swatch data comes from"
part: 1
eyebrow: "Part 1 of 5 · The basics"
heading: "Where swatch data comes from"
lede: "For years, colour swatches were a theme trick: guess a colour from the option's name. Shopify now stores real swatch data on option values, and the theme just reads it."
description: "For years, colour swatches were a theme trick: guess a colour from the option's name. Shopify now stores real swatch data on option values, and the theme just reads it."
---
<div class="optdemo" aria-hidden="true">
<p class="lbl">Color: Sand</p>
<div class="pills"><span class="sw" style="background:#2c3a55"></span><span class="sw on" style="background:#c9b79c"></span><span class="sw" style="background:#f4f1ea"></span><span class="sw" style="background:linear-gradient(135deg,#7a5a3a 0 50%,#c9b79c 50%)"></span></div>
</div>
<h2>The old ways</h2>
<div class="tablewrap"><table>
<tr><th>Approach</th><th>How it worked</th><th>The problem</th></tr>
<tr><td>Name as CSS colour</td><td><code>background: {{ value | handle }}</code></td><td>"Navy" works; "Sand" and "Heather Grey" don't</td></tr>
<tr><td>Image files by name</td><td>Upload <code>sand.png</code>, build the file URL from the value</td><td>Breaks silently on a typo or a renamed value</td></tr>
<tr><td>"Color" option name only</td><td>Show swatches only if the option is called Color or Colour</td><td>Fails in other languages and for options like Finish</td></tr>
</table></div>
<h2>The native way: option values linked to metafields</h2>
<p>Shopify's Standard Product Taxonomy gives each product category a set of <strong>category metafields</strong>, like Color for shirts. A merchant can connect a product's Color option to that metafield, and each option value to an entry that holds a real colour code or a swatch image.</p>
<ol class="steps">
<li>The merchant sets the product's category, for example Apparel &amp; Accessories › Clothing › Clothing Tops › Shirts.</li>
<li>They connect the product's Color option to the Color category metafield.</li>
<li>They edit the entries, giving each a hex colour or an image (for patterns like plaid).</li>
<li>The theme reads it as <code>option_value.swatch</code>.</li>
</ol>
<p>Shopify's help docs note this needs a theme that supports swatches, such as the latest Dawn. That's what this series builds.</p>
<h2>The <code>swatch</code> object</h2>
<div class="tablewrap"><table>
<tr><th>Property</th><th>What it holds</th></tr>
<tr><td><code>swatch.color</code></td><td>A colour object. Printed directly, it gives a hex code.</td></tr>
<tr><td><code>swatch.image</code></td><td>An image object, for patterns and textures</td></tr>
</table></div>
<p>It's available on product option values and on filter values (for swatch filters, Part 5). If a value has no saved colour or image, <code>option_value.swatch</code> is <code>nil</code>, so always have a fallback.</p>
<h2>Try it yourself</h2>
<ol class="steps">
<li>On a dev store, give a product a category with a Color attribute and connect its Color option.</li>
<li>Add this temporarily to the product template:</li>
</ol>

<pre><code>{%- for option in product.options_with_values -%}
  {%- for value in option.values -%}
    {{ value.name }}: {{ value.swatch.color | default: 'no colour' }} / {{ value.swatch.image | default: 'no image' }}&lt;br&gt;
  {%- endfor -%}
{%- endfor -%}</code></pre>

<p>Values with swatch data print a hex code or an image path. The rest print the fallbacks.</p>
