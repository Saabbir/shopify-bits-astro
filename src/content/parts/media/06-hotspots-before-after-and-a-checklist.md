---
title: "Hotspots, before/after, and a checklist"
part: 6
eyebrow: "Part 6 of 6 · Interactive images"
heading: "Hotspots, before/after sliders, and a checklist"
lede: "Two crowd-pleasers from section libraries. Both are mostly about building them on real, accessible controls instead of divs that listen for clicks."
description: "Two crowd-pleasers from section libraries. Both are mostly about building them on real, accessible controls instead of divs that listen for clicks."
---
<h2>Image hotspots: "shop the look"</h2>
<p>A section with one image and a block per hotspot. Each block has a product and a position:</p>
<p class="file">sections/image-hotspots.liquid (schema, trimmed)</p>

<pre><code>{% schema %}
{
  "name": "Image with hotspots",
  "settings": [{ "type": "image_picker", "id": "image", "label": "Image" }],
  "blocks": [{
    "type": "hotspot", "name": "Hotspot",
    "settings": [
      { "type": "product", "id": "product", "label": "Product" },
      { "type": "range", "id": "x", "label": "Left (%)", "min": 0, "max": 100, "step": 1, "default": 50 },
      { "type": "range", "id": "y", "label": "Top (%)",  "min": 0, "max": 100, "step": 1, "default": 50 }
    ]
  }]
}
{% endschema %}</code></pre>

<pre><code>&lt;div class="hotspots"&gt;
  {{ section.settings.image | image_url: width: 1800 | image_tag: sizes: '100vw' }}
  {%- for block in section.blocks -%}
    {%- assign p = block.settings.product -%}
    {%- if p == blank -%}{%- continue -%}{%- endif -%}
    &lt;button class="hotspot" style="left: {{ block.settings.x }}%; top: {{ block.settings.y }}%"
            popovertarget="spot-{{ block.id }}" {{ block.shopify_attributes }}&gt;
      &lt;span class="visually-hidden"&gt;{{ p.title }}&lt;/span&gt;
    &lt;/button&gt;
    &lt;div id="spot-{{ block.id }}" popover&gt;
      &lt;a href="{{ p.url }}"&gt;{{ p.title }}&lt;/a&gt; {{ p.price | money }}
    &lt;/div&gt;
  {%- endfor -%}
&lt;/div&gt;</code></pre>

<p>Percentages keep the dots on the right spot at every screen size. The <code>popover</code> attribute gives you open, close, Esc and light-dismiss without any JavaScript. Each dot is a real button with the product's name, so keyboard and screen-reader users can use it.</p>
<h2>Before/after slider</h2>
<p>Two stacked images, and a range input that clips the top one. The range input does the hard part: it's draggable, keyboard-accessible and announced for free.</p>

<pre><code>&lt;div class="compare" style="--pos: 50%"&gt;
  {{ section.settings.after | image_url: width: 1600 | image_tag: sizes: '100vw', alt: section.settings.after_label }}
  {{ section.settings.before | image_url: width: 1600 | image_tag: sizes: '100vw', alt: section.settings.before_label, class: 'compare__before' }}
  &lt;input type="range" min="0" max="100" value="50" aria-label="Compare before and after"
         oninput="this.parentElement.style.setProperty('--pos', this.value + '%')"&gt;
&lt;/div&gt;</code></pre>

<pre><code>.compare { position: relative; }
.compare__before { position: absolute; inset: 0; clip-path: inset(0 calc(100% - var(--pos)) 0 0); }
.compare input { position: absolute; inset: 0; inline-size: 100%; opacity: 0; cursor: ew-resize; }</code></pre>

<p>Add a visible handle at <code>left: var(--pos)</code> so people can see where to drag.</p>
<h2>Testing it properly</h2>
<ol class="steps">
<li>A product with a video and a 3D model: both appear, with thumbnails.</li>
<li>Lighthouse or the Network tab: the first image isn't lazy; later ones are; card images are around twice their display width.</li>
<li>Play a video, move to another item: it pauses.</li>
<li>Pick a colour: the gallery shows that colour's image.</li>
<li>Zoom on a phone: pinch works inside the dialog; Esc and the close button work on desktop.</li>
<li>On a touch device, card hover images aren't downloaded.</li>
<li>Hotspots and the slider work with only the keyboard.</li>
</ol>
<h2>Your checklist for next time</h2>
<ul>
<li><strong>Loop <code>product.media</code></strong>, branch on <code>media_type</code>, fall back to <code>media_tag</code>.</li>
<li><strong>Use <code>preview_image</code></strong> for thumbnails and cards.</li>
<li><strong><code>image_url</code> + <code>image_tag</code> with a real <code>sizes</code>.</strong></li>
<li><strong>First image eager with <code>fetchpriority: 'high'</code></strong>; the rest lazy.</li>
<li><strong>Wrap iframes and 3D in an aspect-ratio box.</strong></li>
<li><strong>Pause everything but the active item.</strong></li>
<li><strong>Zoom loads the big file only on request.</strong></li>
<li><strong>Hover images: decorative, lazy, hidden on touch.</strong></li>
<li><strong>Hotspots are buttons; sliders are range inputs.</strong></li>
</ul>
<p>That's the series. Next on the path: <a href="../../search/what-happens-when-you-search/">Search, step by step</a>.</p>
