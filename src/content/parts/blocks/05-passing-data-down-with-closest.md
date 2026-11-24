---
title: "Passing data down with closest"
part: 5
eyebrow: "Part 5 of 6 · Data"
heading: "Passing data down with <code>closest</code>"
lede: "Blocks can't receive variables. So how does a price block inside a product card in a grid know which product it's showing? Through <code>closest</code>: \"the nearest product above me\"."
description: "Blocks can't receive variables. So how does a price block inside a product card in a grid know which product it's showing? Through closest: \"the nearest product above me\"."
---
<h2>The problem</h2>
<p>On a product page, a block can just use the global <code>product</code>. But in a product grid, there are 24 products, and each card's blocks need their own. With snippets you'd write <code>{% render 'price', product: product %}</code>. Blocks don't accept that.</p>
<h2>The answer: <code>closest.product</code></h2>
<p>A block reads <code>closest.product</code>, and the parent supplies it when rendering its children:</p>
<p class="file">blocks/product-grid.liquid (simplified)</p>

<pre><code>{%- for product in collection.products limit: block.settings.limit -%}
  &lt;div class="grid__item"&gt;
    {% content_for 'block', type: '_product-card', id: 'card', <mark>closest.product: product</mark> %}
  &lt;/div&gt;
{%- endfor -%}</code></pre>

<p class="file">blocks/_product-card.liquid (simplified)</p>

<pre><code>&lt;article class="card" {{ block.shopify_attributes }}&gt;
  {% content_for 'blocks', <mark>closest.product: closest.product</mark> %}
&lt;/article&gt;</code></pre>

<p class="file">blocks/price.liquid</p>

<pre><code>{%- assign p = closest.product -%}
&lt;div class="price" {{ block.shopify_attributes }}&gt;
  {%- if p.compare_at_price &gt; p.price -%}&lt;s&gt;{{ p.compare_at_price | money }}&lt;/s&gt;{%- endif -%}
  {{ p.price | money }}
&lt;/div&gt;</code></pre>

<p>The price block doesn't know or care whether it's on a product page or in the fifth card of a grid. It asks for the closest product and gets the right one. This is the pattern Horizon's product cards use.</p>
<h2>Where <code>closest</code> comes from</h2>
<ul>
<li><strong>The page's own resource.</strong> On a product template, <code>closest.product</code> is that product with nothing passed at all.</li>
<li><strong>A parent that passes one down</strong>, with <code>closest.product: …</code> on <code>content_for</code>, as above.</li>
<li><strong>Other resource types</strong> work the same way, such as <code>closest.collection</code>.</li>
</ul>
<h2>In settings, too</h2>
<p>A setting's default or preset value can point at the closest resource, so a generic Text block placed in a card shows the product's title with no code at all:</p>

<pre><code>{ "type": "text", "settings": { "text": "&lt;p&gt;{{ closest.product.title }}&lt;/p&gt;" } }</code></pre>

<p>That's dynamic sources (Product content series) working inside nested blocks.</p>
<div class="note"><strong>Watch the depth</strong>Every level that renders children has to pass <code>closest.product</code> along if the children need it. If a deeply nested block shows the wrong product, check each <code>content_for</code> in between, and check app blocks especially: community reports show they're where a missed hand-off usually surfaces.</div>
