---
title: "The content"
part: 3
eyebrow: "Part 3 of 5 · The markup"
heading: "The content"
lede: "The loop or the form uses the card or the product form from the earlier series. This section does not invent a second one."
description: "Render the shared snippet or the product form. Keep the section's own heading here."
---
<h2>Image, text, and one link</h2>
<pre><code>&lt;div class="image-with-text image-with-text--{{ section.settings.position }}"&gt;
  {%- if section.settings.image != blank -%}
    {{ section.settings.image | image_tag: widths: '400, 800, 1200', sizes: '(min-width: 750px) 50vw, 100vw', loading: 'lazy' }}
  {%- endif -%}
  &lt;div&gt;
    {%- if section.settings.heading != blank -%}&lt;h2&gt;{{ section.settings.heading | escape }}&lt;/h2&gt;{%- endif -%}
    {{ section.settings.text }}
    {%- if section.settings.link != blank and section.settings.label != blank -%}
      &lt;a href="{{ section.settings.link }}"&gt;{{ section.settings.label | escape }}&lt;/a&gt;
    {%- endif -%}
  &lt;/div&gt;
&lt;/div&gt;</code></pre>
<p>The heading is escaped. The richtext is not. The image uses <code>image_tag</code>, so the merchant's alt and focal point survive. Later sections copy this split and spend their parts on the data.</p>
<h2>Try it yourself</h2>
<ol class="steps">
<li>Set the image position to end. The image should sit at the end of the row in a left-to-right page.</li>
<li>Clear the image alt in the admin and confirm <code>image_tag</code> still writes an alt attribute.</li>
<li>Add a link and a label. The control should be an <code>a</code>, because it goes somewhere.</li>
</ol>

