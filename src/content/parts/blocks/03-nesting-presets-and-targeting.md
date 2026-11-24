---
title: "Nesting, presets and targeting"
part: 3
eyebrow: "Part 3 of 6 · Nesting"
heading: "Nesting, presets and targeting"
lede: "The real power of theme blocks is putting blocks inside blocks. Presets let you ship ready-made arrangements, and targeting decides which blocks are allowed where."
description: "The real power of theme blocks is putting blocks inside blocks. Presets let you ship ready-made arrangements, and targeting decides which blocks are allowed where."
---
<h2>A block that holds blocks</h2>
<p>A "Group" block is a container. It accepts theme blocks and renders them, exactly like a section does:</p>
<p class="file">blocks/group.liquid</p>

<pre><code>&lt;div class="group group--{{ block.settings.direction }}" {{ block.shopify_attributes }}&gt;
  {% content_for 'blocks' %}
&lt;/div&gt;

{% schema %}
{
  "name": "Group",
  "blocks": [{ "type": "@theme" }, { "type": "@app" }],
  "settings": [
    { "type": "select", "id": "direction", "label": "Direction", "default": "column",
      "options": [{ "value": "column", "label": "Vertical" }, { "value": "row", "label": "Horizontal" }] }
  ],
  "presets": [{ "name": "Group" }]
}
{% endschema %}</code></pre>

<p>Now a merchant can put a Group in a section, then a Heading and two Buttons inside the Group, and switch the Group between vertical and horizontal.</p>
<h2>Presets: ready-made arrangements</h2>
<p>An empty Group isn't very helpful. A preset can come with children already inside:</p>

<pre><code>"presets": [
  {
    "name": "Call to action",
    "blocks": [
      { "type": "heading", "settings": { "text": "Join the club" } },
      { "type": "text" },
      { "type": "button", "settings": { "label": "Sign up" } }
    ]
  }
]</code></pre>

<p>The merchant picks "Call to action" and gets the whole arrangement, which they can then edit, reorder or extend. One block file, many useful starting points.</p>
<h2>Targeting: which blocks are allowed</h2>
<p><code>"@theme"</code> accepts every theme block. Sometimes that's too much: a slideshow should only contain slides. List specific types instead:</p>

<pre><code>"blocks": [{ "type": "slide" }]</code></pre>

<p>A listed block appears in the picker only if it has <code>presets</code>. And by default, a block with presets also shows up in every section and block that accepts <code>"@theme"</code>, which for a slide is wrong.</p>
<h2>Private blocks</h2>
<p>Name the file with a leading underscore, <code>blocks/_slide.liquid</code>, and it becomes <strong>private</strong>: hidden from the picker anywhere that accepts <code>"@theme"</code>, and only available where it's targeted by name:</p>

<pre><code>{% comment %} sections/slideshow.liquid {% endcomment %}
"blocks": [{ "type": "_slide" }]</code></pre>

<p>Use private blocks for pieces that only make sense in one parent: slides, accordion rows, tab panels. Keep public blocks for genuinely reusable things: headings, text, buttons, images, groups.</p>
