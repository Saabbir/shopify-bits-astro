---
title: "Who is buying"
part: 1
eyebrow: "Part 1 of 4 · The buyer"
heading: "A company, a location, and a customer"
lede: "A B2B price belongs to a company location, not to a person. Until the theme knows which location is current, it is showing the public catalog."
description: "A B2B price belongs to a company location, not to a person. Until the theme knows which location is current, it is showing the public catalog."
---
<h2>The three objects</h2>
<p>Merchants create companies in the admin. A company has customers (the people who can sign in) and locations (the offices or warehouses an order is placed for). One person can buy for more than one location, and each location can have its own catalog, quantity rules and payment terms.</p>
<div class="tablewrap"><table>
<tr><th>Liquid</th><th>What it holds</th></tr>
<tr><td><code>customer.b2b?</code></td><td>True when the signed-in customer is buying for a company</td></tr>
<tr><td><code>customer.current_company</code></td><td>That company. <code>.name</code> is the one you'll print</td></tr>
<tr><td><code>customer.current_location</code></td><td>The location this visit is purchasing for</td></tr>
<tr><td><code>customer.company_available_locations</code></td><td>Every location this customer may switch to</td></tr>
</table></div>
<p>A signed-out shopper, and a signed-in retail customer, both have <code>customer.b2b?</code> false. The <a href="../../accounts/accounts-live-outside-the-theme/">Accounts series</a> is how they sign in. This series starts after that.</p>
<h2>Print the context, don't guess it</h2>
<p class="file">snippets/b2b-context.liquid</p>

<pre><code>{%- if customer.b2b? -%}
  &lt;p&gt;
    {{ customer.current_company.name | escape }},
    {{ customer.current_location.name | escape }}
  &lt;/p&gt;
{%- endif -%}</code></pre>

<div class="note"><strong>Don't branch on the company name</strong>Matching <code>current_company.name == 'Acme'</code> breaks the day someone renames the company. Special copy for one location belongs on a metafield on <code>customer.current_location</code>.</div>
<h2>Try it yourself</h2>
<ol class="steps">
<li>Sign in as a B2B customer and print <code>customer.b2b?</code>, <code>customer.current_company.name</code> and <code>customer.current_location.name</code>.</li>
<li>Sign out and reload. <code>customer.b2b?</code> is false and the company line is gone.</li>
<li>Sign in as an ordinary customer, if the store has one. The flag stays false. A login alone is not a company.</li>
</ol>
<p>Part 2 lets that customer change location without leaving the storefront.</p>
