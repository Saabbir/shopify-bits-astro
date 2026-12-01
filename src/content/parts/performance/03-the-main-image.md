---
title: "The main image"
part: 3
eyebrow: "Part 3 of 7 · LCP"
heading: "The main image"
lede: "On most Shopify pages, the Largest Contentful Paint is a picture: the hero banner, the product photo. Getting that one image right moves LCP more than anything else."
description: "On most Shopify pages, the Largest Contentful Paint is a picture: the hero banner, the product photo. Getting that one image right moves LCP more than anything else."
---
<h2>Shopify's rules for the LCP image</h2>
<ul>
<li><strong>Never lazy-load it.</strong> <code>loading="lazy"</code> on the main image tells the browser to wait, on purpose.</li>
<li><strong>Mark it <code>fetchpriority="high"</code></strong>, so it's fetched before less important files.</li>
<li><strong>Don't hide it behind an animation.</strong> A fade-in means it isn't "painted" until the fade finishes.</li>
<li><strong>Use <code>&lt;img&gt;</code>, not a CSS background.</strong> The browser can't discover a background image until the CSS has loaded and been applied.</li>
<li><strong>Give it dimensions.</strong> <code>image_tag</code> adds <code>width</code> and <code>height</code>, which also prevents layout shift.</li>
</ul>

<pre><code>{{ section.settings.image | image_url: width: 2400
   | image_tag: sizes: '100vw', loading: 'eager', fetchpriority: 'high',
                widths: '600, 900, 1200, 1600, 2000, 2400' }}</code></pre>

<h2>Which image is it?</h2>
<p>Only one image per page should get this treatment. Sections don't know their position on the page, but Liquid can tell them:</p>

<pre><code>{%- if section.index == 1 -%}
  {%- assign loading = 'eager' -%}{%- assign priority = 'high' -%}
{%- else -%}
  {%- assign loading = 'lazy' -%}{%- assign priority = 'auto' -%}
{%- endif -%}</code></pre>

<p><code>section.index</code> is the section's position in the template, so the first section on the page gets the eager, high-priority image and everything below waits. (It's not available in every context, such as section groups; default to lazy when it's blank.)</p>
<h2>Different images for phone and desktop</h2>
<p>A wide desktop banner often needs a different crop on phones. Use <code>&lt;picture&gt;</code>, as Shopify's guide recommends, so the browser downloads only the one it shows:</p>

<pre><code>&lt;picture&gt;
  &lt;source media="(max-width: 749px)"
          srcset="{{ section.settings.image_mobile | image_url: width: 750 }} 750w,
                  {{ section.settings.image_mobile | image_url: width: 1100 }} 1100w"
          sizes="100vw"&gt;
  {{ section.settings.image | image_url: width: 2400 | image_tag: sizes: '100vw', loading: 'eager', fetchpriority: 'high' }}
&lt;/picture&gt;</code></pre>

<h2>Preload: rarely</h2>
<p><code>preload</code> forces a download early. Shopify's guide says to keep it for only one or two resources the browser would otherwise discover late. An image already in the HTML with <code>fetchpriority="high"</code> usually doesn't need it.</p>
