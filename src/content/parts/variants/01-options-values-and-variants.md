---
title: "Options, values and variants"
part: 1
eyebrow: "Part 1 of 6 · The basics"
heading: "Options, values and variants"
lede: "Before building a picker, it helps to get the words straight. A product page's size and colour buttons are a small map of three Shopify ideas: options, option values and variants."
description: "Before building a picker, it helps to get the words straight. A product page's size and colour buttons are a small map of three Shopify ideas: options, option values and variants."
---
<div class="optdemo" aria-hidden="true">
<p class="lbl">Color: Navy</p>
<div class="pills"><span class="sw on" style="background:#2c3a55"></span><span class="sw" style="background:#c9b79c"></span><span class="sw" style="background:#f4f1ea"></span></div>
<p class="lbl">Size: M</p>
<div class="pills"><span class="pill">S</span><span class="pill on">M</span><span class="pill">L</span><span class="pill off">XL</span></div>
</div>
<h2>Three words</h2>
<div class="tablewrap"><table>
<tr><th>Word</th><th>Meaning</th><th>In the picture</th></tr>
<tr><td><strong>Option</strong></td><td>A way the product varies</td><td>Color, Size</td></tr>
<tr><td><strong>Option value</strong></td><td>One choice within an option</td><td>Navy, M</td></tr>
<tr><td><strong>Variant</strong></td><td>One combination of values, with its own price, stock, SKU and ID</td><td>Navy / M</td></tr>
</table></div>
<p>A product can have up to three options, and Shopify now allows up to 2,048 variants per product. Shopify's docs give the classic example: a t-shirt in S, M and L and in Black, White and Red, where S / Black is one variant.</p>
<h2>Not every combination exists</h2>
<p>Three colours times four sizes is twelve combinations, but the merchant may only make XL in Navy. The other combinations simply don't exist as variants. And some that do exist are sold out. A picker has to handle three states for every button:</p>
<ul>
<li><strong>Available</strong>: there's a variant, and it's in stock.</li>
<li><strong>Sold out</strong>: there's a variant, but it can't be bought right now.</li>
<li><strong>Doesn't exist</strong>: no variant has this combination at all.</li>
</ul>
<p>Getting those right, quickly, even with hundreds of variants, is what this series is about.</p>
<h2>The add-to-cart form only cares about one thing</h2>
<p>However fancy the picker is, the product form submits a single <strong>variant ID</strong> in its <code>id</code> field, as in the Cart series. The picker's whole job is to turn the shopper's choices into that one number, and to update the page to match.</p>
<div class="flow">
<div class="step"><b>Shopper picks</b>Navy, then M.</div>
<div class="arrow">→</div>
<div class="step"><b>Picker resolves</b>Navy / M is variant 41234567890123.</div>
<div class="arrow">→</div>
<div class="step"><b>Page updates</b>Price, image, stock, buy button, URL.</div>
<div class="arrow">→</div>
<div class="step"><b>Form submits</b><code>id=41234567890123</code></div>
</div>
<h2>Try it yourself</h2>
<ol class="steps">
<li>Open any product with sizes and add <code>.js</code> to the URL. Look at <code>options</code> and the <code>variants</code> list, and notice how each variant has <code>option1</code>, <code>option2</code>…</li>
<li>Copy one variant's <code>id</code> and open the product with <code>?variant=THAT_ID</code>. The page opens with that variant selected. That's a <strong>variant deep link</strong>.</li>
<li>Count the variants against the number of possible combinations. If it's lower, some combinations don't exist.</li>
</ol>
