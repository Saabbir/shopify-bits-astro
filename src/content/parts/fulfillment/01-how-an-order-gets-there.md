---
title: "How an order gets there"
part: 1
eyebrow: "Part 1 of 4 · The choice"
heading: "Shipping, pickup, or local delivery"
lede: "Once someone buys, the order still has to reach them. The theme can prove one of those options. The other two are decided at checkout."
description: "Once someone buys, the order still has to reach them. The theme can prove one of those options. The other two are decided at checkout."
---
<h2>Three ways out of the store</h2>
<div class="tablewrap"><table>
<tr><th>Option</th><th>Who decides it's possible</th><th>What the theme can show</th></tr>
<tr><td>Shipping</td><td>Checkout, from the address and the shipping rates</td><td>That a shipping address will be needed, and that the price comes at checkout</td></tr>
<tr><td>Local pickup</td><td>Each location, plus stock at that location</td><td>A real "ready at King Street" line. The <a href="../../stock/in-store-pickup/">Stock series</a> draws it</td></tr>
<tr><td>Local delivery</td><td>Checkout, once the address falls inside a location's delivery zone</td><td>Only copy the merchant wrote. There is no Liquid object for the zone</td></tr>
</table></div>
<p>Pickup is the odd one out, in a useful way. <code>variant.store_availabilities</code> already knows which locations offer pickup and whether this variant is in stock there. Shipping rates and local-delivery zones are not on the product page. Inventing "delivery today" from the inventory count will be wrong for an address across the city.</p>
<h2>What checkout still owns</h2>
<ul>
<li><strong>The rate.</strong> Free shipping over a threshold is a discount or a shipping rate in the admin, not a number the theme should calculate.</li>
<li><strong>Tax and duty.</strong> <code>cart.taxes_included</code> tells you whether the prices on the page already contain tax for this shopper's country. The duty on a cross-border order is worked out from the shipping address.</li>
<li><strong>The shopper's choice</strong> among ship, pickup and local delivery, when more than one is actually available for their address.</li>
</ul>
<div class="note"><strong>Say what you can prove</strong>A product page can say "Pickup available at King Street" because the location data says so. "We deliver locally" belongs in merchant-written text, or it waits for checkout.</div>
<h2>Try it yourself</h2>
<ol class="steps">
<li>On a product with pickup enabled, confirm the Stock series' pickup line matches a location in the admin.</li>
<li>Turn pickup off for that location and reload. The line should disappear, not say "unavailable" for a location that doesn't offer it.</li>
<li>Add the product and open checkout. Shipping rates and local delivery, if the store has any, appear there and nowhere earlier.</li>
</ol>
<p>Part 2 is the other half: some lines never need an address at all.</p>
