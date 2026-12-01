---
title: "Settings and what they return"
part: 2
eyebrow: "Part 2 of 5 · Settings"
heading: "Settings and what they return"
lede: "A setting id is the key on section.settings. The type decides what that key holds: a string, a number, a boolean, a resource, or nothing at all."
description: "Text is escaped. Richtext is HTML. A range is a number. A collection setting is blank until a merchant picks one, and printing it alone prints the handle."
---
<h2>The types a section uses every week</h2>
<div class="tablewrap"><table>
<tr><th>Type</th><th>What you read</th></tr>
<tr><td><code>text</code></td><td>A string. Escape it. Empty when the field is cleared</td></tr>
<tr><td><code>richtext</code></td><td>HTML from the editor. Leave it unescaped. A default has to be wrapped in a <code>&lt;p&gt;</code></td></tr>
<tr><td><code>checkbox</code></td><td><code>true</code> or <code>false</code>. With no default, it is <code>false</code></td></tr>
<tr><td><code>range</code></td><td>A number. <code>min</code>, <code>max</code>, and <code>default</code> are required, and they are numbers, not strings</td></tr>
<tr><td><code>select</code></td><td>The option <code>value</code>. The label is only what the merchant sees. <code>default</code> has to be one of the values</td></tr>
<tr><td><code>collection</code>, <code>product</code></td><td>The resource, or blank when none is chosen or the resource is gone. Printing the setting by itself prints the handle. The title is <code>.title</code>. These settings accept no <code>default</code></td></tr>
<tr><td><code>image_picker</code></td><td>An image, or nil. No <code>default</code>. <code>image_tag</code> keeps the alt and the focal point the merchant set</td></tr>
<tr><td><code>header</code>, <code>paragraph</code></td><td>Labels in the sidebar. They have <code>content</code> and no <code>id</code>, so they are not on <code>section.settings</code></td></tr>
</table></div>
<p>Ids are unique inside the section. The same id on a block is a different key, <code>block.settings.heading</code>, and the two do not clash. A duplicate id on two section settings is an error when the file is saved.</p>
<p class="file">sections/multicolumn.liquid</p>

<pre><code>{% style %}
  #shopify-section-{{ section.id }} {
    --columns: {{ section.settings.columns }};
  }
{% endstyle %}

&lt;div class="multicolumn"&gt;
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
    { "type": "text", "id": "heading", "label": "Heading", "default": "Columns" },
    { "type": "header", "content": "Layout" },
    {
      "type": "range",
      "id": "columns",
      "min": 2,
      "max": 4,
      "step": 1,
      "label": "Columns",
      "default": 3
    },
    {
      "type": "select",
      "id": "alignment",
      "label": "Alignment",
      "default": "start",
      "options": [
        { "value": "start", "label": "Start" },
        { "value": "center", "label": "Center" }
      ]
    }
  ]
}
{% endschema %}</code></pre>

<p>The CSS series is where <code>{% style %}</code> is explained. The value belongs there because it changes per instance. <code>alignment</code> is the string <code>start</code> or <code>center</code>, which is what a logical property expects.</p>
<div class="note"><strong>A resource setting can be blank</strong>The Liquid series loops <code>section.settings.collection</code> on a featured collection. Until a merchant picks one, that setting is blank, and <code>{{ section.settings.collection }}</code> prints a handle only after they do. Guard with <code>!= blank</code>, then use <code>.title</code> and <code>.products</code>.</div>
<h2>Try it yourself</h2>
<ol class="steps">
<li>Clear the heading in the theme editor. The <code>h2</code> should disappear, rather than print an empty heading.</li>
<li>Set Columns to 2. The style block for this section id should contain <code>--columns: 2</code>.</li>
<li>Add a <code>collection</code> setting, print <code>section.settings.collection</code>, and pick a collection. The page should show the handle. Print <code>.title</code> for the name.</li>
</ol>
