---
title: "Where theme CSS lives"
part: 1
eyebrow: "Part 1 of 6 · Files"
heading: "Where theme CSS lives"
lede: "A theme has three places to put CSS, and they are not interchangeable. One is the whole site. One is the section, shared by every instance. One is a single instance, because it has to print a setting."
description: "Theme-wide CSS lives in an asset. Section CSS that never changes lives in the stylesheet tag. Setting-driven values live in the style tag, scoped to the section id."
---
<h2>Three places, three jobs</h2>
<div class="tablewrap"><table>
<tr><th>Where</th><th>What goes there</th></tr>
<tr><td><code>assets/base.css</code>, linked from the layout</td><td>The skip link, the grid, the type, anything every page shares</td></tr>
<tr><td><code>{% stylesheet %}</code> inside a section</td><td>Rules for that section. Shopify prints them once, however many times the section is used. Liquid is not rendered here</td></tr>
<tr><td><code>{% style %}</code> inside a section</td><td>Values that come from settings. Liquid is rendered. Scope it to this instance</td></tr>
</table></div>
<p class="file">layout/theme.liquid</p>

<pre><code>{{ 'base.css' | asset_url | stylesheet_tag }}</code></pre>

<p class="file">sections/rich-text.liquid</p>

<pre><code>{% stylesheet %}
  .rich-text { display: grid; gap: 12px; }
  .rich-text__heading { margin: 0; }
{% endstylesheet %}

{% style %}
  #shopify-section-{{ section.id }} {
    --rich-text-align: {{ section.settings.alignment }};
    text-align: var(--rich-text-align);
  }
{% endstyle %}</code></pre>

<p>The section wrapper Shopify generates has the id <code>shopify-section-</code> plus <code>section.id</code>. Scoping the setting to that id keeps a second rich-text section, with a different alignment, from inheriting the first.</p>
<div class="note"><strong>Liquid in <code>{% stylesheet %}</code> is text</strong>A <code>{{ section.settings.alignment }}</code> written inside <code>{% stylesheet %}</code> is not replaced with the merchant's choice. It is either ignored or printed as nothing useful. Settings go in <code>{% style %}</code>.</div>
<h2>Try it yourself</h2>
<ol class="steps">
<li>Add the rich-text section twice. Set one to the left and one to the center. Each instance should keep its own alignment.</li>
<li>Move that alignment line into <code>{% stylesheet %}</code> and reload. The setting stops taking effect.</li>
<li>In the network panel, confirm <code>base.css</code> is requested from the document head, once.</li>
</ol>
