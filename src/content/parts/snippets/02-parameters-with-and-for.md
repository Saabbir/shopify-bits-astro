---
title: "Parameters, with, and for"
part: 2
eyebrow: "Part 2 of 5 · Passing values"
heading: "Parameters, with, and for"
lede: "Three forms of render hand a snippet its data. Parameters name each value. with passes one object. for renders the snippet once per item and gives that snippet its own forloop."
description: "Pass product and show_vendor as parameters. with and for can name the object with as. A nested snippet needs the product passed again."
---
<h2>Three ways to hand data in</h2>
<p>The Liquid series passed <code>product</code> and <code>eager</code> into a card. These are the three forms of that tag. The rest of this site uses the first, and the snippet is named <code>product-card</code>.</p>
<pre><code>{%- render 'product-card', product: product, show_vendor: section.settings.show_vendor -%}

{%- render 'product-card' with product as product -%}

{%- render 'product-card' for collection.products as product -%}</code></pre>

<p>Parameters after the comma are the names the snippet reads. <code>with</code> passes one object. Omit <code>as</code> and that object is available under the snippet's filename, so <code>as product</code> is what the card markup reads. <code>for</code> renders the snippet once per item. Inside that render, <code>forloop</code> belongs to the snippet.</p>
<p>The caller's <code>forloop</code> stays in the caller. A snippet rendered from inside a section's loop does not see that loop, which is why the Liquid series passes <code>eager: forloop.first</code> on the tag. A <code>render for</code> has its own <code>forloop.first</code>, and the card in the next part accepts either.</p>
<div class="note"><strong>A nested snippet starts again</strong>Parameters exist inside the snippet that received them. <code>{% render 'rating' %}</code> from inside the card does not see the card's <code>product</code>. Pass it on: <code>{% render 'rating', product: product %}</code>. An assign inside any of these snippets stays there. The caller keeps the value it passed, and the snippet returns markup.</div>
<p><code>include</code> cannot appear inside a snippet that <code>render</code> called. The Liquid series replaces <code>include</code> with <code>render</code> and names the variables the old tag was reading.</p>
<h2>Try it yourself</h2>
<ol class="steps">
<li>Pass <code>show_vendor: section.settings.show_vendor</code> and print <code>product.vendor</code> only when that parameter is true.</li>
<li>Inside the snippet, assign the string <code>untitled</code> to <code>product</code>. The heading after the <code>render</code> tag should still be the real product title.</li>
<li>Inside the card, render <code>price</code> with no parameters and open a collection page. The nested price should be blank. Pass <code>product: product</code> and that price should match the card.</li>
</ol>
