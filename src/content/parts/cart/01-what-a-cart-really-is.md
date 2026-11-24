---
title: "What a cart really is"
part: 1
eyebrow: "Part 1 of 6 · The basics"
heading: "What a Shopify cart really is"
lede: "Before we add anything with JavaScript, let's find out where the cart actually lives. It isn't in the browser."
description: "Before we add anything with JavaScript, let's find out where the cart actually lives. It isn't in the browser."
---
<h2>The cart lives on Shopify's servers</h2>
<p>When a shopper adds something, Shopify stores the cart on its own servers. The browser only keeps a cookie called <code>cart</code>, holding a token that says which cart belongs to this shopper. Every page load and every request sends that cookie along, so Shopify knows which cart to read or change.</p>
<p>That one fact explains a lot. Open the store in a private window and the cart is empty, because there's no cookie. Clear cookies and the cart "disappears", even though Shopify never deleted it.</p>
<div class="note"><strong>One cart, many views</strong>The <code>/cart</code> page, the cart drawer and the little count bubble in the header are all just <em>views</em> of the same cart on Shopify's servers. When two of them disagree, one of them is showing old data. Most cart bugs come down to that.</div>
<h2>Three ways to look at the same cart</h2>
<div class="tablewrap"><table>
<tr><th>Where</th><th>What you get</th><th>Used for</th></tr>
<tr><td>The Liquid <code>cart</code> object</td><td>Available on every page, filled in when the page is rendered</td><td>The cart page, the drawer's first paint, the count bubble</td></tr>
<tr><td>The <code>/cart</code> page</td><td>A full HTML page</td><td>Shoppers, and browsers without JavaScript</td></tr>
<tr><td><code>/cart.js</code></td><td>The cart as JSON</td><td>JavaScript that needs to read the cart</td></tr>
</table></div>
<h2>The <code>.js</code> URLs: the Ajax API</h2>
<p>Every Shopify store has a small set of URLs ending in <code>.js</code> that read or change the cart and answer in JSON. Shopify calls the whole family the <strong>Ajax API</strong>, and the cart part of it the <strong>Cart API</strong>. That's what this series is about.</p>
<div class="tablewrap"><table>
<tr><th>URL</th><th>Method</th><th>Job</th></tr>
<tr><td><code>/cart.js</code></td><td class="num">GET</td><td>Read the whole cart</td></tr>
<tr><td><code>/cart/add.js</code></td><td class="num">POST</td><td>Add one or more variants (Part 2)</td></tr>
<tr><td><code>/cart/change.js</code></td><td class="num">POST</td><td>Change or remove one line (Part 3)</td></tr>
<tr><td><code>/cart/update.js</code></td><td class="num">POST</td><td>Change many lines, plus the note, attributes and discount codes (Parts 3 and 4)</td></tr>
<tr><td><code>/cart/clear.js</code></td><td class="num">POST</td><td>Remove every line (Part 3)</td></tr>
</table></div>
<p>The rest of the Ajax API (products, recommendations, predictive search) gets <a href="../../ajax/the-ajax-api-family/">its own series</a> later.</p>
<h2>Reading the cart</h2>
<p>Here's the smallest useful cart request. Open the console on any Shopify store and paste it in:</p>

<pre><code>fetch(window.Shopify.routes.root + 'cart.js')
  .then((response) =&gt; response.json())
  .then((cart) =&gt; console.log(cart));</code></pre>

<p><code>window.Shopify.routes.root</code> is <code>/</code> on the store's main language and something like <code>/fr/</code> on a French version of the store. Shopify's docs ask for these <strong>locale-aware URLs</strong> on every Ajax request, so the shopper keeps seeing their own language. Get into the habit now; it saves a confusing bug on multi-language stores.</p>
<p>What comes back looks like this (trimmed, with sample values):</p>

<pre><code>{
  "token": "Z2NwLWV1cm9wZS13ZXN0…",
  "note": "",
  "attributes": {},
  "item_count": 3,
  "total_price": 7500,
  "currency": "GBP",
  "items": [
    {
      "key": "41234567890123:9f3c1a…",
      "id": 41234567890123,
      "quantity": 2,
      "title": "Linen Overshirt - M",
      "final_line_price": 5000,
      "properties": {}
    }
  ]
}</code></pre>

<h3>The three things worth remembering</h3>
<div class="tablewrap"><table>
<tr><th>Field</th><th>What it holds</th></tr>
<tr><td><code>items[].key</code></td><td>A unique ID for one <em>line</em> in the cart. This is how you point at a line in Part 3.</td></tr>
<tr><td><code>items[].id</code></td><td>The <em>variant</em> ID. Not unique per line: the same variant can sit in two lines.</td></tr>
<tr><td><code>total_price</code></td><td>A whole number in the currency's smallest unit. <code>7500</code> in GBP means £75.00.</td></tr>
</table></div>
<p>Hold on to that last row. The Ajax API never sends formatted prices, only numbers. In Part 6 we'll let Liquid do the formatting instead of JavaScript.</p>
<h2>Try it yourself</h2>
<ol class="steps">
<li>Open any Shopify store and add something to the cart.</li>
<li>In the same tab, go to <code>/cart.js</code>. You'll see the cart as raw JSON.</li>
<li>Open a private window and go to <code>/cart.js</code> on the same store. The cart is empty: no cookie, no cart.</li>
<li>Back in the first tab, run the <code>fetch</code> above in the console. Same data as step 2.</li>
</ol>
<p>That's the whole model: one cart on Shopify's servers, a cookie that points to it, and a few URLs to read and change it. In Part 2 we'll add something without reloading the page.</p>
