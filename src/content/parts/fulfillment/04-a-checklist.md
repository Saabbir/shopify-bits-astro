---
title: "A fulfillment checklist"
part: 4
eyebrow: "Part 4 of 4 · Checklist"
heading: "A fulfillment checklist"
lede: "Pickup was already in the Stock series. This list is the rest: what you may claim on the product page, and the gift card fields Shopify will actually send."
description: "Pickup was already in the Stock series. This list is the rest: what you may claim on the product page, and the gift card fields Shopify will actually send."
---
<h2>Before you ship it</h2>
<ul>
<li><strong>Pickup comes from <code>store_availabilities</code></strong>, filtered with <code>pick_up_enabled</code>, for the selected variant only.</li>
<li><strong>Shipping rates, local delivery and duty wait for checkout.</strong> Merchant copy can mention local delivery. The inventory count cannot.</li>
<li><strong><code>cart.taxes_included</code></strong> is the only tax fact the cart page has.</li>
<li><strong><code>variant.requires_shipping</code> and <code>item.requires_shipping</code></strong> mark gift cards and downloads. <code>cart.requires_shipping</code> is true if any line needs an address.</li>
<li><strong>Don't ask for a shipping address in the theme.</strong></li>
<li><strong>Gift card recipient fields use Shopify's property names</strong>, inside the product form, with <code>__shopify_send_gift_card_to_recipient</code> only when the shopper opts in.</li>
<li><strong>Name ≤ 255, message ≤ 200, send-on ≤ 90 days.</strong> Set <code>__shopify_offset</code> from <code>getTimezoneOffset()</code>.</li>
<li><strong>No dynamic checkout button</strong> on a gift card that collects a recipient.</li>
<li><strong>Show <code>form.errors</code></strong> on the product page.</li>
</ul>
<p>That's the series. Next on the path: <a href="../../discounts/two-places-a-discount-shows/">Discounts and the shipping bar</a>.</p>
