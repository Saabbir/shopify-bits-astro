---
title: "The collection template"
part: 1
eyebrow: "Part 1 of 5 · The page"
heading: "The collection template"
lede: "A collection URL renders templates/collection.json. The main section owns the title, the description, and the grid. The header does not."
description: "templates/collection.json points at a main collection section. The h1 is the collection title. The grid renders the product card."
---
<h2>One section for the page</h2>
<p>The template series is the JSON. This is the section it names. <code>collection</code> exists on this template. A featured collection on the homepage does not get that object. It uses a setting. The Liquid series is that distinction. This series is the page.</p>
<p class="file">sections/main-collection.liquid</p>

<pre><code>&lt;h1&gt;{{ collection.title | escape }}&lt;/h1&gt;
{%- if collection.description != blank -%}
  &lt;div class="collection__description"&gt;{{ collection.description }}&lt;/div&gt;
{%- endif -%}

{% schema %}
{
  "name": "Collection",
  "tag": "section",
  "limit": 1,
  "enabled_on": { "templates": ["collection"] },
  "presets": [{ "name": "Collection" }]
}
{% endschema %}</code></pre>

<p><code>collection.description</code> is the HTML from the admin, so it is left unescaped. The title is text, so it is escaped. <code>limit</code> is 1 and <code>enabled_on</code> is the collection template, so the merchant cannot drop a second copy into the footer.</p>
<div class="note"><strong>The image is the collection's, when it has one</strong><code>collection.image</code> is nil until someone sets it. Fall back to the first product's featured image, or render no image. An <code>image_tag</code> on nil prints nothing useful and can warn. Check blank first.</div>
<h2>Try it yourself</h2>
<ol class="steps">
<li>Open a collection URL. The <code>h1</code> should be the collection title, inside <code>main</code>, and the header should not have a second one.</li>
<li>Clear the description in the admin. The description block should disappear.</li>
<li>Try to add this section to the homepage. The template limit should keep it off that picker.</li>
</ol>
