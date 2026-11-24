---
title: "Media, not just images"
part: 1
eyebrow: "Part 1 of 6 · The basics"
heading: "Media, not just images"
lede: "A product's gallery can hold photos, Shopify-hosted videos, YouTube or Vimeo links and 3D models. Themes that only loop over images quietly drop the rest."
description: "A product's gallery can hold photos, Shopify-hosted videos, YouTube or Vimeo links and 3D models. Themes that only loop over images quietly drop the rest."
---
<h2>Four kinds of media</h2>
<div class="tablewrap"><table>
<tr><th><code>media.media_type</code></th><th>What it is</th><th>Rendered with</th></tr>
<tr><td><code>image</code></td><td>A photo</td><td><code>image_url</code> and <code>image_tag</code></td></tr>
<tr><td><code>video</code></td><td>A video uploaded to Shopify</td><td><code>video_tag</code></td></tr>
<tr><td><code>external_video</code></td><td>A YouTube or Vimeo link</td><td><code>external_video_tag</code></td></tr>
<tr><td><code>model</code></td><td>A 3D model</td><td><code>model_viewer_tag</code></td></tr>
</table></div>
<p>All of them live in <code>product.media</code>. The older <code>product.images</code> only has the photos, so a theme built on it never shows the video the merchant uploaded.</p>
<h2>One loop, one snippet</h2>
<p>Shopify's media guide recommends looping over <code>product.media</code> and handing each item to a snippet that branches on the type:</p>
<p class="file">snippets/media-item.liquid</p>

<pre><code>&lt;div class="media" data-media-id="{{ media.id }}"&gt;
  {%- case media.media_type -%}
    {%- when 'image' -%}
      {{ media | image_url: width: 1600 | image_tag: sizes: sizes, loading: loading }}
    {%- when 'video' -%}
      {{ media | video_tag: controls: true, muted: true, playsinline: true }}
    {%- when 'external_video' -%}
      {{ media | external_video_tag }}
    {%- when 'model' -%}
      {{ media | model_viewer_tag }}
    {%- else -%}
      {{ media | media_tag }}
  {%- endcase -%}
&lt;/div&gt;</code></pre>

<p>The <code>else</code> branch uses <code>media_tag</code>, which renders any type. If Shopify adds a new media type, the gallery still shows something.</p>
<h2>Every media has a preview image</h2>
<p>Videos and 3D models need a still picture for thumbnails, product cards and social sharing. That's <code>media.preview_image</code>, an image you can resize like any other:</p>

<pre><code>{{ media.preview_image | image_url: width: 160 | image_tag: alt: media.alt }}</code></pre>

<p>So a thumbnail strip can use one line for every media type.</p>
<h2>Try it yourself</h2>
<ol class="steps">
<li>Open a product's <code>.js</code> URL. You'll see <code>images</code> but no videos or models: the Ajax product JSON only lists images.</li>
<li>So media work belongs in Liquid. Add <code>{{ product.media.size }}</code> and <code>{{ product.images.size }}</code> to a product template. If the numbers differ, the product has video or 3D.</li>
</ol>
