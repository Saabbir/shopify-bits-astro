---
title: "Values shoppers control"
part: 2
eyebrow: "Part 2 of 5 · Untrusted input"
heading: "Values shoppers control"
lede: "Some values in a theme come straight from whoever is visiting: what they searched for, what they typed in an engraving box, what they wrote in a form. Those are the ones attackers try first."
description: "Some values in a theme come straight from whoever is visiting: what they searched for, what they typed in an engraving box, what they wrote in a form. Those are the ones attackers try first."
---
<h2>The usual suspects</h2>
<div class="tablewrap"><table>
<tr><th>Value</th><th>Comes from</th><th>Where it's shown</th></tr>
<tr><td><code>search.terms</code></td><td>The <code>q</code> in the URL</td><td>"Results for …", the search box, "View all" links</td></tr>
<tr><td>Line item properties</td><td>Inputs on the product form, or any <code>add.js</code> call</td><td>Cart, drawer, order emails, the admin</td></tr>
<tr><td>Cart note and attributes</td><td>The cart form, or <code>update.js</code></td><td>Cart page, the admin</td></tr>
<tr><td><code>form.*</code> values</td><td>Contact, newsletter and comment forms after a failed submit</td><td>Re-filled inputs</td></tr>
<tr><td>Customer names and addresses</td><td>Account sign-up and checkout</td><td>Account pages, "Welcome back, …"</td></tr>
</table></div>
<p>Anyone can craft a link like <code>/search?q=&lt;script&gt;…</code> and send it to people. If the search page prints <code>search.terms</code> raw, the script runs on the store's own domain, for whoever clicks. That's <strong>reflected</strong> cross-site scripting.</p>
<p>Line item properties are worse: they're stored. A malicious property added to a cart can end up shown in the cart, in emails and in places the merchant looks. That's <strong>stored</strong> cross-site scripting.</p>
<h2>Fixing the examples from this site</h2>
<p class="file">sections/main-search.liquid</p>

<pre><code>&lt;input type="search" name="q" value="{{ search.terms | escape }}"&gt;
&lt;h1&gt;Results for "{{ search.terms | escape }}"&lt;/h1&gt;
&lt;a href="{{ routes.search_url }}?q={{ search.terms | url_encode }}&amp;type=product"&gt;View all&lt;/a&gt;</code></pre>

<p>Notice the "View all" link. The Search series fix added <code>url_encode</code> to make the link work with spaces; it also made it safe. Correct and secure are often the same change.</p>
<p class="file">snippets/cart-item-properties.liquid</p>

<pre><code>{%- for property in item.properties -%}
  {%- assign first_char = property.first | slice: 0 -%}
  {%- if property.last != blank and first_char != '_' -%}
    &lt;p&gt;{{ property.first | escape }}: {{ property.last | escape }}&lt;/p&gt;
  {%- endif -%}
{%- endfor -%}</code></pre>

<h2>Limit what can be entered</h2>
<p>Escaping is the defence; limits reduce the surface. An engraving box with <code>maxlength="12"</code> and a <code>pattern</code> of letters and dots is easier for everyone. But remember the Cart series: anyone can call <code>add.js</code> directly, so the browser's limits are a convenience, never a guarantee. Escape on output regardless.</p>
