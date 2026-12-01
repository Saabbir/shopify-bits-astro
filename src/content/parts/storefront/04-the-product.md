---
title: "The product"
part: 4
eyebrow: "Part 4 of 8 · The product"
heading: "The product"
lede: "The page asks for one product by handle and prints a variant id. That id is what the cart will need."
description: "Query product(handle:) and copy a ProductVariant id from the response."
---
<h2>Ask by handle</h2>
<p>Replace the shop-name query at the bottom of <code>storefront.html</code> with this. Keep <code>storefront()</code> as it is.</p>
<pre><code>const handle = "your-product-handle";
const query = `query ProductByHandle($handle: String!) {
  product(handle: $handle) {
    title
    handle
    variants(first: 5) {
      nodes {
        id
        title
        availableForSale
      }
    }
  }
}`;
storefront(query, { handle }).then((data) =&gt; {
  document.querySelector("#out").textContent = JSON.stringify(data.product, null, 2);
});</code></pre>
<p>Use the handle you copied in part 1. The variant <code>id</code> looks like <code>gid://shopify/ProductVariant/…</code>. Copy one whose <code>availableForSale</code> is true. The cart calls that id <code>merchandiseId</code>. An Admin API product id will not do. The cart wants the variant.</p>
<h2>Try it yourself</h2>
<ol class="steps">
<li>Reload the page. The title should be the product you chose, and at least one variant should be listed.</li>
<li>Change the handle to <code>not-a-real-product</code> and reload. <code>product</code> should be null, and the page should not throw.</li>
<li>Put the real handle back, and copy one available variant id. The next part creates a cart with it.</li>
</ol>
