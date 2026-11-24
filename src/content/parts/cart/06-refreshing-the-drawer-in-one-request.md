---
title: "Refreshing the drawer in one request"
part: 6
eyebrow: "Part 6 of 6 · Sections"
heading: "Refreshing the whole drawer in one request"
lede: "After any cart change, the drawer, the subtotal and the count bubble all need new HTML. Shopify can send it back in the same response as the change."
description: "After any cart change, the drawer, the subtotal and the count bubble all need new HTML. Shopify can send it back in the same response as the change."
---
<h2>The problem: two copies of the cart markup</h2>
<p>The obvious approach is to take the JSON from Part 1 and build the drawer in JavaScript. It works, until it doesn't:</p>
<ul>
<li>Prices arrive as <code>7500</code>, so JavaScript has to format money the way the store does, in every currency.</li>
<li>Translations, badges and discount labels already exist in Liquid, so you write them again in JS.</li>
<li>Someone changes the Liquid cart, forgets the JS copy, and the drawer looks different after the first change.</li>
</ul>
<p>The better answer is to let Liquid render the cart, every time.</p>
<h2>Ask for sections alongside the change</h2>
<p>Every cart endpoint that changes something (<code>add.js</code>, <code>change.js</code>, <code>update.js</code>, <code>clear.js</code>) accepts a <code>sections</code> parameter. Shopify makes the change, then renders those sections against the <em>new</em> cart and puts the HTML in the response. Shopify calls this <strong>bundled section rendering</strong>.</p>
<div class="flow">
<div class="step"><b>1. Change</b>Post to <code>change.js</code> with <code>sections</code>.</div>
<div class="arrow">→</div>
<div class="step"><b>2. Shopify applies it</b>The cart on the server changes.</div>
<div class="arrow">→</div>
<div class="step"><b>3. Shopify renders</b>Each section runs its Liquid against the new cart.</div>
<div class="arrow">→</div>
<div class="step"><b>4. One response</b>Cart JSON plus HTML for each section.</div>
<div class="arrow">→</div>
<div class="step"><b>5. Swap</b>Replace the old HTML on the page.</div>
</div>

<pre><code>const response = await fetch(window.Shopify.routes.root + 'cart/change.js', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    id: key,
    quantity: 3,
    <mark>sections: 'cart-drawer,cart-icon-bubble'</mark>,
    <mark>sections_url: window.location.pathname</mark>
  })
});
const cart = await response.json();</code></pre>

<p>The response is the normal cart JSON with one extra field:</p>

<pre><code>{
  "item_count": 4,
  "items": [ … ],
  "sections": {
    "cart-drawer": "&lt;div id=\"shopify-section-cart-drawer\" class=\"shopify-section\"&gt;…&lt;/div&gt;",
    "cart-icon-bubble": "&lt;div id=\"shopify-section-cart-icon-bubble\" …&gt;…&lt;/div&gt;"
  }
}</code></pre>

<h3>Swapping the HTML in</h3>
<p class="file">assets/cart-drawer.js (simplified)</p>

<pre><code>function renderSections(sections, selectors) {
  for (const [id, html] of Object.entries(sections)) {
    if (!html) continue;                 // null means that section failed to render
    const fresh = new DOMParser().parseFromString(html, 'text/html');
    const selector = selectors[id];      // e.g. '.drawer__inner'
    const next = fresh.querySelector(selector);
    const current = document.querySelector(selector);
    if (next &amp;&amp; current) current.replaceWith(next);
  }
}</code></pre>

<p>Notice it swaps an <em>inner</em> part, not the whole section. Replace the element that holds the drawer's open state and the drawer snaps shut, and keyboard focus is lost. Dawn does the same: it picks an inner selector for each section.</p>
<p>And because the new HTML came from Liquid, every line key on the page is fresh. That quietly fixes the stale-key bug from Part 3.</p>
<h2>The rules</h2>
<div class="tablewrap"><table>
<tr><th>Rule</th><th>Detail</th></tr>
<tr><td>How many</td><td>Up to five sections per request.</td></tr>
<tr><td>Format</td><td>A comma-separated string or an array of section IDs.</td></tr>
<tr><td>Section IDs</td><td>A static section uses its filename (<code>cart-drawer</code>). A section inside a JSON template or section group uses its generated ID.</td></tr>
<tr><td><code>sections_url</code></td><td>The page to render the sections "on". Must start with <code>/</code>. Leave it out and Shopify uses the page the request came from.</td></tr>
<tr><td>A section fails</td><td>That section comes back as <code>null</code>. The request still succeeds.</td></tr>
<tr><td>Bad <code>sections</code> or <code>sections_url</code></td><td>The whole request answers <code>400</code>, even though the cart change itself may have gone through.</td></tr>
</table></div>
<div class="note"><strong>That last row matters</strong>A typo in <code>sections_url</code> (say, <code>cart</code> without the leading slash) can make a successful add look like a failure. If the cart changes but your code shows an error, check the sections parameters first.</div>
<h2>You've seen this before</h2>
<p>This is the same <strong>Section Rendering API</strong> that powers predictive search in <a href="../../search/predictive-search-the-dropdown/">Search, Part 2</a>: ask Shopify to run its normal Liquid, but send back only the sections you need. It's important enough to get <a href="../../sections/one-section-on-demand/">the next series</a> of its own.</p>
<h2>Your checklist for next time</h2>
<ul>
<li><strong>Send the variant ID, not the product ID.</strong> "Cannot find variant" almost always means this.</li>
<li><strong>Use <code>window.Shopify.routes.root</code>.</strong> Every Ajax URL should be locale-aware.</li>
<li><strong>Check <code>response.ok</code>.</strong> <code>fetch</code> doesn't throw on a <code>422</code> or <code>400</code>.</li>
<li><strong>Point at lines by key, and take fresh keys from every response.</strong> Keys change with properties and discounts.</li>
<li><strong><code>change.js</code> for steppers, <code>update.js</code> for bulk.</strong> Remember <code>update.js</code> adds unknown variants and doesn't check stock.</li>
<li><strong>Expect <code>add.js</code> to return only the added lines.</strong> Refresh the rest of the cart after an add.</li>
<li><strong>Queue cart requests.</strong> Don't let two responses race to redraw the drawer.</li>
<li><strong>Let Liquid draw the cart.</strong> Use <code>sections</code> instead of rebuilding markup in JavaScript.</li>
<li><strong>Hide <code>_</code> properties in Liquid, and use <code>__</code> for attributes apps should keep private.</strong></li>
</ul>
<p>That's the series. You can now read the cart, add to it, change the right line, carry extra data, survive errors and keep the drawer honest. Next on the path: <a href="../../sections/one-section-on-demand/">The Section Rendering API</a>.</p>
