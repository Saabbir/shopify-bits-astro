---
title: "Schema and the empty state"
part: 2
eyebrow: "Part 2 of 5 · Empty"
heading: "Schema and the empty state"
lede: "The section is empty when it has no blocks. Each block type has the fields that type needs, and a blank question is skipped."
description: "Three block types. No blocks is a sentence."
---
<h2>Three block types</h2>
<pre><code>{%- if section.blocks.size == 0 -%}
  &lt;p&gt;{{ 'sections.trust.empty' | t }}&lt;/p&gt;
{%- endif -%}
{% schema %}
{
  "name": "Trust",
  "blocks": [
    {
      "type": "question",
      "name": "Question",
      "settings": [
        { "type": "text", "id": "heading", "label": "Question" },
        { "type": "richtext", "id": "text", "label": "Answer", "default": "&lt;p&gt;The answer.&lt;/p&gt;" }
      ]
    },
    {
      "type": "quote",
      "name": "Testimonial",
      "settings": [
        { "type": "text", "id": "quote", "label": "Quote" },
        { "type": "text", "id": "name", "label": "Name" }
      ]
    },
    {
      "type": "logo",
      "name": "Logo",
      "settings": [
        { "type": "image_picker", "id": "image", "label": "Logo" },
        { "type": "text", "id": "name", "label": "Name" }
      ]
    }
  ],
  "presets": [{ "name": "FAQ", "blocks": [{ "type": "question" }, { "type": "question" }] }]
}
{% endschema %}</code></pre>
<p>A second preset can start a logo row. One file, several presets, is how the editor offers "FAQ" and "Logo list" without two copies of the loop.</p>
<h2>Try it yourself</h2>
<ol class="steps">
<li>Add the FAQ preset. Two question blocks should be there.</li>
<li>Remove them. The empty sentence should show.</li>
<li>Add a logo block with no image. That block should not leave a broken image.</li>
</ol>

