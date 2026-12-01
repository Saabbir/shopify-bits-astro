---
title: "Schema and the empty state"
part: 2
eyebrow: "Part 2 of 5 · Empty"
heading: "Schema and the empty state"
lede: "No slides means a sentence. One slide means no previous and next buttons. Each slide has an image, a heading, and an optional link."
description: "A slide block. Empty when there are no blocks. Arrows only when there are two or more."
---
<h2>A block per slide</h2>
<pre><code>{%- if section.blocks.size == 0 -%}
  &lt;p&gt;{{ 'sections.slideshow.empty' | t }}&lt;/p&gt;
{%- endif -%}
{% schema %}
{
  "name": "Slideshow",
  "max_blocks": 6,
  "blocks": [{
    "type": "slide",
    "name": "Slide",
    "settings": [
      { "type": "image_picker", "id": "image", "label": "Image" },
      { "type": "text", "id": "heading", "label": "Heading" },
      { "type": "url", "id": "link", "label": "Link" },
      { "type": "text", "id": "label", "label": "Link label" }
    ]
  }],
  "presets": [{ "name": "Slideshow", "blocks": [{ "type": "slide" }, { "type": "slide" }] }]
}
{% endschema %}</code></pre>
<p>Six slides is enough. More than that belongs on a collection page. <code>max_blocks</code> lowers the section's own limit of 50.</p>
<h2>Try it yourself</h2>
<ol class="steps">
<li>Delete every slide. The empty sentence should show.</li>
<li>Add one slide. The arrows should be absent.</li>
<li>Add a second. The arrows should appear.</li>
</ol>

