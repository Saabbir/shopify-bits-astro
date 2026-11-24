---
title: "What a theme knows about stock"
part: 1
eyebrow: "Part 1 of 4 · The basics"
heading: "What a theme knows about stock"
lede: "\"Only 3 left\", \"Back in March\", \"Pick up today at King Street\". Each needs a different piece of inventory data, and each piece has a catch."
description: "\"Only 3 left\", \"Back in March\", \"Pick up today at King Street\". Each needs a different piece of inventory data, and each piece has a catch."
---
<h2>The variant's stock properties</h2>
<div class="tablewrap"><table>
<tr><th>Property</th><th>What it holds</th></tr>
<tr><td><code>variant.available</code></td><td>Can it be bought right now? The one to use for buttons.</td></tr>
<tr><td><code>variant.inventory_management</code></td><td>Who tracks stock: <code>shopify</code>, an app, or <code>nil</code> if nobody does</td></tr>
<tr><td><code>variant.inventory_policy</code></td><td><code>deny</code> (stop selling at zero) or <code>continue</code> (keep selling)</td></tr>
<tr><td><code>variant.inventory_quantity</code></td><td>The count in stock</td></tr>
<tr><td><code>variant.incoming</code>, <code>variant.next_incoming_date</code></td><td>Whether more stock is on its way, and when</td></tr>
<tr><td><code>variant.store_availabilities</code></td><td>Stock at each location (Part 3)</td></tr>
</table></div>
<h2>How they fit together</h2>
<div class="tablewrap"><table>
<tr><th>Tracked?</th><th>Policy</th><th>Quantity</th><th><code>available</code></th><th>Means</th></tr>
<tr><td>No</td><td>–</td><td>–</td><td class="good">true</td><td>Always for sale; the count means nothing</td></tr>
<tr><td>Yes</td><td><code>deny</code></td><td class="num">5</td><td class="good">true</td><td>In stock</td></tr>
<tr><td>Yes</td><td><code>deny</code></td><td class="num">0</td><td class="bad">false</td><td>Sold out</td></tr>
<tr><td>Yes</td><td><code>continue</code></td><td class="num">0 or less</td><td class="good">true</td><td>On backorder: sells now, ships later</td></tr>
</table></div>
<p>Two rules fall out of that table:</p>
<ul>
<li><strong>Only trust <code>inventory_quantity</code> when <code>inventory_management</code> is set.</strong> Shopify's docs warn that when stock isn't tracked, the number isn't a stock count at all.</li>
<li><strong>Use <code>available</code> for buy buttons</strong>, never your own maths on the quantity. It already accounts for the policy.</li>
</ul>
<h2>It's per variant, and per page load</h2>
<p>Stock belongs to variants, so every message on this page must update when the shopper changes size. If your stock message is inside the section the variant picker re-renders (Variant switcher series), that happens for free.</p>
<p>And it's a snapshot. The page was rendered a minute ago; the last one may have sold since. The cart is the final word, which is why the Cart series handled "sold out" errors on add.</p>
