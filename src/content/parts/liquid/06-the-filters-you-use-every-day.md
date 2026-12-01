---
title: "The filters you use every day"
part: 6
eyebrow: "Part 6 of 7 · Filters"
heading: "The filters you use every day"
lede: "A handful of filters do almost all of the work in a theme. Money formats a price that is stored in cents. Escape makes text safe in HTML. The rest hand a value to CSS, to JavaScript, or to a translation."
description: "money formats cents, escape makes text safe in HTML, image_url builds the file URL, json feeds a script, t reads a locale string, and default fills a nil or empty value."
---
<h2>Money is already in cents</h2>
<p><code>product.price</code> is the price in the currency's smallest unit. <code>money</code> divides and formats it with the shop's money format, in the shopper's presentment currency. Dividing by 100 first, and then passing the result through <code>money</code>, shows one one-hundredth of the price.</p>
<p class="file">snippets/price.liquid</p>

<pre><code>{{ product.price | money }}
{{ product.price | money_with_currency }}</code></pre>

<p><code>divided_by</code> is a different trap, for when you actually want a number. Two integers divide as integers, so <code>5 | divided_by: 2</code> is 2. A percentage needs a decimal on one side: <code>divided_by: 100.0</code>. That result is a number for arithmetic. It is not what you print as a price.</p>
<h2>The others, one job each</h2>
<div class="tablewrap"><table>
<tr><th>Filter</th><th>The job</th></tr>
<tr><td><code>escape</code></td><td>Text going into HTML. Titles, vendor, link labels, error messages</td></tr>
<tr><td><code>image_url</code></td><td>The sized file URL. <code>image_tag</code>, from the HTML series, writes the element and calls this for you</td></tr>
<tr><td><code>json</code></td><td>A value for a script or a data attribute, quoted and escaped as JSON</td></tr>
<tr><td><code>t</code></td><td>A string from the locale file. The Markets series owns the files. The filter is how you read them</td></tr>
<tr><td><code>default</code></td><td>A stand-in when the value is nil, false, or empty</td></tr>
</table></div>

<pre><code>&lt;h3&gt;{{ product.title | escape }}&lt;/h3&gt;

{%- assign price = product.price | money -%}
{{ 'products.product.price_html' | t: price: price }}

&lt;script type="application/json" data-product&gt;
  {
    "id": {{ product.selected_or_first_available_variant.id | json }},
    "available": {{ product.available | json }}
  }
&lt;/script&gt;</code></pre>

<p>Format the price before <code>t</code> sees it. Chaining <code>| money</code> after <code>| t</code> runs <code>money</code> on the translated sentence, not on the price. <code>default</code> is for a missing vendor or a setting the merchant cleared:</p>

<pre><code>{{ product.vendor | default: shop.name | escape }}</code></pre>

<p>A menu is a global too. <code>linklists['main-menu']</code> looks one up by handle. A <code>link_list</code> setting is the better source, because the merchant can pick the menu, and the Menus series builds the header on that setting. The object you loop is the same either way: <code>menu.links</code>.</p>
<h2>Try it yourself</h2>
<ol class="steps">
<li>Print <code>product.price</code> raw, then through <code>money</code>. The raw number should be the cents. The filter should be the price a shopper expects.</li>
<li>Pipe a title that contains <code>&amp;</code> through <code>escape</code> and view the source. You should see <code>&amp;amp;</code> in the source and "&amp;" on the page.</li>
<li>Pass a price through <code>t</code> by assigning <code>product.price | money</code> first. The sentence should contain the formatted price once.</li>
</ol>
