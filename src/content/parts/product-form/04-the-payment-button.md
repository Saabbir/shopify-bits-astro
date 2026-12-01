---
title: "The payment button"
part: 4
eyebrow: "Part 4 of 5 · Checkout"
heading: "The payment button"
lede: "Shop Pay, PayPal, and the other accelerated buttons are one filter inside the product form. A theme does not draw those buttons itself."
description: "form | payment_button renders the accelerated checkout buttons inside the product form. One per page. Leave it off a gift card that collects a recipient."
---
<h2>One filter, inside the form</h2>
<p>The filter renders the buttons the shop has enabled, styled by the checkout, and it only works inside <code>{% form 'product' %}</code>.</p>
<pre><code>{{ form | payment_button }}</code></pre>
<p>Put it after the add-to-cart button. The add button checks out through the cart. The payment button checks out this variant now. Both submit the same id and quantity. A second <code>payment_button</code> on the same page, in a quick view or a featured product, gives the shopper two sets of wallet buttons. The product template gets the one. Featured product and quick buy use the add button.</p>
<div class="note"><strong>Gift cards that ask for a recipient</strong>The Fulfillment series turns the payment button off when the form collects a recipient. Those buttons skip the recipient fields. A normal product keeps the filter.</div>
<p>Installments, when the shop offers them, are <code>{{ form | payment_terms }}</code>, also inside the form. The sentence is Shopify's. The theme does not rebuild the schedule.</p>
<h2>Try it yourself</h2>
<ol class="steps">
<li>On a product the shop can sell, confirm the wallet buttons render inside the form, after the add button.</li>
<li>Add a second product form with <code>payment_button</code> on the same page. Remove it from the second form. One set should remain.</li>
<li>On a gift card with the recipient fields, remove the payment button. Adding to cart should still work. The wallet buttons should be gone.</li>
</ol>
