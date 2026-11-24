---
title: "What a selling plan is"
part: 1
eyebrow: "Part 1 of 6 · The basics"
heading: "What a selling plan is"
lede: "\"Subscribe and save 10%\", \"Pre-order, pay later\", \"Try before you buy\": they look like three features. To a Shopify theme they're one thing, called a selling plan."
description: "\"Subscribe and save 10%\", \"Pre-order, pay later\", \"Try before you buy\": they look like three features. To a Shopify theme they're one thing, called a selling plan."
---
<h2>A different way to buy the same variant</h2>
<p>Normally a shopper pays now and gets the item once. A <strong>selling plan</strong> changes that deal: how often it's delivered, when it's paid for, and at what price. The variant is the same; the way of buying it differs.</p>
<div class="tablewrap"><table>
<tr><th>Kind</th><th>What changes</th><th>Example</th></tr>
<tr><td>Subscription</td><td>Repeated deliveries, often at a discount</td><td>Coffee every 2 weeks, 10% off</td></tr>
<tr><td>Pre-order</td><td>Pay some or all now, ship later</td><td>Pay a deposit, ship in March</td></tr>
<tr><td>Try before you buy</td><td>Pay later, after trying</td><td>£0 today, charged after 14 days</td></tr>
</table></div>
<h2>Apps create plans, the theme shows them</h2>
<div class="note"><strong>Two separate jobs, one more time</strong>Selling plans are created by apps, such as Shopify's own Subscriptions app. The app decides what plans exist, their prices and their billing. The theme's job is to <em>show</em> the plans on the product page, send the chosen plan's ID with add to cart, and show it in the cart. That's this whole series.</div>
<h2>The shape: just like products and variants</h2>
<p>Shopify's docs point out that selling plans are built the same way as products. If you know products and variants, you already know the shape:</p>
<div class="tablewrap"><table>
<tr><th>Products</th><th>Selling plans</th></tr>
<tr><td>A product</td><td>A <strong>selling plan group</strong>, like "Subscribe and save"</td></tr>
<tr><td>Its options, like Size</td><td>The group's options, like "Deliver every"</td></tr>
<tr><td>A variant, like "M"</td><td>A <strong>selling plan</strong>, like "Every 2 weeks"</td></tr>
</table></div>
<p>And one more piece ties a plan to a variant: a <strong>selling plan allocation</strong>. It says "this variant, on this plan, costs this much". Because a large bag and a small bag of coffee cost different amounts on the same plan, prices live on the allocation, not on the plan.</p>
<div class="flow">
<div class="step"><b>Product</b>Has <code>selling_plan_groups</code>.</div>
<div class="arrow">→</div>
<div class="step"><b>Group</b>"Subscribe and save". Has <code>selling_plans</code>.</div>
<div class="arrow">→</div>
<div class="step"><b>Plan</b>"Every 2 weeks, 10% off".</div>
<div class="arrow">→</div>
<div class="step"><b>Allocation</b>This variant on this plan: £13.50.</div>
</div>
<h2>Try it yourself</h2>
<ol class="steps">
<li>Find a store that sells subscriptions and open a product with a "subscribe" option.</li>
<li>Add <code>.js</code> to the product URL, like <code>/products/house-blend.js</code>.</li>
<li>Look for <code>selling_plan_groups</code> at the product level, and <code>selling_plan_allocations</code> inside each variant.</li>
<li>Compare the allocation prices with the variant <code>price</code>. That difference is the "save 10%".</li>
</ol>
