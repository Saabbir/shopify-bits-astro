---
title: "A column"
part: 3
eyebrow: "Part 3 of 5 · A column"
heading: "A column"
lede: "Each column prints its image, its heading, its richtext, and a link that needs both an address and a label."
description: "image_tag, escaped heading, raw richtext, and a link with a label."
---
<h2>One column</h2>
<pre><code>&lt;ul class="multicolumn__grid"&gt;
  {%- for block in section.blocks -%}
    {%- if block.settings.image == blank and block.settings.heading == blank -%}
      {%- continue -%}
    {%- endif -%}
    &lt;li {{ block.shopify_attributes }}&gt;
      {%- if block.settings.image != blank -%}
        {{ block.settings.image | image_tag: widths: '300, 600', sizes: '(min-width: 750px) 25vw, 100vw', loading: 'lazy' }}
      {%- endif -%}
      {%- if block.settings.heading != blank -%}
        &lt;h3&gt;{{ block.settings.heading | escape }}&lt;/h3&gt;
      {%- endif -%}
      {{ block.settings.text }}
      {%- if block.settings.link != blank and block.settings.label != blank -%}
        &lt;a href="{{ block.settings.link }}"&gt;{{ block.settings.label | escape }}&lt;/a&gt;
      {%- endif -%}
    &lt;/li&gt;
  {%- endfor -%}
&lt;/ul&gt;</code></pre>
<p><code>continue</code> skips a block the merchant added and has not filled in. The section heading above the list stays the one the earlier series printed, escaped.</p>
<h2>Try it yourself</h2>
<ol class="steps">
<li>Leave a new column blank. It should not leave an empty cell.</li>
<li>Add a heading only. The column should show the heading and no image.</li>
<li>Add a link without a label. The link should not render.</li>
</ol>

