---
title: "What the shopper can see"
part: 1
eyebrow: "Part 1 of 8 · The door"
heading: "What the shopper can see"
lede: "The Storefront API answers questions a shopper is allowed to ask. The page you build in this series uses the public token. The private token stays off the page."
description: "A public storefront token for the browser, a private token for a server, and the same development store as the GraphQL series."
---
<h2>Three doors, one store</h2>
<p>The GraphQL series asked the Admin API, which can add a tag. This series asks the Storefront API. It can read products a shopper can see, build a cart, and hand back a checkout URL. It cannot add a tag.</p>
<p>The Headless channel gives you two tokens.</p>
<div class="tablewrap"><table>
<thead><tr><th>Token</th><th>Where it goes</th><th>Header</th></tr></thead>
<tbody>
<tr><td>Public</td><td>A browser or a mobile app</td><td><code>X-Shopify-Storefront-Access-Token</code></td></tr>
<tr><td>Private</td><td>A server</td><td><code>Shopify-Storefront-Private-Token</code></td></tr>
</tbody>
</table></div>
<p>This series builds one HTML file, so it uses the public token. The private token is a secret. It does not go in that file, in a theme, or in a screenshot. The Admin token from the GraphiQL app stays there too.</p>
<h2>Try it yourself</h2>
<ol class="steps">
<li>Use the same development store as the GraphQL series, the one with a product you can recognize.</li>
<li>Copy that product's handle from the admin URL or from the product page. You will paste it in part 4.</li>
<li>Make an empty folder on your computer for the page. The next part creates the token that folder's file will send.</li>
</ol>
