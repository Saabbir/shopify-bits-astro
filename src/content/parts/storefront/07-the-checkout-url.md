---
title: "The checkout URL"
part: 7
eyebrow: "Part 7 of 8 · Checkout"
heading: "The checkout URL"
lede: "checkoutUrl is already on the cart you created. The page turns it into a link. You open it, check the variant, and leave without paying."
description: "Show cart.checkoutUrl as a link and stop on the checkout page before payment."
---
<h2>A link, not a copy of the cart id</h2>
<p><code>cartCreate</code> already asked for <code>checkoutUrl</code>. After the line has been added, print that URL as a link. The checkout URL is the shopper's door. It is not the cart id, and it does not include the <code>key</code>.</p>
<pre><code>const link = document.createElement("a");
link.href = payload.cart.checkoutUrl;
link.textContent = "Checkout";
document.body.append(link);</code></pre>
<p>Put that where you already have <code>payload.cart</code> from <code>cartLinesAdd</code>, and only when <code>userErrors</code> is empty. Click the link. Shopify's checkout should list the variant with quantity 2. Stop there. Do not enter payment. On a development store the Bogus Gateway can complete an order, and this series does not need an order.</p>
<p>Ask for <code>checkoutUrl</code> when the shopper is ready to leave, which on this page is the moment the link is drawn. A URL you saved yesterday can go stale.</p>
<h2>Try it yourself</h2>
<ol class="steps">
<li>Reload and click Checkout. The checkout should show two of the variant.</li>
<li>Confirm the address bar is a checkout URL, not a <code>gid://shopify/Cart/…?key=</code> string.</li>
<li>Close the tab without paying. The HTML file still has no private token and no cart key written into it.</li>
</ol>
