---
title: "Custom sections and blocks, Horizon's way"
part: 5
eyebrow: "Part 5 of 7 · Building"
heading: "Custom sections and blocks, Horizon's way"
lede: "New components should feel like they came with Horizon: built from theme blocks, using the same colour schemes and spacing settings, and living in files that are clearly yours."
description: "New components should feel like they came with Horizon: built from theme blocks, using the same colour schemes and spacing settings, and living in files that are clearly yours."
---
<h2>Name everything you add</h2>
<p>Every new file gets a prefix, so anyone can tell at a glance what's Horizon and what's yours, and an update can never overwrite your work:</p>

<pre><code>sections/custom-ingredients.liquid
blocks/_custom-ingredient-tile.liquid     ← private: only inside custom-ingredients
blocks/custom-badge.liquid                ← public: usable anywhere
snippets/custom-globals.liquid
assets/custom-ingredients.css</code></pre>

<p>Shopify's growth services team suggests a <code>custom.</code> prefix for the same purpose; any consistent prefix works. Note the private block keeps the leading underscore before the prefix, as the Theme blocks series explained.</p>
<h2>Example: "Ingredient tiles" from the Figma file</h2>
<p class="file">sections/custom-ingredients.liquid</p>

<pre><code>{{ 'custom-ingredients.css' | asset_url | stylesheet_tag }}

&lt;section class="custom-ingredients color-{{ section.settings.color_scheme }}"&gt;
  &lt;div class="custom-ingredients__intro"&gt;
    {% content_for 'blocks' %}
  &lt;/div&gt;
&lt;/section&gt;

{% schema %}
{
  "name": "Ingredient tiles",
  "tag": "section",
  "blocks": [
    { "type": "_custom-ingredient-tile" },
    { "type": "text" },
    { "type": "button" },
    { "type": "@app" }
  ],
  "settings": [
    { "type": "color_scheme", "id": "color_scheme", "label": "Colour scheme", "default": "scheme-1" }
  ],
  "presets": [{
    "name": "Ingredient tiles",
    "blocks": [
      { "type": "text", "settings": { "text": "&lt;h2&gt;What's inside&lt;/h2&gt;" } },
      { "type": "_custom-ingredient-tile" },
      { "type": "_custom-ingredient-tile" },
      { "type": "_custom-ingredient-tile" }
    ]
  }]
}
{% endschema %}</code></pre>

<ul>
<li><strong>Targeted blocks</strong>: the private tile, plus Horizon's own <code>text</code> and <code>button</code> blocks, so headings and buttons look and behave exactly like the rest of the theme. Check the block file names and their setting IDs (used in the preset) in your Horizon version.</li>
<li><strong>The same colour scheme setting</strong> Horizon's sections use, applied the same way. Check how your Horizon version names its scheme classes and copy that.</li>
<li><strong>A preset</strong> that drops in a finished arrangement, close to the Figma frame.</li>
<li><strong>Section CSS loaded by the section</strong>, so pages without it don't pay for it.</li>
</ul>
<p class="file">blocks/_custom-ingredient-tile.liquid</p>

<pre><code>{% doc %}
  One ingredient: icon, name and a short line. Used only in sections/custom-ingredients.liquid.
{% enddoc %}
&lt;div class="custom-ingredient" {{ block.shopify_attributes }}&gt;
  {%- if block.settings.icon -%}
    {{ block.settings.icon | image_url: width: 160 | image_tag: loading: 'lazy', alt: '', sizes: '80px' }}
  {%- endif -%}
  &lt;h3&gt;{{ block.settings.name | escape }}&lt;/h3&gt;
  &lt;p&gt;{{ block.settings.line | escape }}&lt;/p&gt;
&lt;/div&gt;

{% schema %}
{
  "name": "Ingredient",
  "settings": [
    { "type": "image_picker", "id": "icon", "label": "Icon" },
    { "type": "text", "id": "name", "label": "Name", "default": "Shea butter" },
    { "type": "text", "id": "line", "label": "Description", "default": "Softens and protects" }
  ],
  "presets": [{ "name": "Ingredient" }]
}
{% endschema %}</code></pre>

<h2>Reusing Horizon's snippets: carefully</h2>
<p>Horizon has helpful snippets, such as its spacing and border helpers. Rendering them from your sections keeps settings consistent, but ties your code to their parameters. If a future Horizon renames a parameter, your section breaks.</p>
<div class="tablewrap"><table>
<tr><th>Reuse Horizon's</th><th>Copy into a custom- file</th></tr>
<tr><td>Blocks merchants know (text, button, image, group)</td><td>Snippets whose parameters you rely on heavily</td></tr>
<tr><td>Colour schemes and global settings</td><td>Anything you need to change</td></tr>
<tr><td>Small, stable helpers</td><td>Complex components you're restyling deeply</td></tr>
</table></div>
<p>Either way, list every Horizon file you depend on in <code>docs/changes.md</code>, so an update review knows what to check.</p>
<h2>Labels and translations</h2>
<p>Horizon's schemas use <code>t:</code> keys for labels, translated in its schema locale files. Adding your keys there means editing Horizon files, which creates merge work. For a single-language merchant, plain labels in your custom schemas are a reasonable trade. For a multi-language theme editor, keep your keys under one clearly named group and record it as a hotspot.</p>
