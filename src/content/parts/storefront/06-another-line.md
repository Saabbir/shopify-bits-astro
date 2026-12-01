---
title: "Another line"
part: 6
eyebrow: "Part 6 of 8 · A line"
heading: "Another line"
lede: "cartLinesAdd uses the cart id you are already holding. The quantity on the page goes up, and the cart is the same cart."
description: "Add one more of the same variant with cartLinesAdd and the in-memory cart id."
---
<h2>Add to the cart you have</h2>
<p>Add the mutation next to <code>createCart</code>, and call it after the cart exists.</p>
<pre><code>const addLine = `mutation AddLine($cartId: ID!, $merchandiseId: ID!) {
  cartLinesAdd(cartId: $cartId, lines: [{ quantity: 1, merchandiseId: $merchandiseId }]) {
    cart { id totalQuantity checkoutUrl }
    userErrors { field message }
  }
}`;</code></pre>
<p>Inside the second <code>then</code>, after you have stored <code>cartId</code> and confirmed <code>userErrors</code> is empty, take the same <code>variantId</code> and send it:</p>
<pre><code>return storefront(addLine, { cartId, merchandiseId: variantId }).then((added) =&gt; {
  const payload = added.cartLinesAdd;
  document.querySelector("#out").textContent = JSON.stringify({
    totalQuantity: payload.cart &amp;&amp; payload.cart.totalQuantity,
    userErrors: payload.userErrors
  }, null, 2);
});</code></pre>
<p>You need <code>variantId</code> in that function. Declare it with <code>let variantId</code> beside <code>cartId</code>, and set it when you read the product, so both steps can see it. <code>totalQuantity</code> should be 2. An empty <code>userErrors</code> list means the add was accepted. A cart id without its <code>key</code> comes back as a cart that does not exist.</p>
<h2>Try it yourself</h2>
<ol class="steps">
<li>Reload. The quantity should be 2.</li>
<li>Reload again. A new cart starts at 1 and then becomes 2. The old cart is gone with the page.</li>
<li>Pass only the part of the id before <code>?key=</code>. <code>userErrors</code> should say the cart does not exist. Put the full id back.</li>
</ol>
