---
title: "blank, nil, and all_products"
part: 7
eyebrow: "Part 7 of 7 · Checklist"
heading: "blank, nil, and all_products"
lede: "<code>nil</code> means the value was never there. <code>blank</code> means there is nothing worth printing. <code>all_products</code> looks like a way to load any product by handle, and it gives up after 20."
description: "Use blank for missing or empty text. all_products resolves 20 unique handles per page and returns empty for a handle it cannot find. A product setting or a collection replaces it."
---
<h2>Nothing, and empty</h2>
<p><code>nil</code> is the absence of a value: no customer, no such assign, a metafield that was never set. <code>blank</code> is nil, false, an empty string, an empty list, or a string that is only whitespace. An empty title is blank. It is not nil, because the title exists and holds nothing.</p>

<pre><code>{%- if product.metafields.custom.note != blank -%}
  &lt;p&gt;{{ product.metafields.custom.note.value | escape }}&lt;/p&gt;
{%- endif -%}</code></pre>

<p><code>default</code> uses the same idea of empty. <code>product.vendor | default: shop.name</code> falls through when the vendor is nil or an empty string. A vendor of <code>-</code> is not blank, and <code>default</code> will keep it.</p>
<h2>Twenty handles, and then stop</h2>
<p><code>all_products['handle']</code> loads one product by handle from any page. The page can resolve 20 unique handles this way. The twenty-first is not a product you can render. A handle that matches nothing returns <code>empty</code>, and that lookup still counts toward the 20.</p>

<pre><code>{%- assign featured = all_products['linen-tee'] -%}
{%- if featured != blank -%}
  {{ featured.title | escape }}
{%- endif -%}</code></pre>

<p>A product setting returns the product directly, with no handle lookup and no cap of 20. A collection setting returns the collection, and part 2's <code>limit</code> walks its products. Hard-coded handles are how a theme hides a list from the merchant and then hits the cap. <code>all_products</code> is for the rare handle that arrived from somewhere else, one or two of them, checked for <code>blank</code> before use.</p>
<h2>Before you ship a file</h2>
<ul>
<li><strong>Output that lands in HTML is escaped</strong> unless a filter such as <code>image_tag</code> already escapes it. Prices go through <code>money</code> while they are still in cents.</li>
<li><strong>Tags that sit beside markup use hyphens,</strong> and notes live in <code>comment</code> or on a <code>#</code> line, so they are not in the response.</li>
<li><strong>A <code>for</code> loop stays at or under 50.</strong> A fixed row uses <code>limit</code>. A list with pages uses <code>paginate</code>, and a featured section does not.</li>
<li><strong>A snippet receives its assigns as parameters.</strong> It does not read the caller's assigns, and the caller does not read its assigns. <code>include</code> is not the replacement.</li>
<li><strong>Cart, search, account, and home links come from <code>routes</code>.</strong> <code>settings</code> is the theme. <code>section.settings</code> is the section.</li>
<li><strong><code>product</code> is the product template's product.</strong> <code>collection</code> is the collection template's collection. Anywhere else, pass the product or look the collection up. <code>cart</code> is global. <code>customer</code> is nil when signed out.</li>
<li><strong><code>blank</code> is the check for missing text and missing metafields.</strong> <code>all_products</code> stays well under 20 unique handles, and a missing handle is checked before it is printed.</li>
</ul>
<p>That's the series. Next on the path: <a href="../../javascript/what-stays-in-liquid/">JavaScript</a>.</p>
