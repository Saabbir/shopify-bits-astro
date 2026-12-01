---
title: "Schema and the empty state"
part: 2
eyebrow: "Part 2 of 5 · Empty"
heading: "Schema and the empty state"
lede: "No columns is a sentence. A column with no heading and no image is skipped, so an unfinished block does not leave a hole."
description: "The column block. Skip a column that has neither an image nor a heading."
---
<h2>The column block</h2>
<pre><code>{%- if section.blocks.size == 0 -%}
  &lt;p&gt;{{ 'sections.multicolumn.empty' | t }}&lt;/p&gt;
{%- endif -%}
{% schema %}
{
  "name": "Multicolumn",
  "settings": [
    { "type": "text", "id": "heading", "label": "Heading", "default": "Columns" },
    { "type": "range", "id": "columns", "min": 2, "max": 4, "step": 1, "label": "Columns", "default": 3 }
  ],
  "blocks": [{
    "type": "column",
    "name": "Column",
    "settings": [
      { "type": "image_picker", "id": "image", "label": "Image" },
      { "type": "text", "id": "heading", "label": "Heading" },
      { "type": "richtext", "id": "text", "label": "Text", "default": "&lt;p&gt;Column text.&lt;/p&gt;" },
      { "type": "url", "id": "link", "label": "Link" },
      { "type": "text", "id": "label", "label": "Link label" }
    ]
  }],
  "presets": [{
    "name": "Multicolumn",
    "blocks": [{ "type": "column" }, { "type": "column" }, { "type": "column" }]
  }]
}
{% endschema %}</code></pre>
<p>This replaces the smaller schema from the earlier series once the section is real. The setting id <code>heading</code> stays, so a template that already stored a heading keeps it. Block type <code>column</code> is new. Old <code>text</code> blocks, if a draft theme had them, will not match and should be re-added.</p>
<h2>Try it yourself</h2>
<ol class="steps">
<li>Add the section from the preset. Three column blocks should appear.</li>
<li>Remove all of them. The empty sentence should show.</li>
<li>Confirm the section heading id is still heading, so an existing value is not dropped.</li>
</ol>

