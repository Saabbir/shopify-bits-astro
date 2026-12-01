---
title: "One URL, three files"
part: 1
eyebrow: "Part 1 of 5 · The request"
heading: "One URL, three files"
lede: "A product URL does not have a file of its own. Shopify picks a template, the template names a layout, and the layout prints three slots: the header, the template, and the footer."
description: "A product URL renders templates/product.json through layout/theme.liquid. content_for_layout is only the template. The header and footer are separate groups."
---
<h2>The URL picks a template</h2>
<p><code>/products/the-handle</code> renders <code>templates/product.json</code>. The home page renders <code>templates/index.json</code>. A collection renders <code>templates/collection.json</code>. The filename is the page type. The handle in the URL is the resource, and it never becomes a file in the theme.</p>
<p>That JSON file does not contain the HTML. It lists the sections, in order. The layout is what wraps them.</p>
<h2>The layout prints three slots</h2>
<p>The HTML series owns the document: the language, the skip link, and a single <code>main</code>. This is the part of that file that changes from page to page, and the part that does not.</p>
<p class="file">layout/theme.liquid</p>

<pre><code>{% sections 'header-group' %}
&lt;main id="MainContent" tabindex="-1"&gt;
  {{ content_for_layout }}
&lt;/main&gt;
{% sections 'footer-group' %}</code></pre>

<p><code>content_for_layout</code> prints the sections in the template, in the template's <code>order</code>, with nothing between them. It does not print the header, and it does not print the footer. Those are section groups, and the layout asks for them by name. <code>content_for_header</code> stays in <code>head</code>. Theme Check will not save <code>theme.liquid</code> without both objects.</p>
<div class="note"><strong>The header survives a template change</strong>Switching a product from the default template to an alternate changes the sections inside <code>main</code>. The header group and the footer group are rendered by the layout, so they stay. That is why the announcement bar is a section in the header group, not a section you paste into every template.</div>
<h2>Try it yourself</h2>
<ol class="steps">
<li>Open the theme editor on the home page, then on a product. The header should be the same sections. The middle of the page should not be.</li>
<li>In the code editor, open <code>templates/product.json</code> and <code>sections/header-group.json</code>. The product sections should not be listed in the header group.</li>
<li>View the source of a product page and find <code>id="MainContent"</code>. The product title is inside it. The header is before it.</li>
</ol>
