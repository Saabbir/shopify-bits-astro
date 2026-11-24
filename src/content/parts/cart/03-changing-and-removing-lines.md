---
title: "Changing and removing lines"
part: 3
eyebrow: "Part 3 of 6 · Change and remove"
heading: "Changing the right line, every time"
lede: "Adding is easy. Changing the right line is where most cart bugs live, because there are three different ways to point at a line, and none of them is perfect."
description: "Adding is easy. Changing the right line is where most cart bugs live, because there are three different ways to point at a line, and none of them is perfect."
---
<div class="drawer" aria-hidden="true">
<div class="head"><span>Your cart</span><span class="bubble">3</span></div>
<div class="line"><div class="ph"></div><div><span class="tag">line 1</span>Linen Overshirt - M<br>Engraving: A.R.</div><span class="qty">− 1 +</span></div>
<div class="line"><div class="ph"></div><div><span class="tag">line 2</span>Linen Overshirt - M</div><span class="qty">− 2 +</span></div>
<div class="sub"><span>Subtotal</span><span>£75.00</span></div>
</div>
<p>Same variant, two lines (one has an engraving). Now the shopper presses <strong>+</strong> on line 2. How do we tell Shopify which line we mean?</p>
<h2>Three ways to point at a line</h2>
<div class="tablewrap"><table>
<tr><th>Identifier</th><th>Looks like</th><th>One line only?</th><th>Stays the same?</th></tr>
<tr><td>Variant ID</td><td><code>41234567890123</code></td><td class="bad">No</td><td class="good">Yes</td></tr>
<tr><td><code>line</code> (position)</td><td><code>2</code>, counting from 1</td><td class="good">Yes, right now</td><td class="bad">No, shifts when a line above is removed</td></tr>
<tr><td>Line key</td><td><code>41234567890123:9f3c1a…</code></td><td class="good">Yes</td><td>Until the line's properties or discounts change</td></tr>
</table></div>
<p>The variant ID is out: both lines share it. Between position and key, the safe rule is simple:</p>
<div class="note"><strong>The rule</strong>Point at lines by <strong>key</strong>, and always use the key from the <em>latest</em> response. Never keep a key around from an old render.</div>
<h2><code>change.js</code>: one line at a time</h2>

<pre><code>fetch(window.Shopify.routes.root + 'cart/change.js', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ id: '41234567890123:9f3c1a…', quantity: 3 })
});</code></pre>

<ul>
<li><code>id</code> takes the line key (as a string). You can send <code>line: 2</code> instead.</li>
<li><code>quantity: 0</code> removes the line.</li>
<li>Unlike <code>add.js</code>, the response is the <strong>whole cart</strong>, so totals and every key are fresh.</li>
<li>It can't add new items. Point at a line that isn't in the cart and you get a <code>400</code> with "no valid id or line parameter".</li>
</ul>
<p>Dawn-style themes use <code>line</code>, read from a <code>data-index</code> on each row. That's fine <em>as long as</em> the whole list is re-rendered after every change, so the positions on the page are never out of date.</p>
<h2><code>update.js</code>: many lines at once</h2>

<pre><code>fetch(window.Shopify.routes.root + 'cart/update.js', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    updates: {
      '41234567890123:9f3c1a…': 2,
      '41234567890123:77b0e4…': 0
    }
  })
});</code></pre>

<p><code>updates</code> maps a line key (or a variant ID) to its new quantity. You can also send an array like <code>[2, 0]</code>, which applies to the lines in cart order. It also returns the whole cart.</p>
<p>Two things to know before reaching for it:</p>
<ul>
<li>If you pass a variant ID that isn't in the cart, <code>update.js</code> <em>adds</em> it. A typo becomes a new line.</li>
<li>Shopify's docs warn that it doesn't check stock for variants already in the cart, so it can let a shopper order more than you have.</li>
</ul>
<h3>Which one when?</h3>
<div class="tablewrap"><table>
<tr><th></th><th><code>change.js</code></th><th><code>update.js</code></th></tr>
<tr><td>Lines per request</td><td>One</td><td>Many</td></tr>
<tr><td>Can add new items?</td><td>No</td><td>Yes, by variant ID</td></tr>
<tr><td>Can change properties?</td><td>Yes (Part 4)</td><td>No</td></tr>
<tr><td>Best for</td><td>Quantity steppers, remove buttons</td><td>A "save cart" form, bulk changes, note and attributes</td></tr>
</table></div>
<h2><code>clear.js</code>: empty the cart</h2>
<p>A <code>POST</code> to <code>/cart/clear.js</code> removes every line and returns the empty cart. The cart note and cart attributes stay, which is usually what you want.</p>
<h2>Why keys go stale</h2>
<p>Here's the classic "remove button doesn't work" bug, step by step:</p>
<ol class="steps">
<li>The drawer renders. Line 2's remove button carries key <code>…:77b0e4</code>.</li>
<li>The shopper adds something else, and that triggers an automatic discount on line 2.</li>
<li>Shopify gives line 2 a new key, <code>…:c51d90</code>, because its discounts changed.</li>
<li>The drawer only updated the count bubble, so the button still says <code>…:77b0e4</code>.</li>
<li>The shopper clicks remove. Shopify answers <code>400</code>: no such line.</li>
</ol>
<p>The fix isn't a cleverer identifier. It's re-rendering the lines after every cart change, so the page always carries the current keys. Part 6 shows the cleanest way to do that.</p>
