---
title: "When things go wrong"
part: 5
eyebrow: "Part 5 of 6 · Errors and timing"
heading: "When cart requests go wrong"
lede: "Real shoppers double-click, run into sold-out sizes and come back with the back button. Here's what Shopify sends back in each case, and how a theme should handle it."
description: "Real shoppers double-click, run into sold-out sizes and come back with the back button. Here's what Shopify sends back in each case, and how a theme should handle it."
---
<h2>First: <code>fetch</code> doesn't fail on errors</h2>
<p>This trips up almost everyone. <code>fetch</code> only throws if the network fails. A <code>422</code> from Shopify is a perfectly successful request as far as <code>fetch</code> is concerned. You have to check:</p>

<pre><code>const response = await fetch(window.Shopify.routes.root + 'cart/add.js', { … });
const data = await response.json();

if (<mark>!response.ok</mark>) {
  showCartError(data.description || data.message);
  return;
}
openDrawer();</code></pre>

<p>Skip that check and the drawer opens happily with nothing new in it.</p>
<h2>What Shopify sends back</h2>
<div class="tablewrap"><table>
<tr><th>Status</th><th>When</th><th>Message</th></tr>
<tr><td class="num">422</td><td>Adding a variant that's sold out</td><td>The product '…' is already sold out.</td></tr>
<tr><td class="num">422</td><td>Adding more than is in stock, or the shopper already has all of it</td><td>You can't add more … to the cart.</td></tr>
<tr><td class="num">422</td><td>Adding a variant ID that doesn't exist</td><td>Cannot find variant</td></tr>
<tr><td class="num">400</td><td><code>change.js</code> with a key or line that isn't in the cart</td><td>no valid id or line parameter</td></tr>
<tr><td class="num">404</td><td><code>update.js</code> with a variant that doesn't exist</td><td>Cannot find variant</td></tr>
<tr><td class="num">429</td><td>Too many requests, too fast</td><td>Slow down and try again later</td></tr>
</table></div>
<p>One case deserves a second look. When a shopper asks for more than is in stock, Shopify's docs say it adds what's left. So the cart can change even though the response is an error. The safe habit: <strong>after any error, read the cart again</strong> and redraw from that.</p>
<h2>The double click</h2>
<p>The shopper has 1 in the cart and taps <strong>+</strong> twice, quickly.</p>
<div class="flow">
<div class="step"><b>Request A</b>"Set quantity to 2"</div>
<div class="arrow">→</div>
<div class="step"><b>Request B</b>"Set quantity to 3"</div>
<div class="arrow">→</div>
<div class="step"><b>B answers first</b>Drawer shows 3.</div>
<div class="arrow">→</div>
<div class="step"><b>A answers last</b>Drawer redraws from A's reply: 2.</div>
</div>
<p>The responses arrived out of order, and the page now shows whichever came <em>last</em>, which isn't always the newest. Three ways to stop it, from simplest to sturdiest:</p>
<ol class="steps">
<li><strong>Disable the controls</strong> while a request is in flight.</li>
<li><strong>Debounce</strong> the quantity input, the same idea as predictive search in the Search series: wait until the shopper stops clicking, then send one request.</li>
<li><strong>Queue</strong> cart requests so each one waits for the one before it.</li>
</ol>
<p class="file">assets/cart-queue.js</p>

<pre><code>let last = Promise.resolve();

// Run cart requests one after another, never side by side.
function enqueue(task) {
  const run = last.then(task, task);
  last = run.catch(() =&gt; {});
  return run;
}

enqueue(() =&gt; postCart('cart/change.js', { id: key, quantity: 3 }));</code></pre>

<p>The queue is worth having even with the other two, because apps and theme code can send cart requests at the same moment too.</p>
<h2><code>add.js</code> doesn't tell you about discounts</h2>
<p>Adding one item can change the price of <em>other</em> lines, through an automatic "buy 2, save 10%" discount for example. Since <code>add.js</code> only returns the added lines (Part 2), the drawer can show old prices for everything else. After an add, always refresh the whole cart view, not just the new line.</p>
<h2>Coming back with the back button</h2>
<p>Browsers often restore a page from memory when the shopper presses Back, so the count bubble can show the cart from <em>before</em> they went to checkout. Listen for that and refresh:</p>

<pre><code>window.addEventListener('pageshow', (event) =&gt; {
  if (event.persisted) refreshCart();
});</code></pre>
