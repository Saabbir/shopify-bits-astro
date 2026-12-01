---
title: "Schema and the empty state"
part: 2
eyebrow: "Part 2 of 5 · Empty"
heading: "Schema and the empty state"
lede: "collection_list holds up to a small limit. With nothing chosen, the section is a sentence."
description: "A collection_list setting is blank until the merchant picks at least one."
---
<h2>A list setting</h2>
<pre><code>{%- assign lists = section.settings.collections -%}
{%- if lists == blank -%}
  &lt;p&gt;{{ 'sections.collection_list.pick' | t }}&lt;/p&gt;
{%- endif -%}
{% schema %}
{
  "name": "Collection list",
  "settings": [
    { "type": "text", "id": "heading", "label": "Heading", "default": "Shop by category" },
    { "type": "collection_list", "id": "collections", "label": "Collections", "limit": 8 }
  ],
  "presets": [{ "name": "Collection list" }]
}
{% endschema %}</code></pre>
<p>A <code>collection_list</code> returns an array, or blank when nothing is selected. The limit on the setting is how many the merchant can pick. Eight is enough for a homepage row.</p>
<h2>Try it yourself</h2>
<ol class="steps">
<li>Leave the list empty. The sentence should show.</li>
<li>Pick one collection. The sentence should be replaced by one card.</li>
<li>Try to pick a ninth. The picker should stop at the limit.</li>
</ol>

