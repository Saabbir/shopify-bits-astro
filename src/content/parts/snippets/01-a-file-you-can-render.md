---
title: "A file you can render"
part: 1
eyebrow: "Part 1 of 5 · The file"
heading: "A file you can render"
lede: "A snippet is a Liquid file in snippets/. The tag names it in quotes, without the extension. The price, the icon, and the product card then have one source."
description: "snippets/price.liquid is rendered by name. The name is a quoted string. A snippet has no schema and no wrapper of its own."
---
<h2>The name is a quoted string</h2>
<p>The Liquid series covered the scope. This is the file that scope applies to. It lives in <code>snippets/</code>, and the tag omits <code>.liquid</code>.</p>
<p class="file">snippets/price.liquid</p>

<pre><code>{{ product.price | money }}</code></pre>

<p class="file">sections/main-product.liquid</p>

<pre><code>{% render 'price' %}</code></pre>

<p>On a product template, <code>product</code> is already in scope, so the snippet can read it. On the homepage that object is absent, and the same tag prints nothing. Passing the product in is the next part.</p>
<p>The filename in the tag is a quoted string. A variable that holds <code>price</code> is a syntax error in that position. The file that renders is the one you wrote between the quotes.</p>
<div class="note"><strong>A snippet is not a section</strong>It has no <code>{% schema %}</code>, no settings of its own, and Shopify does not wrap it. The section owns the heading and the merchant's choices. The snippet owns the piece that repeats. Merchant-facing values arrive as parameters from the section.</div>
<h2>Try it yourself</h2>
<ol class="steps">
<li>Add <code>snippets/price.liquid</code> and render it from the product section. The amount should match <code>product.price | money</code> written directly in the section.</li>
<li>Render the same snippet from the homepage. The price should be blank, because that template has no <code>product</code>.</li>
<li>Assign the string <code>price</code> to a variable and put the variable in the <code>render</code> tag. The tag should fail. Quote <code>'price'</code>.</li>
</ol>
