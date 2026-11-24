---
title: "Product tabs from metafields"
part: 3
eyebrow: "Part 3 of 5 · Tabs"
heading: "Product tabs from metafields"
lede: "\"Description, Materials, Care, Shipping.\" The best version of this needs no code per tab: the merchant connects each tab to a metafield in the theme editor."
description: "\"Description, Materials, Care, Shipping.\" The best version of this needs no code per tab: the merchant connects each tab to a metafield in the theme editor."
---
<h2>Dynamic sources do the wiring</h2>
<p>A block setting of type <code>richtext</code> or <code>text</code> can be connected to a metafield in the theme editor, with the small "connect dynamic source" button. Shopify calls these <strong>dynamic sources</strong>. On a product template, the setting then shows each product's own metafield value.</p>
<p class="file">sections/main-product.liquid (block schema)</p>

<pre><code>{
  "type": "collapsible_tab",
  "name": "Collapsible tab",
  "settings": [
    { "type": "text", "id": "heading", "label": "Heading", "default": "Care" },
    { "type": "richtext", "id": "content", "label": "Content" }
  ]
}</code></pre>

<p>The merchant adds a "Collapsible tab" block, types "Care" as the heading, and connects <strong>Content</strong> to <code>product.metafields.custom.care</code>. One block, every product. Add another block for Materials. No developer needed.</p>
<h2>Render it, and hide empty tabs</h2>

<pre><code>{%- when 'collapsible_tab' -%}
  {%- if block.settings.content != blank -%}
    &lt;details class="product-tab" {{ block.shopify_attributes }}&gt;
      &lt;summary&gt;{{ block.settings.heading }}&lt;/summary&gt;
      &lt;div class="rte"&gt;{{ block.settings.content }}&lt;/div&gt;
    &lt;/details&gt;
  {%- endif -%}</code></pre>

<p>When a product has no Care metafield, the connected setting is blank and the tab disappears. That's the behaviour merchants expect, and it's easy to forget.</p>
<h2>Tabs or accordions?</h2>
<div class="tablewrap"><table>
<tr><th></th><th>Accordion (<code>&lt;details&gt;</code>)</th><th>Tabs</th></tr>
<tr><td>Works without JavaScript</td><td class="good">Yes</td><td>Needs script for proper keyboard use</td></tr>
<tr><td>Phones</td><td class="good">Natural</td><td>Tab labels often don't fit</td></tr>
<tr><td>Find-in-page</td><td>Modern browsers open the matching <code>&lt;details&gt;</code></td><td>Hidden panels may not be found</td></tr>
<tr><td>Accessibility</td><td>Built in</td><td>Needs the full tabs pattern: roles, arrow keys, focus</td></tr>
</table></div>
<p>For product information, <code>&lt;details&gt;</code> is usually the better choice. If the design insists on tabs, use them from a wide breakpoint only, and build the full keyboard pattern.</p>
<h2>When you do need code</h2>
<p>Dynamic sources cover text, rich text, images, colours, URLs and product or collection settings. For anything structured (a list to join, a metaobject with several fields, a calculation) read the metafield directly in Liquid, as the next part does.</p>
