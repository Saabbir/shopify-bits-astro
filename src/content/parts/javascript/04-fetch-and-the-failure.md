---
title: "fetch, and the failure"
part: 4
eyebrow: "Part 4 of 6 · Requests"
heading: "fetch, and the failure"
lede: "<code>fetch</code> throws when the network fails. A sold-out variant is not a network failure. Shopify answers <code>422</code>, <code>fetch</code> resolves, and a theme that only uses <code>try/catch</code> treats the error as a success."
description: "Check response.ok. fetch throws only when the request never completes. Cart and section URLs start from Shopify.routes.root, and a 422 still returns JSON."
---
<h2>The request the cart lessons build on</h2>
<p>Every Ajax URL starts at <code>window.Shopify.routes.root</code>, which is <code>/</code> or a market prefix such as <code>/fr/</code>. The Liquid series prints the same prefix from <code>routes</code>. The Cart series is the full add, change, and drawer flow. The request itself is this:</p>
<p class="file">assets/theme.js</p>

<pre><code>async function addToCart(variantId) {
  const response = await fetch(window.Shopify.routes.root + 'cart/add.js', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ items: [{ id: variantId, quantity: 1 }] })
  });
  const data = await response.json();
  if (!response.ok) {
    showError(data.description || data.message);
    return;
  }
  return data;
}</code></pre>

<p><code>try/catch</code> belongs around that function for the other failure: the request never completed. A caught error has no <code>description</code> from Shopify. Tell the shopper the connection failed, and leave the button usable again.</p>
<div class="tablewrap"><table>
<tr><th>What happened</th><th>What <code>fetch</code> does</th></tr>
<tr><td>The variant was added</td><td>Resolves, <code>response.ok</code> is true, the body is the added line</td></tr>
<tr><td>Sold out, or too many</td><td>Resolves, status 422, the body has <code>description</code> or <code>message</code></td></tr>
<tr><td>Offline, or blocked</td><td>Throws. There is no response to read</td></tr>
</table></div>
<p>The Cart series lists the statuses and the double-click. Skip the <code>ok</code> check and the drawer opens on a cart that did not change.</p>
<h2>Asking for a section is the same function</h2>
<p><code>section_id</code> on a page URL returns that section's HTML, rendered with the page's product, collection, or cart. The Section Rendering series is the URL in full. From JavaScript the call is a GET, and the failure check is the same:</p>

<pre><code>const url = new URL(window.location.href);
url.searchParams.set('section_id', sectionId);
const response = await fetch(url);
if (!response.ok) return;
const html = await response.text();</code></pre>

<p>The HTML that comes back is the section Liquid would have printed, money format included. That is the replacement for building a price string in the script.</p>
<h2>Try it yourself</h2>
<ol class="steps">
<li>Add a sold-out variant and watch the status. It should be 422, and the function should show <code>description</code> or <code>message</code> instead of opening the drawer.</li>
<li>Stop the network and add again. <code>fetch</code> should throw, and the button should not stay disabled.</li>
<li>Request the product section with <code>section_id</code> and confirm the response text contains the price Liquid rendered, not a raw cent value.</li>
</ol>
