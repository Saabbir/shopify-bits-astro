---
title: "An accessible slideshow"
part: 3
eyebrow: "Part 3 of 5 · Slideshow"
heading: "An accessible slideshow"
lede: "Slideshows are the most requested and most broken component in theme work. Built on CSS scroll snapping with real buttons, a slideshow is short, smooth on phones, and usable by everyone."
description: "Slideshows are the most requested and most broken component in theme work. Built on CSS scroll snapping with real buttons, a slideshow is short, smooth on phones, and usable by everyone."
---
<h2>Scroll snapping does the sliding</h2>

<pre><code>&lt;section class="slideshow" aria-roledescription="carousel" aria-label="{{ section.settings.label | escape }}"&gt;
  &lt;div class="slideshow__track" tabindex="0"&gt;
    {%- for block in section.blocks -%}
      &lt;div class="slideshow__slide" role="group" aria-roledescription="slide"
           aria-label="{{ forloop.index }} of {{ forloop.length }}" {{ block.shopify_attributes }}&gt;
        {%- assign loading = 'lazy' -%}{%- if forloop.first -%}{%- assign loading = 'eager' -%}{%- endif -%}
        {{ block.settings.image | image_url: width: 2000 | image_tag: sizes: '100vw', loading: loading }}
        &lt;h2&gt;{{ block.settings.heading }}&lt;/h2&gt;
        {%- if block.settings.link != blank -%}&lt;a href="{{ block.settings.link }}"&gt;{{ block.settings.button_label }}&lt;/a&gt;{%- endif -%}
      &lt;/div&gt;
    {%- endfor -%}
  &lt;/div&gt;
  &lt;button type="button" class="slideshow__prev" aria-label="Previous slide"&gt;‹&lt;/button&gt;
  &lt;button type="button" class="slideshow__next" aria-label="Next slide"&gt;›&lt;/button&gt;
&lt;/section&gt;</code></pre>

<pre><code>.slideshow__track { display: grid; grid-auto-flow: column; grid-auto-columns: 100%;
                    overflow-x: auto; scroll-snap-type: x mandatory; scrollbar-width: none; }
.slideshow__slide { scroll-snap-align: start; }
@media (prefers-reduced-motion: no-preference) { .slideshow__track { scroll-behavior: smooth; } }</code></pre>

<pre><code>const track = slideshow.querySelector('.slideshow__track');
const step = (direction) =&gt; track.scrollBy({ left: direction * track.clientWidth });
slideshow.querySelector('.slideshow__next').addEventListener('click', () =&gt; step(document.dir === 'rtl' ? -1 : 1));
slideshow.querySelector('.slideshow__prev').addEventListener('click', () =&gt; step(document.dir === 'rtl' ? 1 : -1));</code></pre>

<p>Swiping on phones, trackpad scrolling and keyboard arrows (the track is focusable) work without any code. The buttons are the only JavaScript, and they respect right-to-left layouts, which the Markets series covers later.</p>
<h2>Autoplay, if you must</h2>
<p>The WCAG accessibility guidelines require a way to pause anything that moves on its own for more than five seconds. If the client insists on autoplay:</p>
<ul>
<li>A visible <strong>pause/play button</strong>, first in the slideshow's tab order.</li>
<li><strong>Pause on hover and on focus</strong> inside the slideshow.</li>
<li><strong>No autoplay at all</strong> with <code>prefers-reduced-motion: reduce</code>.</li>
<li>Slow enough to read: at least five seconds a slide, longer with text.</li>
</ul>
<div class="note"><strong>Slide one is the one people see</strong>Most visitors never see slide three. The first slide's image loads eagerly with the page's highest priority (Product media series), and the most important message goes there.</div>
