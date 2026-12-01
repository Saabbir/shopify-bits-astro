---
title: "Output, tags, and whitespace"
part: 1
eyebrow: "Part 1 of 7 · The language"
heading: "Output, tags, and whitespace"
lede: "Liquid does two things in a theme file. It prints a value, or it runs a tag that prints nothing. The blank lines you did not ask for are the whitespace those tags leave behind."
description: "Double braces print a value. Tags run logic and print nothing. A hyphen on a tag strips the whitespace beside it, and a Liquid comment is removed from the page."
---
<h2>Print, or run</h2>
<p><code>{{ }}</code> prints. <code>{% %}</code> decides, loops, and assigns, and the tag itself contributes no text. A filter shapes a value as it is printed, and filters run left to right.</p>
<p class="file">sections/main-product.liquid</p>

<pre><code>&lt;h1&gt;{{ product.title | escape }}&lt;/h1&gt;
&lt;p&gt;{{ product.price | money }}&lt;/p&gt;</code></pre>

<p>The title is escaped because this output lands in HTML. The price passes through <code>money</code>, which formats the number with the shop's currency. Neither of those filters is optional decoration. Part 6 is the set you will use every day, and the Theme security series covers escaping in every context, not only in text.</p>
<div class="note"><strong><code>{{ }}</code> does not escape for you</strong>A product title, a menu item, and a metafield are text from the admin. Printed raw, a title that contains markup becomes markup. Escape it in HTML. <code>image_tag</code> escapes its own alt, so passing an already escaped alt double-encodes it.</div>
<h2>The hyphens are the whitespace</h2>
<p>A tag sits on its own line in the file, and the line break around it is real text in the output. A hyphen inside the delimiter eats the whitespace on that side.</p>

<pre><code>{%- if product.available -%}
  &lt;p&gt;{{ 'products.product.in_stock' | t }}&lt;/p&gt;
{%- endif -%}</code></pre>

<p>Without the hyphens, the paragraph arrives with a blank line above and below. Inside a class attribute or a JSON script, that blank line is a bug, not a formatting choice. Use the hyphens on tags. Leave them off an output tag when the space around the value is a space you want, such as a sentence with a title in the middle.</p>
<p>Several tags in a row read more clearly as one <code>liquid</code> tag. Inside it, each line is a tag, and <code>#</code> is a comment.</p>

<pre><code>{%- liquid
  # The class is decided here so the markup below stays flat.
  assign featured = product.selected_or_first_available_variant
  if featured.available
    assign stock_class = 'is-in-stock'
  else
    assign stock_class = 'is-sold-out'
  endif
-%}</code></pre>

<h2>A comment in the file should not ship</h2>
<p>An HTML comment is sent to the browser. A Liquid comment is removed before the response is built. Notes to yourself belong in <code>{% comment %}</code>, or on a <code>#</code> line inside <code>liquid</code>.</p>

<pre><code>{%- comment -%}
  The first image is eager. Product media explains why.
{%- endcomment -%}</code></pre>

<h2>Try it yourself</h2>
<ol class="steps">
<li>Print <code>product.title</code> inside an <code>h1</code> on a product section, then view the source. The heading text should be the title and nothing else.</li>
<li>Remove the hyphens from an <code>if</code> that wraps a single paragraph. Reload and look at the source. The blank lines are the indentation from the file.</li>
<li>Put the same note in an HTML comment and in <code>{% comment %}</code>. Only the HTML comment should appear in the source.</li>
</ol>
