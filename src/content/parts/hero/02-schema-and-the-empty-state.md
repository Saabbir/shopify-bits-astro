---
title: "Schema and the empty state"
part: 2
eyebrow: "Part 2 of 5 · Empty"
heading: "Schema and the empty state"
lede: "The image can be blank. The heading can be blank. Both blank is the empty state. One link needs an address and a label."
description: "image_picker, heading, richtext, and two optional links. Empty when image and heading are both blank."
---
<h2>What the merchant fills in</h2>
<pre><code>{%- if section.settings.image == blank and section.settings.heading == blank -%}
  &lt;p&gt;{{ 'sections.hero.empty' | t }}&lt;/p&gt;
{%- endif -%}
{% schema %}
{
  "name": "Hero",
  "settings": [
    { "type": "image_picker", "id": "image", "label": "Image" },
    { "type": "text", "id": "heading", "label": "Heading", "default": "New season" },
    { "type": "richtext", "id": "text", "label": "Text", "default": "&lt;p&gt;A short line under the heading.&lt;/p&gt;" },
    { "type": "url", "id": "link", "label": "Button link" },
    { "type": "text", "id": "label", "label": "Button label" }
  ]
}
{% endschema %}</code></pre>
<p>An <code>image_picker</code> is blank until a file is chosen, and it has no default. A link renders only when <code>link</code> and <code>label</code> are both set, the same rule as image with text.</p>
<h2>Try it yourself</h2>
<ol class="steps">
<li>Clear the image and the heading. The empty sentence should show.</li>
<li>Set a link and leave the label blank. No button should render.</li>
<li>Set both. The button should use the label as its text.</li>
</ol>

