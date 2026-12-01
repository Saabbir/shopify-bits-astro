---
title: "A Storefront API checklist"
part: 8
eyebrow: "Part 8 of 8 · Checklist"
heading: "A Storefront API checklist"
lede: "The page reads one product, creates a cart, adds a line, and opens checkout. The public token is the only secret in the file, and it is the one meant for a browser."
description: "Public token, two scopes, a local server, a variant id, a cart id kept in memory, and a checkout link."
---
<h2>Before you leave the page</h2>
<ul>
<li><strong>The Headless channel has one storefront</strong> with <code>unauthenticated_read_product_listings</code> and <code>unauthenticated_write_checkouts</code>.</li>
<li><strong>The page sends the public token</strong> in <code>X-Shopify-Storefront-Access-Token</code>. The private token is not in the file.</li>
<li><strong>The page is opened from <code>python3 -m http.server</code></strong>, not as a file on the desktop.</li>
<li><strong>The cart receives a variant id</strong> from <code>product(handle:)</code>, and <code>userErrors</code> is read before the quantity is trusted.</li>
<li><strong>The full cart id, including <code>?key=</code>, stays in a variable.</strong> It is not in the HTML, a link, or the address bar.</li>
<li><strong>Checkout is <code>checkoutUrl</code></strong>, and you left before paying.</li>
</ul>
<p>That's the series. That completes level 11. Next on the path, level 12: <a href="../../app-build/the-session-holds-the-token/">An app</a>. That app calls the Admin API with the session Shopify CLI already handles, which is how a tag gets added without pasting a token into a page.</p>
