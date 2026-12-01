---
title: "Schema and the empty state"
part: 2
eyebrow: "Part 2 of 5 · Empty"
heading: "Schema and the empty state"
lede: "The section renders a sentence until the merchant has chosen the thing the section cannot work without."
description: "The required setting is checked before any markup. An empty section is a sentence, not a broken layout."
---
<h2>The image, or nothing</h2>
<p class="file">sections/image-with-text.liquid</p>
<pre><code>{%- if section.settings.image == blank and section.settings.heading == blank -%}
  &lt;p&gt;{{ 'sections.image_with_text.empty' | t }}&lt;/p&gt;
{%- endif -%}
{% schema %}
{
  "name": "Image with text",
  "settings": [
    { "type": "image_picker", "id": "image", "label": "Image" },
    { "type": "text", "id": "heading", "label": "Heading", "default": "Image with text" },
    { "type": "richtext", "id": "text", "label": "Text", "default": "&lt;p&gt;Pair an image with a short text.&lt;/p&gt;" },
    { "type": "select", "id": "position", "label": "Image position", "default": "start",
      "options": [
        { "value": "start", "label": "Start" },
        { "value": "end", "label": "End" }
      ] },
    { "type": "url", "id": "link", "label": "Button link" },
    { "type": "text", "id": "label", "label": "Button label" }
  ]
}
{% endschema %}</code></pre>
<p>Image and heading can both be empty on a new section the merchant has not filled in. The sentence is the empty state. A button with a label and no link is not rendered.</p>
<h2>Try it yourself</h2>
<ol class="steps">
<li>Add the section and clear the heading and the image. The empty sentence should show.</li>
<li>Set an image and a heading. The sentence should go away.</li>
<li>Give the button a label and leave the link empty. The button should not render.</li>
</ol>

