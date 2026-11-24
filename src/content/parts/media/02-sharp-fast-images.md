---
title: "Sharp, fast images"
part: 2
eyebrow: "Part 2 of 6 · Images"
heading: "Sharp, fast images"
lede: "Shopify's CDN will resize any image to any width you ask for. The theme's job is to ask for sensible widths and tell the browser which one to pick. Two filters do almost all of it."
description: "Shopify's CDN will resize any image to any width you ask for. The theme's job is to ask for sensible widths and tell the browser which one to pick. Two filters do almost all of it."
---
<h2><code>image_url</code>: ask for a size</h2>

<pre><code>{{ media | image_url: width: 800 }}
→ //cdn.shopify.com/s/files/…/overshirt.jpg?v=…&amp;width=800</code></pre>

<p>The merchant may upload a 4000px photo. A product card shown at 300px never needs that, and asking for <code>width: 600</code> (twice the size, for sharp screens) saves most of the download.</p>
<h2><code>image_tag</code>: let Shopify write the <code>&lt;img&gt;</code></h2>

<pre><code>{{ media | image_url: width: 1600 | image_tag: sizes: '(min-width: 990px) 50vw, 100vw' }}</code></pre>

<p>From that one line, <code>image_tag</code> adds:</p>
<ul>
<li><strong><code>srcset</code></strong>: several widths, up to the 1600 you asked for, so the browser can pick a smaller one.</li>
<li><strong><code>width</code> and <code>height</code></strong>, so the page doesn't jump when the image arrives.</li>
<li><strong><code>alt</code></strong> from the media's alt text, or the product title if there isn't one.</li>
<li><strong><code>loading="lazy"</code></strong> on images further down the page.</li>
<li><strong>The focal point</strong> the merchant set in the admin, as <code>object-position</code>, so crops keep the important part.</li>
</ul>
<p>You still need to write <code>sizes</code>. It tells the browser how wide the image will be on screen; without it, the browser assumes the full window width and downloads too much.</p>
<h2>The first image is different</h2>
<p>The main product photo is usually the biggest thing in the first screen, so it should load as early as possible, never lazily:</p>

<pre><code>{%- if forloop.first -%}
  {{ media | image_url: width: 1600 | image_tag: sizes: sizes, loading: 'eager', fetchpriority: 'high' }}
{%- else -%}
  {{ media | image_url: width: 1600 | image_tag: sizes: sizes, loading: 'lazy' }}
{%- endif -%}</code></pre>

<p>Any parameter <code>image_tag</code> doesn't recognise, like <code>fetchpriority</code>, is passed straight through as an HTML attribute. There's also <code>preload: true</code>, which sends a preload header; Shopify's docs suggest using it sparingly, only for images above the fold.</p>
<h2>Choosing your own widths</h2>
<p>If the default <code>srcset</code> doesn't suit a layout, give your own list:</p>

<pre><code>image_tag: widths: '360, 540, 720, 1080, 1440', sizes: sizes</code></pre>

<div class="note"><strong>Alt text is content</strong><code>image_tag</code> falls back to the product title, which is better than nothing but repeats the same words for every photo. Ask merchants to describe each image ("Back view, showing the pleated yoke"). It helps screen-reader users and search alike.</div>
