---
title: "The button on the card"
part: 1
eyebrow: "Part 1 of 5 · The card"
heading: "The button on the card"
lede: "Quick buy starts as a button on the product card, beside the link, never inside it. A single-variant product can add from that button. A product with options opens the dialog."
description: "The card grows a type=button sibling of the product link. The Quick buy series is the behavior this section assembles."
---
<h2>The files the behavior needs</h2>
<p>The <a href="../../quickbuy/three-levels-of-quick/">Quick buy</a> series is the behavior: a card button, a dialog, a form inside it, and a sticky bar. This series is the section that puts those files together so a featured collection can use them. The button stays a sibling of the link, because a button inside a link is invalid HTML.</p>
<pre><code>&lt;a href="{{ product.url }}"&gt;...image and title...&lt;/a&gt;
&lt;button type="button" data-quick-buy="{{ product.handle }}"&gt;
  {{ 'products.quick_buy' | t }}
&lt;/button&gt;</code></pre>
<p>A product with one variant can post that variant from the button. A product with options must not guess. It opens the dialog and loads the form.</p>
<h2>Try it yourself</h2>
<ol class="steps">
<li>Inspect the card. The product link and the button should be siblings.</li>
<li>On a one-variant product, the button should add that variant.</li>
<li>On a product with options, the button should open the dialog and add nothing yet.</li>
</ol>

