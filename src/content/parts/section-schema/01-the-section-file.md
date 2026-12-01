---
title: "The section file"
part: 1
eyebrow: "Part 1 of 5 · The file"
heading: "The section file"
lede: "A JSON template names a section by its filename. The file is Liquid plus one schema. Shopify wraps whatever the Liquid prints, and the schema is how the theme editor knows the section exists."
description: "sections/multicolumn.liquid prints the heading and declares one schema. Shopify wraps the output. The schema is JSON and is not printed."
---
<h2>Liquid, then one schema</h2>
<p>The template series pointed <code>type</code> at a filename. This is that file. The Section Rendering API, later, fetches the HTML this file produces. The file itself is the part you are writing.</p>
<p class="file">sections/multicolumn.liquid</p>

<pre><code>&lt;div class="multicolumn"&gt;
  {%- if section.settings.heading != blank -%}
    &lt;h2&gt;{{ section.settings.heading | escape }}&lt;/h2&gt;
  {%- endif -%}
&lt;/div&gt;

{% schema %}
{
  "name": "Multicolumn",
  "tag": "section",
  "class": "multicolumn-section",
  "settings": [
    {
      "type": "text",
      "id": "heading",
      "label": "Heading",
      "default": "Columns"
    }
  ]
}
{% endschema %}</code></pre>

<p><code>name</code> is the title in the theme editor. <code>tag</code> is the wrapper Shopify builds around your Liquid. The accepted tags are <code>article</code>, <code>aside</code>, <code>div</code>, <code>footer</code>, <code>header</code>, and <code>section</code>. Leave it off and the wrapper is a <code>div</code>. <code>class</code> is added next to <code>shopify-section</code>. The id on that wrapper is <code>shopify-section-</code> plus <code>section.id</code>, which is the instance from the template, not the filename.</p>
<div class="note"><strong>The schema is data, and it does not print</strong>One <code>{% schema %}</code> per file. The inside is JSON, so a comment or a trailing comma is a syntax error, and the tag cannot sit inside another Liquid tag. Nothing in the schema is rendered into the page. View source shows the heading. The schema stays in the file.</div>
<h2>Try it yourself</h2>
<ol class="steps">
<li>Add <code>sections/multicolumn.liquid</code> and, in <code>templates/index.json</code>, a section whose <code>type</code> is <code>multicolumn</code>.</li>
<li>Open the homepage. The heading should read "Columns", inside a <code>section</code> whose class includes <code>multicolumn-section</code>.</li>
<li>Search the page source for <code>Multicolumn</code>. The editor title from the schema should not be in the HTML.</li>
</ol>
