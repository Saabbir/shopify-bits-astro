---
title: "shop, request, routes, and settings"
part: 4
eyebrow: "Part 4 of 7 · Globals"
heading: "shop, request, routes, and settings"
lede: "Four objects exist on every page, before any product or collection does. They answer which shop this is, which request this is, which URL to send someone to, and what the merchant set for the theme."
description: "shop, request, routes, and settings exist on every page. Use routes for cart and search URLs, and keep settings apart from section.settings."
---
<h2>Four objects, every page</h2>
<div class="tablewrap"><table>
<tr><th>Object</th><th>What a theme reads it for</th></tr>
<tr><td><code>shop</code></td><td>The shop name, the currency, the domain, the policies</td></tr>
<tr><td><code>request</code></td><td>The path, the locale, the page type, and whether the theme editor is open</td></tr>
<tr><td><code>routes</code></td><td>Cart, search, account, and root URLs that keep a market prefix</td></tr>
<tr><td><code>settings</code></td><td>The theme settings in <code>settings_schema.json</code>, shared by every section</td></tr>
</table></div>
<p class="file">layout/theme.liquid</p>

<pre><code>&lt;a href="{{ routes.root_url }}"&gt;{{ shop.name | escape }}&lt;/a&gt;
&lt;a href="{{ routes.cart_url }}"&gt;{{ 'cart.title' | t }} ({{ cart.item_count }})&lt;/a&gt;
&lt;a href="{{ routes.search_url }}"&gt;{{ 'general.search.search' | t }}&lt;/a&gt;</code></pre>

<p><code>/cart</code> is the wrong href as soon as a market serves the shop from <code>/fr</code> or <code>/en-eu</code>. <code>routes.cart_url</code> already includes that prefix. The same is true of <code>routes.search_url</code>, <code>routes.account_url</code>, and <code>routes.root_url</code>. The Markets series is where those prefixes are configured. The URL you print has to come from <code>routes</code> either way.</p>
<h2>Which page, and which settings</h2>
<p><code>template.name</code> is the template without its suffix: <code>product</code>, <code>collection</code>, <code>index</code>. <code>template.suffix</code> is the alternate, so <code>product.preorder.json</code> has the name <code>product</code> and the suffix <code>preorder</code>. <code>request.page_type</code> is the same family of names, read from the request. <code>request.design_mode</code> is true while a merchant is in the theme editor.</p>

<pre><code>{%- liquid
  if template.name == 'product' and template.suffix == 'preorder'
    assign badge = 'products.product.preorder' | t
  endif
-%}</code></pre>

<p><code>settings</code> and <code>section.settings</code> are different files. <code>settings</code> is the theme-wide choice, such as a cart style that every section should share. <code>section.settings</code> is the choice on this section, such as its heading. <code>block.settings</code> is the choice on one block. Reaching for <code>settings.heading</code> when the schema put <code>heading</code> on the section prints nothing, and the section looks empty in the editor.</p>

<pre><code>&lt;h2&gt;{{ section.settings.heading | escape }}&lt;/h2&gt;
&lt;p&gt;{{ settings.checkout_note | escape }}&lt;/p&gt;</code></pre>

<h2>Try it yourself</h2>
<ol class="steps">
<li>Print <code>routes.cart_url</code> and <code>routes.root_url</code> in the header. With a second language published, both should include the locale prefix.</li>
<li>Open the theme editor and print <code>request.design_mode</code> in a section. It should be true there and false on the storefront.</li>
<li>Add a text setting with the id <code>heading</code> to a section. <code>section.settings.heading</code> should print it. <code>settings.heading</code> should not.</li>
</ol>
