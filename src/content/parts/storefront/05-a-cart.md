---
title: "A cart"
part: 5
eyebrow: "Part 5 of 8 · The cart"
heading: "A cart"
lede: "cartCreate starts a cart with one variant. The id that comes back includes a key. Keep that whole id in a variable. Do not put it in the address bar or in the HTML."
description: "Create a cart with one line and keep the full cart id, including its key, in memory."
---
<h2>Create it, then hold the id</h2>
<p>Add this under the product query. The product query still runs first, and the variant id it found is what the cart receives.</p>
<pre><code>let cartId = "";
const createCart = `mutation CreateCart($merchandiseId: ID!) {
  cartCreate(input: { lines: [{ quantity: 1, merchandiseId: $merchandiseId }] }) {
    cart {
      id
      checkoutUrl
      totalQuantity
      cost { totalAmount { amount currencyCode } }
    }
    userErrors { field message }
  }
}`;
storefront(query, { handle }).then((data) =&gt; {
  const variantId = data.product.variants.nodes.find((node) =&gt; node.availableForSale).id;
  return storefront(createCart, { merchandiseId: variantId });
}).then((data) =&gt; {
  const payload = data.cartCreate;
  if (payload.userErrors.length) {
    document.querySelector("#out").textContent = JSON.stringify(payload.userErrors, null, 2);
    return;
  }
  cartId = payload.cart.id;
  document.querySelector("#out").textContent = JSON.stringify({
    totalQuantity: payload.cart.totalQuantity,
    cost: payload.cart.cost
  }, null, 2);
});</code></pre>
<p>The cart id looks like <code>gid://shopify/Cart/…?key=…</code>. The <code>key</code> is a secret. A later mutation fails without it, and a response that includes the buyer's email drops that email if the key is missing. The page keeps the whole id in <code>cartId</code>. It does not write the id into the document, a link, or the address bar. Reload throws that id away, which is what you want for this exercise. A published page would keep the private token off the client entirely and create the cart on a server.</p>
<h2>Try it yourself</h2>
<ol class="steps">
<li>Reload. <code>totalQuantity</code> should be 1, and the cost should be that variant's price.</li>
<li>In the console, look at <code>cartId</code> only long enough to see that it contains <code>?key=</code>. Do not copy it into the lesson file.</li>
<li>If <code>userErrors</code> is not empty, read the message before you change the query. A missing <code>unauthenticated_write_checkouts</code> permission is the usual cause.</li>
</ol>
