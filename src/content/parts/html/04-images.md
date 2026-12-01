---
title: "Images"
part: 4
eyebrow: "Part 4 of 6 · Images"
heading: "Images"
lede: "An image in a theme needs an address, a size, and a text alternative. <code>image_tag</code> writes all three. The work is deciding what the alternative says, and which image is allowed to load late."
description: "image_tag writes the address, the width and height, and the alt. Decorative images get an empty alt. The first image of the page loads early."
---
<h2>What <code>image_tag</code> writes</h2>
<p>The image drop already knows its alt text, its width, and its height. The filter turns that into an <code>img</code> with a <code>srcset</code>, so the browser can pick a smaller file on a phone.</p>
<p class="file">snippets/card.liquid</p>

<pre><code>{{ product.featured_image | image_tag:
     widths: '400, 600, 800',
     sizes: '(min-width: 1000px) 25vw, 50vw' }}</code></pre>

<p>Width and height give the browser a ratio before the file arrives, so the grid does not jump. A hand-written <code>&lt;img src="..."&gt;</code> with neither attribute gives the browser nothing to reserve.</p>
<div class="tablewrap"><table>
<tr><th>The image</th><th>The alt</th></tr>
<tr><td>A product photo</td><td>The image's own alt, from the admin. Fall back to the product title when that alt is empty</td></tr>
<tr><td>A logo</td><td>The shop name. The logo is a link, so this alt is the link's name</td></tr>
<tr><td>An icon next to the word "Search"</td><td><code>alt: ''</code>. The word is already there. An empty alt is present on purpose</td></tr>
<tr><td>A decorative banner behind a heading</td><td><code>alt: ''</code>. The heading is the content</td></tr>
</table></div>
<p>Missing <code>alt</code> and empty <code>alt</code> are different. Missing means the screen reader may read the filename. Empty means "say nothing."</p>

<pre><code>{%- if product.featured_image.alt != blank -%}
  {%- assign alt = product.featured_image.alt -%}
{%- else -%}
  {%- assign alt = product.title -%}
{%- endif -%}
{{ product.featured_image | image_tag: alt: alt }}</code></pre>

<h2>The first image loads early</h2>
<p>Every other image can wait. The one in the first screen cannot. <code>loading: 'lazy'</code> on the hero delays the largest thing on the page.</p>

<pre><code>{{ section.settings.image | image_tag:
     loading: 'eager',
     fetchpriority: 'high',
     sizes: '100vw',
     widths: '600, 1200, 1800' }}</code></pre>

<p>Pass <code>loading: 'lazy'</code> on card images below that hero. Product media and Page speed performance both come back to which image is the one that counts.</p>
<h2>Try it yourself</h2>
<ol class="steps">
<li>In the admin, set a product image's alt and leave the next product's blank. Print both with <code>image_tag</code> and view the source. The blank one should use the product title, from the fallback above.</li>
<li>Add a banner whose only text is a heading in HTML. Give that image <code>alt: ''</code>.</li>
<li>Throttle the network and reload the homepage. The hero request should start immediately. Card images further down should wait.</li>
</ol>
