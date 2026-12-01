---
title: "The image and the heading"
part: 3
eyebrow: "Part 3 of 5 · Content"
heading: "The image and the heading"
lede: "The image uses image_tag. It is eager only when this section is first. The heading is escaped. The text is richtext."
description: "Eager and fetchpriority high when section.index is 1. Reserve a 16 / 9 ratio."
---
<h2>Load the first image, wait on the rest</h2>
<pre><code>{%- liquid
  assign loading = 'lazy'
  assign fetchpriority = 'auto'
  if section.index == 1
    assign loading = 'eager'
    assign fetchpriority = 'high'
  endif
-%}
&lt;div class="hero"&gt;
  {%- if section.settings.image != blank -%}
    {{ section.settings.image | image_tag:
         widths: '600, 1200, 1800',
         sizes: '100vw',
         loading: loading,
         fetchpriority: fetchpriority }}
  {%- endif -%}
  &lt;div class="hero__text"&gt;
    &lt;h2&gt;{{ section.settings.heading | escape }}&lt;/h2&gt;
    {{ section.settings.text }}
    {%- if section.settings.link != blank and section.settings.label != blank -%}
      &lt;a class="button" href="{{ section.settings.link }}"&gt;{{ section.settings.label | escape }}&lt;/a&gt;
    {%- endif -%}
  &lt;/div&gt;
&lt;/div&gt;</code></pre>
<p>The page's single <code>h1</code> stays in the main section of that template. A homepage hero is an <code>h2</code> unless this section is the page's main and you have decided it owns the title. Do not add a second <code>h1</code>.</p>
<h2>Try it yourself</h2>
<ol class="steps">
<li>With the hero first, view the image tag. It should say eager and high.</li>
<li>Confirm the heading is escaped and the richtext is not.</li>
<li>Check the page has one h1. The hero should not be a second one.</li>
</ol>

