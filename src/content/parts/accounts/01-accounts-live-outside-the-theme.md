---
title: "Accounts live outside the theme"
part: 1
eyebrow: "Part 1 of 4 · Where accounts live"
heading: "Customer accounts are no longer theme templates"
lede: "Login, orders and addresses used to be Liquid templates in the theme. New customer accounts are Shopify's pages. The theme's job is a way in, and knowing who's signed in once they come back."
description: "Login, orders and addresses used to be Liquid templates in the theme. New customer accounts are Shopify's pages. The theme's job is a way in, and knowing who's signed in once they come back."
---
<h2>Two generations</h2>
<div class="tablewrap"><table>
<tr><th></th><th>Legacy customer accounts</th><th>Current customer accounts</th></tr>
<tr><td>Where login and orders live</td><td><code>customers/login</code>, <code>customers/account</code>, <code>customers/order</code>, <code>customers/addresses</code> and the reset templates</td><td>Pages Shopify hosts, outside the theme</td></tr>
<tr><td>What a new theme ships</td><td>Those templates</td><td>None of them. Publishing a theme without them moves the store onto the current accounts</td></tr>
<tr><td>How the header signs someone in</td><td>A link to <code>routes.account_login_url</code></td><td>The <code>shopify-account</code> component in Part 2</td></tr>
</table></div>
<p>You'll still meet the old templates in a theme you're maintaining. Leave them working. Don't add them to a theme you're building. The forms (<code>customer_login</code>, <code>create_customer</code>, <code>customer_address</code>) belong to that older path.</p>
<h2>What the theme still owns</h2>
<ul>
<li><strong>A visible account control</strong> in the header, on desktop and on mobile, and only when <code>shop.customer_accounts_enabled</code> is true.</li>
<li><strong>The signed-in <code>customer</code> object</strong> when that person is back on a storefront page. Orders themselves are on the account pages the component links to.</li>
<li><strong>B2B</strong>, which needs that signed-in customer before <code>customer.b2b?</code> can be true. That's the <a href="../../b2b/who-is-buying/">B2B series</a>.</li>
</ul>
<div class="note"><strong>Check the setting before rendering anything</strong><code>shop.customer_accounts_enabled</code> is false when the merchant has accounts turned off. An account icon that 404s is worse than no icon.</div>
<p>Part 2 is the component that replaces the hand-built login link.</p>
