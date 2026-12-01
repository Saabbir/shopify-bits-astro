---
title: "render and scope"
part: 3
eyebrow: "Part 3 of 7 · Snippets"
heading: "render and scope"
lede: "A snippet is a separate scope. It can see the global objects and whatever object already exists where it was rendered. It cannot see your assigns, and nothing it assigns can be seen outside."
description: "render starts a new scope. Pass assigns as parameters. The snippet can see global objects and, from a section, the section object. include is deprecated."
---
<h2>Pass the values in</h2>
<p>An <code>assign</code> in the section stays in the section. The snippet receives only the parameters on the tag, plus the objects that are already in scope at the call.</p>
<p class="file">sections/featured-collection.liquid</p>

<pre><code>{%- for product in collection.products limit: 4 -%}
  {%- render 'card', product: product, eager: forloop.first -%}
{%- endfor -%}</code></pre>

<p class="file">snippets/card.liquid</p>

<pre><code>{%- liquid
  if eager
    assign loading = 'eager'
  else
    assign loading = 'lazy'
  endif
-%}
&lt;article class="card"&gt;
  &lt;a href="{{ product.url }}"&gt;
    {{ product.featured_image | image_tag: loading: loading }}
    &lt;h3&gt;{{ product.title | escape }}&lt;/h3&gt;
  &lt;/a&gt;
&lt;/article&gt;</code></pre>

<p><code>eager</code> arrives as a parameter. The snippet decides the loading mode from it, because a filter chain cannot take a branch. The assign lives inside the snippet, which is the scope the next section is about.</p>

<p><code>render</code> can walk the list itself. The snippet still receives one product at a time, and it gets a <code>forloop</code> of its own.</p>

<pre><code>{%- render 'card' for collection.products as product -%}</code></pre>

<h2>What the snippet can already see</h2>
<p>Global objects are visible without being passed: <code>shop</code>, <code>cart</code>, <code>settings</code>, <code>routes</code>, <code>request</code>. So is any object that exists at the call. A snippet rendered from a product template can read <code>product</code>. A snippet rendered from a section can read <code>section</code>.</p>
<p>That second fact is why a snippet sometimes works in one section and prints nothing in another. If <code>card</code> reads <code>section.settings.show_vendor</code>, it only works when a section rendered it. Pass <code>show_vendor: section.settings.show_vendor</code> and the snippet can also be rendered from a block, a layout, or another snippet.</p>
<p>The other direction is closed too. An <code>assign</code> inside the snippet does not exist after <code>render</code> returns. When the caller needs a result, pass the inputs in and print the markup out. There is no value to return.</p>
<div class="note"><strong><code>include</code> is the old tag</strong><code>include</code> dumps the parent scope into the snippet and lets the snippet overwrite the caller's assigns. It is deprecated, and it is slower, because the renderer cannot isolate it. Themes you inherit will still contain it. Replace it with <code>render</code> and pass the variables it was silently reading.</div>
<h2>Try it yourself</h2>
<ol class="steps">
<li>Assign <code>show_vendor</code> in a section and read it inside a snippet without passing it. The snippet should not see it.</li>
<li>Pass <code>show_vendor: section.settings.show_vendor</code> and print the vendor only when that parameter is true.</li>
<li>Assign a variable inside the snippet, then print it under the <code>render</code> tag. The caller should have no such variable.</li>
</ol>
