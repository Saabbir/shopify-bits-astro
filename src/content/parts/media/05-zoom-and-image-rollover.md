---
title: "Zoom and image rollover"
part: 5
eyebrow: "Part 5 of 6 · Zoom and rollover"
heading: "Zoom, and the image rollover on cards"
lede: "Shoppers want to see the weave of the fabric. On a collection page, they want to see the back without clicking. Both are small features that are easy to make heavy."
description: "Shoppers want to see the weave of the fabric. On a collection page, they want to see the back without clicking. Both are small features that are easy to make heavy."
---
<h2>Zoom: open a bigger image</h2>
<p>Hover-lens zooms are fiddly on desktop and useless on phones. The robust pattern is a full-screen <code>&lt;dialog&gt;</code> with a large image, opened from the main photo:</p>

<pre><code>&lt;button type="button" class="zoom-open" data-zoom-src="{{ media | image_url: width: 2400 }}"
        aria-label="Zoom image {{ forloop.index }}"&gt;
  {{ media | image_url: width: 1600 | image_tag: sizes: sizes }}
&lt;/button&gt;

&lt;dialog id="zoom" aria-label="Zoomed image"&gt;
  &lt;button type="button" data-close aria-label="Close"&gt;✕&lt;/button&gt;
  &lt;img alt=""&gt;
&lt;/dialog&gt;</code></pre>

<pre><code>document.addEventListener('click', (event) =&gt; {
  const open = event.target.closest('.zoom-open');
  if (!open) return;
  const dialog = document.getElementById('zoom');
  dialog.querySelector('img').src = open.dataset.zoomSrc;      // only now is the big file requested
  dialog.querySelector('img').alt = open.querySelector('img').alt;
  dialog.showModal();
});</code></pre>

<p>The 2400px image is only downloaded when someone asks to zoom. Inside the dialog, a phone's own pinch-zoom works on the image, which beats anything custom.</p>
<h2>Rollover: the second image on hover</h2>

<pre><code>&lt;div class="card__media"&gt;
  {{ product.featured_media | image_url: width: 600 | image_tag: sizes: card_sizes, class: 'card__img' }}
  {%- if product.media.size &gt; 1 -%}
    {{ product.media[1] | image_url: width: 600 | image_tag: sizes: card_sizes, loading: 'lazy', alt: '', class: 'card__img card__img--hover' }}
  {%- endif -%}
&lt;/div&gt;</code></pre>

<pre><code>.card__media { position: relative; }
.card__img--hover { position: absolute; inset: 0; opacity: 0; transition: opacity .3s; }
@media (hover: hover) {
  .card:hover .card__img--hover { opacity: 1; }
}
@media (hover: none) {
  .card__img--hover { display: none; }     /* phones: don't download a picture nobody sees */
}
@media (prefers-reduced-motion: reduce) {
  .card__img--hover { transition: none; }
}</code></pre>

<ul>
<li><strong>Empty alt on the hover image.</strong> It's decorative; screen readers shouldn't hear two images per card.</li>
<li><strong>Lazy and hidden on touch screens.</strong> A hidden lazy image isn't downloaded, so phones don't pay for it.</li>
<li><strong>Use <code>product.media[1]</code></strong>, the second media, and check it exists. If it's a video, its <code>image_url</code> gives the preview image.</li>
</ul>
