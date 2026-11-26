---
title: "What Liquid still knows"
part: 3
eyebrow: "Part 3 of 4 · Liquid"
heading: "Personalising a page for a signed-in customer"
lede: "Order history lives on the account pages. On the storefront, customer is still there, and it's enough to greet someone, hide a login prompt, and unlock B2B."
description: "Order history lives on the account pages. On the storefront, customer is still there, and it's enough to greet someone, hide a login prompt, and unlock B2B."
---
<h2>The object</h2>
<p><code>customer</code> is present on storefront pages when that browser is signed in, and nil otherwise. You don't query the Customer Account API from Liquid.</p>
<div class="tablewrap"><table>
<tr><th>Liquid</th><th>Use it for</th></tr>
<tr><td><code>customer</code></td><td>The test: signed in or not</td></tr>
<tr><td><code>customer.first_name</code></td><td>A greeting. Escape it</td></tr>
<tr><td><code>customer.b2b?</code></td><td>The B2B series. False for a retail customer</td></tr>
<tr><td><code>routes.account_url</code></td><td>A plain link to the account, when you aren't using the component</td></tr>
<tr><td><code>routes.account_login_url</code></td><td>The "log in to see the price" link</td></tr>
</table></div>
<p class="file">sections/announcement-bar.liquid</p>

<pre><code>{%- if customer -%}
  &lt;p&gt;{{ 'customer.welcome' | t: name: customer.first_name }}&lt;/p&gt;
{%- else -%}
  &lt;p&gt;{{ 'customer.sign_in_prompt' | t }}&lt;/p&gt;
{%- endif -%}</code></pre>

<p>Pass the name through <code>t</code> only when the locale string is not an <code>_html</code> key, so the name can't carry markup. The announcement bar in the Badges series uses the same <code>customer</code> test for a members' message.</p>
<h2>What not to rebuild</h2>
<ul>
<li><strong>The order list and the address book.</strong> The account sheet links to them. A Liquid loop of <code>customer.orders</code> is the legacy account template, and a new theme doesn't ship that template.</li>
<li><strong>A second login form.</strong> The component already offers email, Shop and the providers the merchant enabled.</li>
<li><strong>Storing "signed in" in <code>localStorage</code>.</strong> <code>customer</code> is the source of truth, and it changes when they sign out in another tab only on the next load. That's acceptable. A flag you set yourself will lie.</li>
</ul>
<div class="note"><strong>Accounts off</strong>If <code>shop.customer_accounts_enabled</code> is false, <code>customer</code> stays nil and the component isn't rendered. Wholesale prompts from the B2B series should disappear with it, or they link nowhere useful.</div>
