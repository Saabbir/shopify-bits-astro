---
title: "The track"
part: 3
eyebrow: "Part 3 of 5 · The track"
heading: "The track"
lede: "The track is a scroller. Buttons are type=button. The first slide can load eager when the section is first on the page."
description: "Scroll-snap, real buttons, and image_tag. The first slide is eager only when section.index is 1."
---
<h2>A scroller with buttons</h2>
<pre><code>&lt;div class="slideshow"&gt;
  &lt;ul class="slideshow__track"&gt;
    {%- for block in section.blocks -%}
      &lt;li id="Slide-{{ block.id }}" class="slideshow__slide" {{ block.shopify_attributes }}&gt;
        {%- if block.settings.image != blank -%}
          {{ block.settings.image | image_tag:
               widths: '600, 1200, 1800',
               sizes: '100vw',
               loading: 'lazy' }}
        {%- endif -%}
        {%- if block.settings.heading != blank -%}
          &lt;h2&gt;{{ block.settings.heading | escape }}&lt;/h2&gt;
        {%- endif -%}
        {%- if block.settings.link != blank and block.settings.label != blank -%}
          &lt;a href="{{ block.settings.link }}"&gt;{{ block.settings.label | escape }}&lt;/a&gt;
        {%- endif -%}
      &lt;/li&gt;
    {%- endfor -%}
  &lt;/ul&gt;
  {%- if section.blocks.size &gt; 1 -%}
    &lt;button type="button" data-dir="-1"&gt;{{ 'sections.slideshow.previous' | t }}&lt;/button&gt;
    &lt;button type="button" data-dir="1"&gt;{{ 'sections.slideshow.next' | t }}&lt;/button&gt;
  {%- endif -%}
&lt;/div&gt;</code></pre>
<p>The buttons are <code>type="button"</code> so they do not submit a form. The Sliders series already flips the scroll direction when <code>document.dir</code> is <code>rtl</code>. Use that. Do not put a product form inside a slide that will later be looped, because a loop clones ids.</p>
<p>Every slide above is lazy. When this section is first on the page, set the first slide to <code>eager</code> and <code>fetchpriority: 'high'</code> the way the hero does, with <code>section.index == 1</code>. A slideshow halfway down the page stays lazy, including its first slide.</p>
<h2>Try it yourself</h2>
<ol class="steps">
<li>Tab to the next button. It should move the track and not submit anything.</li>
<li>Give a slide a link and no label. The link should not render.</li>
<li>Place the slideshow below the hero. Its images should be lazy.</li>
</ol>

