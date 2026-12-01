---
title: "The cards"
part: 3
eyebrow: "Part 3 of 5 · Cards"
heading: "The cards"
lede: "Each collection renders its image, its title, and a link to collection.url."
description: "Loop the collection list. Escape the title. Check the image before image_tag."
---
<h2>One link per collection</h2>
<pre><code>&lt;h2&gt;{{ section.settings.heading | escape }}&lt;/h2&gt;
&lt;ul&gt;
  {%- for collection in lists -%}
    &lt;li&gt;
      &lt;a href="{{ collection.url }}"&gt;
        {%- if collection.image != blank -%}
          {{ collection.image | image_tag: widths: '300, 600', sizes: '(min-width: 750px) 25vw, 50vw', loading: 'lazy' }}
        {%- elsif collection.products.first.featured_image -%}
          {{ collection.products.first.featured_image | image_tag: widths: '300, 600', sizes: '(min-width: 750px) 25vw, 50vw', loading: 'lazy' }}
        {%- endif -%}
        &lt;h3&gt;{{ collection.title | escape }}&lt;/h3&gt;
      &lt;/a&gt;
    &lt;/li&gt;
  {%- endfor -%}
&lt;/ul&gt;</code></pre>
<p>The loop variable is also named <code>collection</code>. On a collection template that would hide the page's collection inside the loop, which is fine because this section's job is the list. Keep the markup inside the loop.</p>
<h2>Try it yourself</h2>
<ol class="steps">
<li>Confirm each card's href is that collection's URL, not the first product.</li>
<li>A collection with no image and no products should still show its title.</li>
<li>The heading of the section should be an h2. Each collection title is an h3.</li>
</ol>

