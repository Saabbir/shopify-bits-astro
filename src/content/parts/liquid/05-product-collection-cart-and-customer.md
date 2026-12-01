---
title: "product, collection, cart, and customer"
part: 5
eyebrow: "Part 5 of 7 · Drops"
heading: "product, collection, cart, and customer"
lede: "These four are the store. Only two of them exist on every page. Printing <code>product</code> in a header because it worked on the product template is how a theme throws away the title everywhere else."
description: "product exists on product templates, collection on collection templates, cart on every page, and customer only when someone is signed in. Elsewhere, look a collection up by handle."
---
<h2>Where each one has a value</h2>
<div class="tablewrap"><table>
<tr><th>Object</th><th>Where it is defined</th></tr>
<tr><td><code>product</code></td><td>Product templates, and any loop or <code>render</code> where you named the variable <code>product</code></td></tr>
<tr><td><code>collection</code></td><td>Collection templates. On any other page, look one up with <code>collections['handle']</code></td></tr>
<tr><td><code>cart</code></td><td>Every page. <code>cart.item_count</code> and <code>cart.total_price</code> are safe in the header</td></tr>
<tr><td><code>customer</code></td><td>Every page, and <code>nil</code> when nobody is signed in</td></tr>
</table></div>
<p>A snippet rendered from a product section can read <code>product</code> without receiving it, which part 3 covered. That is the template's product. A card snippet rendered from a collection loop should take the product you pass, because the template's <code>product</code> on a collection page is not the card's product. Name the parameter and use the parameter.</p>
<p class="file">sections/main-product.liquid</p>

<pre><code>{%- assign current = product.selected_or_first_available_variant -%}
&lt;p&gt;{{ current.price | money }}&lt;/p&gt;
{%- if customer -%}
  &lt;p&gt;{{ customer.first_name | escape }}&lt;/p&gt;
{%- endif -%}</code></pre>

<p><code>selected_or_first_available_variant</code> is the variant the URL asked for, or the first one that can be bought. The variant switcher series is the picker on top of this. The price on the first render comes from here.</p>
<h2>A collection by handle</h2>
<p>The homepage has no <code>collection</code> object. A featured collection is a setting that stores a collection, or a lookup by a handle you were given. <code>collections</code> is global.</p>
<p class="file">sections/featured-collection.liquid</p>

<pre><code>{%- assign collection = section.settings.collection | default: collections['frontpage'] -%}
{%- for product in collection.products limit: 4 -%}
  {%- render 'card', product: product, eager: forloop.first -%}
{%- endfor -%}</code></pre>

<p>The loop variable is also called <code>product</code>. Inside the loop it is the card. After the loop it is whatever <code>product</code> the template had, which on the homepage is nothing. Keep the card's markup inside the loop, or inside the snippet the loop renders.</p>
<p>The cart needs no lookup. <code>cart.item_count</code> in the header is the number for this shopper, on this page, including the homepage. The Cart API series is how that number changes without a reload. The object here is the one you print.</p>
<div class="note"><strong>A signed-out customer is nil</strong><code>customer.first_name</code> with nobody signed in prints nothing and does not raise. The branch <code>{% if customer %}</code> is how the header chooses between "Account" and "Log in". The account pages themselves are the Accounts series.</div>
<h2>Try it yourself</h2>
<ol class="steps">
<li>Print <code>product.title</code> in the header and open the homepage, a product, and a collection. Only the product page should show a title.</li>
<li>Point a featured-collection section at a collection with <code>section.settings.collection</code> and loop <code>limit: 4</code>. The homepage should render four cards.</li>
<li>Sign in, print <code>customer.first_name</code> in the header, then sign out. The name should disappear, and the header should still render.</li>
</ol>
