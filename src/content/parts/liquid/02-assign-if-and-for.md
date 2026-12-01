---
title: "assign, if, and for"
part: 2
eyebrow: "Part 2 of 7 · Logic"
heading: "assign, if, and for"
lede: "Liquid can remember a value, choose a branch, and walk a list. It cannot define a function, and a <code>for</code> loop stops at 50. Those two limits decide how a theme file is shaped."
description: "assign remembers a value, if chooses a branch, and for walks a list up to 50 items. A fixed product row uses limit. A list the shopper pages through uses paginate."
---
<h2>Remember a value</h2>
<p><code>assign</code> stores a value under a name. <code>capture</code> stores the text that a block of Liquid prints, whitespace included, which is why the hyphens from part 1 belong inside a capture.</p>
<p class="file">snippets/card.liquid</p>

<pre><code>{%- liquid
  assign title = product.title
  if title == blank
    assign title = 'products.product.untitled' | t
  endif
-%}

{%- capture classes -%}
  card{%- if product.available %} card--available{%- endif -%}
{%- endcapture -%}

&lt;article class="{{ classes | strip }}"&gt;</code></pre>

<p><code>contains</code> on a string is a substring. <code>product.title contains 'new'</code> is true for "newborn". On a list such as <code>product.tags</code>, <code>contains</code> is an exact item. Tags are the list. Titles are the string.</p>
<h2>Walk a list, and stop</h2>
<p>A <code>for</code> loop runs at most 50 times on a page. <code>forloop.first</code>, <code>forloop.last</code>, and <code>forloop.index</code> describe the current pass. <code>limit</code> stops earlier on purpose.</p>

<pre><code>{%- for product in collection.products limit: 4 -%}
  {%- if forloop.first -%}
    {{ product.featured_image | image_tag: loading: 'eager' }}
  {%- else -%}
    {{ product.featured_image | image_tag: loading: 'lazy' }}
  {%- endif -%}
{%- endfor -%}</code></pre>

<p>For <code>collection.products</code>, that <code>limit</code> also limits what Shopify fetches. A loop with no limit fetches the default page of 50 products even when the section only has room for four. The Pagination series is where a collection page walks the whole catalog. There, <code>paginate</code> is the right tool, and it reads the <code>page</code> parameter from the URL.</p>
<div class="note"><strong>A featured row is not a paginated list</strong>Wrapping a homepage section in <code>paginate</code> ties it to <code>?page=2</code>. The second page of results then replaces the four products the merchant chose, or shows none. A fixed row uses <code>limit</code>. A list with page numbers uses <code>paginate</code>, once, on the collection template.</div>
<p><code>where</code> narrows a list without a hand-written <code>if</code> inside the loop. This keeps only the products that can be bought:</p>

<pre><code>{%- assign available = collection.products | where: 'available', true -%}</code></pre>

<h2>Try it yourself</h2>
<ol class="steps">
<li>On a collection with more than four products, render a section with <code>limit: 4</code>. The section should show four, and the collection page should still be able to page through the rest.</li>
<li>Add <code>paginate</code> around that same featured section and open the collection's second page. The featured row should change with <code>?page=2</code>. Take the <code>paginate</code> back off.</li>
<li>Print <code>forloop.index</code> beside each card and confirm the eager image is only <code>forloop.first</code>.</li>
</ol>
