---
title: "Blocks in the section"
part: 3
eyebrow: "Part 3 of 5 · Blocks"
heading: "Blocks in the section"
lede: "A block is a repeatable piece defined in this section's schema. The merchant adds them, removes them, and reorders them. The section prints them with a loop."
description: "Section blocks live in this schema and render in a for loop. block.shopify_attributes goes on the element the merchant clicks. A section holds at most 50 blocks."
---
<h2>One type, printed in order</h2>
<p>These are section blocks. They exist only in this file. Theme blocks, which live in <code>blocks/</code> and can nest, are the <a href="../../blocks/section-blocks-vs-theme-blocks/">Theme blocks</a> series. A section uses one kind or the other.</p>
<p class="file">sections/multicolumn.liquid</p>

<pre><code>&lt;ul class="multicolumn__grid"&gt;
  {%- for block in section.blocks -%}
    {%- case block.type -%}
      {%- when 'column' -%}
        &lt;li {{ block.shopify_attributes }}&gt;
          {%- if block.settings.image != blank -%}
            {{ block.settings.image | image_tag:
                 widths: '400, 800',
                 sizes: '(min-width: 750px) 30vw, 100vw',
                 loading: 'lazy' }}
          {%- endif -%}
          {%- if block.settings.heading != blank -%}
            &lt;h3&gt;{{ block.settings.heading | escape }}&lt;/h3&gt;
          {%- endif -%}
          {{ block.settings.text }}
        &lt;/li&gt;
    {%- endcase -%}
  {%- endfor -%}
&lt;/ul&gt;</code></pre>

<p><code>block.type</code> matches the <code>type</code> in the schema. A second type is another <code>when</code>. <code>{{ block.shopify_attributes }}</code> is what the theme editor uses to select that block when the merchant clicks it. It belongs on the block's own element. The HTML series already requires it.</p>
<p>The heading is escaped because it is <code>text</code>. The paragraph is <code>richtext</code>, which is HTML, so escaping it would show the tags. The image uses <code>image_tag</code>, which keeps the alt and the focal point from the file the merchant picked. Column images can wait. The Page speed series decides the one image that loads early.</p>
<pre><code>"blocks": [
  {
    "type": "column",
    "name": "Column",
    "settings": [
      { "type": "image_picker", "id": "image", "label": "Image" },
      { "type": "text", "id": "heading", "label": "Heading", "default": "Column" },
      { "type": "richtext", "id": "text", "label": "Text", "default": "&lt;p&gt;Pair text with an image.&lt;/p&gt;" }
    ]
  }
],
"max_blocks": 6</code></pre>

<p>A section can hold 50 blocks. <code>max_blocks</code> sets a lower cap for this one. Block types and names are unique in the section, and setting ids are unique inside each block. An id of <code>heading</code>, <code>title</code>, or <code>text</code> is also the label the editor shows in the block list, in that order of preference. The block's generated id changes. Branch on <code>block.type</code> and read <code>block.settings</code>.</p>
<h2>Try it yourself</h2>
<ol class="steps">
<li>Add two columns in the editor and drag the second above the first. The homepage should follow that order.</li>
<li>Click a column on the preview. The editor should select that block. Remove <code>block.shopify_attributes</code>, reload, and the click should stop selecting it. Put the attribute back.</li>
<li>Add a seventh column. The editor should refuse it once <code>max_blocks</code> is 6.</li>
</ol>
