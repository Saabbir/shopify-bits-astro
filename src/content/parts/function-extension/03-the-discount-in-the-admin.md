---
title: "The discount in the admin"
part: 3
eyebrow: "Part 3 of 4 · Preview"
heading: "The discount in the admin"
lede: "shopify app dev registers the function on the development store. You create a discount that uses it, then look at a cart and compare it with what the function returns."
description: "Preview the generated discount function with shopify app dev and create the discount in the admin."
---
<h2>Create it, then compare</h2>
<p>Start <code>shopify app dev</code> from the app directory. The CLI prints how to preview the function. Follow that. In the admin, open <strong>Discounts</strong> and create a discount. The type this app added should be in the list. Choose it, save, and open a checkout or cart that contains a product the discount can apply to.</p>
<p>Compare what you see with the object the generated JavaScript returns. If that object applies no discount, the cart total stays the same, and that is the function working as generated. If it applies a sample amount, the cart should show that amount. Either result is the template. You are not changing the function in this series, and you are not running <code>shopify app deploy</code>.</p>
<h2>Try it yourself</h2>
<ol class="steps">
<li>Create the discount from the type this app added.</li>
<li>Open a cart. The total should match what the generated function returns.</li>
<li>Deactivate the discount when you are done looking, so the store is quiet for the next exercise.</li>
</ol>
