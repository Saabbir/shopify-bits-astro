---
title: "Adding without a reload"
part: 2
eyebrow: "Part 2 of 6 · Add to cart"
heading: "Adding to the cart without a page reload"
lede: "The classic product form works with no JavaScript at all. Ajax add-to-cart is the same request, sent quietly so the page stays where it is."
description: "The classic product form works with no JavaScript at all. Ajax add-to-cart is the same request, sent quietly so the page stays where it is."
---
<h2>Start with the plain form</h2>
<p>Every product page has a form like this one. Even in the most JavaScript-heavy theme, it's still there underneath:</p>
<p class="file">sections/main-product.liquid (trimmed)</p>

<pre><code>{%- form 'product', product -%}
  &lt;input type="hidden" name="<mark>id</mark>"
         value="{{ product.selected_or_first_available_variant.id }}"&gt;
  &lt;input type="number" name="<mark>quantity</mark>" value="1" min="1"&gt;
  &lt;button type="submit" name="add"&gt;Add to cart&lt;/button&gt;
{%- endform -%}</code></pre>

<p><code>{% form 'product' %}</code> draws a <code>&lt;form&gt;</code> that posts to <code>/cart/add</code>. Submit it and Shopify adds the item, then sends the browser to the cart page. Two fields do the work:</p>
<ul>
<li><code>id</code> is the <strong>variant</strong> ID: one size and colour of the product.</li>
<li><code>quantity</code> is how many to add. Leave it out and Shopify adds one.</li>
</ul>
<div class="note"><strong>Variant, not product</strong>The most common add-to-cart bug is sending <code>product.id</code>. The cart holds variants, never products. A product ID in <code>id</code> fails with "Cannot find variant".</div>
<h2>The same request, with <code>fetch</code></h2>
<div class="flow">
<div class="step"><b>1. Click</b>The shopper presses Add to cart.</div>
<div class="arrow">→</div>
<div class="step"><b>2. Stop the page</b><code>preventDefault()</code> cancels the normal submit.</div>
<div class="arrow">→</div>
<div class="step"><b>3. Post</b>JavaScript sends the form to <code>/cart/add.js</code>.</div>
<div class="arrow">→</div>
<div class="step"><b>4. Shopify adds</b>The cart on the server changes.</div>
<div class="arrow">→</div>
<div class="step"><b>5. Update the page</b>Open the drawer, bump the count.</div>
</div>
<p class="file">assets/product-form.js (simplified)</p>

<pre><code>form.addEventListener('submit', async (event) =&gt; {
  event.preventDefault();

  const response = await fetch(window.Shopify.routes.root + 'cart/add<mark>.js</mark>', {
    method: 'POST',
    body: new FormData(form)
  });
  const data = await response.json();
  console.log(data);
});</code></pre>

<p>Notice the only real change from the plain form: the URL ends in <code>.js</code>, so Shopify answers with JSON instead of redirecting. <code>new FormData(form)</code> reads every named input in the form, so if the form also has line properties or a selling plan picker, those come along for free.</p>
<p>And if JavaScript fails to load, the form still works the old way. That's a nice safety net to keep.</p>
<h3>Sending JSON instead</h3>
<p>When there's no form to read from (a "quick add" button, an upsell), send JSON. The body takes an <code>items</code> array, so you can add several variants in one request:</p>

<pre><code>fetch(window.Shopify.routes.root + 'cart/add.js', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    items: [
      { id: 41234567890123, quantity: 1 },
      { id: 41234567890456, quantity: 1, properties: { 'Gift note': 'Happy birthday' } }
    ]
  })
});</code></pre>

<p>Adding several items at once is how "add both to cart" bundles and upsells work. Older themes had to queue one request per item; you don't any more.</p>
<h2>What comes back</h2>
<p>This surprises almost everyone the first time: <code>add.js</code> returns <strong>only the lines you just added</strong>, not the whole cart.</p>

<pre><code>{
  "items": [
    { "id": 41234567890123, "key": "41234567890123:9f3c1a…", "quantity": <mark>3</mark>, … }
  ]
}</code></pre>

<ul>
<li><strong>The quantity is the line's new total.</strong> If the shopper already had 2 and you added 1, you get back 3.</li>
<li><strong>There's no <code>total_price</code> or <code>item_count</code>.</strong> To show the new subtotal you need a second request to <code>/cart.js</code>, or the trick in Part 6.</li>
</ul>
<h3>Same variant, separate lines</h3>
<p>Add the same variant twice with different properties (say, two different engravings) or different selling plans, and Shopify keeps them as <em>two</em> lines. That's useful, and it's exactly why the variant ID alone can't tell you which line to change. Part 3 sorts that out.</p>
<div class="note"><strong>Recap</strong>Ajax add-to-cart is the normal product form sent to <code>/cart/add.js</code>. Send FormData from the form, or JSON with an <code>items</code> array. The response holds only the added lines, with their new quantities.</div>
