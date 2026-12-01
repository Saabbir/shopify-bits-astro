---
title: "What the theme is responsible for"
part: 1
eyebrow: "Part 1 of 7 · Responsibility"
heading: "The storefront is the part you can get wrong"
lede: "Checkout, the payment sheet and the customer-account pages are Shopify's. The header, the product form, the cart drawer, filters and dialogs are yours, and that's where keyboard and screen-reader bugs live."
description: "Checkout, the payment sheet and the customer-account pages are Shopify's. The header, the product form, the cart drawer, filters and dialogs are yours, and that's where keyboard and screen-reader bugs live."
---
<h2>A practical split</h2>
<div class="tablewrap"><table>
<tr><th>Shopify owns</th><th>The theme owns</th></tr>
<tr><td>Checkout, Shop Pay, the account sheet from the Accounts series</td><td>Everything rendered from your Liquid, including app blocks you placed</td></tr>
<tr><td>Focus inside those hosted pages</td><td>Focus when a drawer, a menu or a quick view opens and closes</td></tr>
<tr><td>The accessible name of their buttons</td><td>The accessible name of yours: add to cart, search, quantity, filters</td></tr>
</table></div>
<p>Several series already did a piece of this. Menus used disclosure instead of <code>role="menu"</code>. Quick view used <code>&lt;dialog&gt;</code>. Forms insisted on a real <code>&lt;label&gt;</code>. This series is the list you check when a new component doesn't have a series of its own yet.</p>
<h2>Four questions for any new component</h2>
<ol class="steps">
<li>Can someone reach it and leave it using only the keyboard?</li>
<li>Does every control have a name that still makes sense with the CSS turned off?</li>
<li>When it opens, does focus go inside, and when it closes, does focus go back?</li>
<li>If it moves, can someone stop it, or is it still?</li>
</ol>
<p>If the answer to any of them is no, it isn't finished, even when it looks right in the design. Part 2 is the page those questions are asked of: landmarks, the skip link, and the one <code>h1</code>. Part 3 is the naming question, which is the one themes get wrong most often.</p>
