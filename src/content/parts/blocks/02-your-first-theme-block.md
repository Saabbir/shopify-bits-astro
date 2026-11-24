---
title: "Your first theme block"
part: 2
eyebrow: "Part 2 of 6 · Building one"
heading: "Your first theme block"
lede: "A theme block is a Liquid file with markup and a schema, in the <code>blocks/</code> folder. If you've written a section, you already know most of it."
description: "A theme block is a Liquid file with markup and a schema, in the blocks/ folder. If you've written a section, you already know most of it."
---
<h2>The file</h2>
<p class="file">blocks/heading.liquid</p>

<pre><code>{%- assign tag = block.settings.level | default: 'h2' -%}
&lt;{{ tag }} class="heading heading--{{ block.settings.size }}" {{ block.shopify_attributes }}&gt;
  {{ block.settings.text | escape }}
&lt;/{{ tag }}&gt;

{% schema %}
{
  "name": "Heading",
  "settings": [
    { "type": "text", "id": "text", "label": "Text", "default": "Heading" },
    { "type": "select", "id": "level", "label": "Heading level", "default": "h2",
      "options": [{ "value": "h2", "label": "H2" }, { "value": "h3", "label": "H3" }] },
    { "type": "select", "id": "size", "label": "Size", "default": "medium",
      "options": [{ "value": "small", "label": "Small" }, { "value": "medium", "label": "Medium" }, { "value": "large", "label": "Large" }] }
  ],
  "presets": [{ "name": "Heading" }]
}
{% endschema %}</code></pre>

<h3>What each part does</h3>
<ul>
<li><strong><code>block.settings</code></strong> holds the merchant's choices, exactly like section blocks.</li>
<li><strong><code>{{ block.shopify_attributes }}</code></strong> on the outer element lets the theme editor find and highlight the block when the merchant clicks it. Leave it out and the block can't be selected on the page.</li>
<li><strong><code>presets</code></strong> make the block appear in the theme editor's block picker. A block without presets can still be used, but merchants can't add it from the picker.</li>
<li><strong><code>| escape</code></strong> on the text, because Liquid doesn't escape output for you (the Theme security series explains why that matters).</li>
</ul>
<h2>What a block can and can't see</h2>
<div class="tablewrap"><table>
<tr><th>Can use</th><th>Can't use</th></tr>
<tr><td><code>block</code> and <code>block.settings</code></td><td>Variables assigned in the parent section or block</td></tr>
<tr><td><code>section</code>, the parent section</td><td>Arguments passed the way <code>{% render %}</code> passes them to snippets</td></tr>
<tr><td>Global objects: <code>product</code> on a product page, <code>cart</code>, <code>settings</code>, <code>request</code>…</td><td></td></tr>
</table></div>
<p>That right-hand column is the biggest adjustment coming from snippets. A block can't be handed "the product in this loop" with a variable. Part 5 shows how blocks get data instead.</p>
<h2>Try it yourself</h2>
<ol class="steps">
<li>Add <code>blocks/heading.liquid</code> and the custom section from Part 1 to a dev theme.</li>
<li>In the theme editor, add "Custom section" to a page, then add a Heading block inside it.</li>
<li>Remove <code>{{ block.shopify_attributes }}</code> and try clicking the heading in the preview: the editor can't select it any more.</li>
</ol>
