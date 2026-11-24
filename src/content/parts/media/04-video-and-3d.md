---
title: "Video and 3D"
part: 4
eyebrow: "Part 4 of 6 · Video and 3D"
heading: "Video and 3D models"
lede: "Moving media needs two extra rules: it has to keep its shape, and only the video the shopper is looking at should play."
description: "Moving media needs two extra rules: it has to keep its shape, and only the video the shopper is looking at should play."
---
<h2>Shopify-hosted video</h2>

<pre><code>{{ media | video_tag: controls: true, muted: true, playsinline: true }}</code></pre>

<p><code>video_tag</code> options like <code>autoplay</code>, <code>loop</code>, <code>muted</code> and <code>controls</code> all default to off. Shopify-hosted video keeps its shape on its own. If you autoplay, also mute it: browsers block autoplay with sound.</p>
<h2>YouTube and Vimeo</h2>
<p><code>external_video_tag</code> renders an <code>&lt;iframe&gt;</code>. Iframes don't keep their shape, so wrap them:</p>

<pre><code>&lt;div class="media--video" style="aspect-ratio: {{ media.aspect_ratio | default: 1.7778 }}"&gt;
  {{ media | external_video_url: enablejsapi: 1, rel: 0 | external_video_tag }}
&lt;/div&gt;</code></pre>

<pre><code>.media--video iframe { inline-size: 100%; block-size: 100%; border: 0; }</code></pre>

<p><code>external_video_url</code> passes options to the video host. <code>enablejsapi: 1</code> lets YouTube accept "pause" from your script, which you'll need in a moment.</p>
<h2>Only one thing plays</h2>
<p>Shopify's media guide is clear that only the active video should play. When the gallery moves to another item, pause everything else:</p>

<pre><code>function pauseOthers(gallery, activeItem) {
  for (const item of gallery.querySelectorAll('[data-media-id]')) {
    if (item === activeItem) continue;
    item.querySelector('video')?.pause();
    const frame = item.querySelector('iframe[src*="youtube"]');
    frame?.contentWindow.postMessage('{"event":"command","func":"pauseVideo","args":""}', '*');
    item.querySelector('model-viewer')?.pause?.();
  }
}</code></pre>

<p>Call it whenever the gallery changes item: a thumbnail click, a swipe, or an <code>IntersectionObserver</code> noticing a new item in view.</p>
<h2>3D models and AR</h2>
<p><code>model_viewer_tag</code> renders Google's <code>&lt;model-viewer&gt;</code> component. Like an iframe, give it a box with a shape. Two things to watch:</p>
<ul>
<li><strong>Swipe vs. rotate.</strong> Dragging rotates the model, so it mustn't also swipe the gallery. Stop the swipe while the pointer is on the model, as Shopify's guide warns.</li>
<li><strong>View in your space.</strong> Shopify's XR library opens the model in AR on phones that support it. A button with <code>data-shopify-xr</code> and <code>data-shopify-model3d-id="{{ media.id }}"</code> launches it once the library is loaded with <code>Shopify.loadFeatures</code>.</li>
</ul>
