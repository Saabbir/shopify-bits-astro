---
title: "Drawing a swatch"
part: 2
eyebrow: "Part 2 of 5 · Drawing"
heading: "Drawing a swatch"
lede: "One small snippet draws every swatch on the site, from the product page to product cards to filters. It handles colours, images, white-on-white and the case where there's no data at all."
description: "One small snippet draws every swatch on the site, from the product page to product cards to filters. It handles colours, images, white-on-white and the case where there's no data at all."
---
<h2>The snippet</h2>
<p class="file">snippets/swatch.liquid</p>

<pre><code>{%- comment -%} Accepts: swatch (swatch or nil), label (string), size (px) {%- endcomment -%}
{%- assign size = size | default: 32 -%}

{%- assign request_width = size | times: 2 -%}
{%- if swatch.image -%}
  &lt;span class="swatch" style="--swatch-bg: url({{ swatch.image | image_url: width: request_width }})"&gt;&lt;/span&gt;
{%- elsif swatch.color -%}
  &lt;span class="swatch{% if swatch.color.lightness &gt; 90 %} swatch--light{% endif %}"
        style="--swatch-bg: {{ swatch.color }}"&gt;&lt;/span&gt;
{%- else -%}
  &lt;span class="swatch swatch--text"&gt;{{ label | slice: 0, 2 }}&lt;/span&gt;
{%- endif -%}</code></pre>

<pre><code>.swatch {
  display: inline-grid; place-items: center;
  inline-size: 32px; block-size: 32px; border-radius: 50%;
  background: var(--swatch-bg) center / cover;
  border: 1px solid rgb(0 0 0 / .12);
}
.swatch--light { border-color: rgb(0 0 0 / .35); }   /* white and cream need an edge */
.swatch--text  { font-size: 12px; background: #f3f3f3; }</code></pre>

<h3>What each part does</h3>
<ul>
<li><strong>Image first.</strong> A pattern like plaid can't be a single colour, so if there's an image, it wins.</li>
<li><strong><code>{{ swatch.color }}</code> prints a hex code</strong>, like <code>#2c3a55</code>, ready for CSS.</li>
<li><strong><code>swatch.color.lightness</code></strong> is a number from 0 to 100. Very light swatches get a darker border, or a white swatch vanishes on a white page.</li>
<li><strong>A fallback</strong> for values without data, so a half-set-up store still shows something sensible.</li>
</ul>
<p>The CSS custom property keeps the colour in one place, and keeps inline styles to a single value.</p>
<h2>The colour object</h2>
<p>The <code>color</code> object has more than the hex code, which helps with odd cases:</p>
<div class="tablewrap"><table>
<tr><th>Property</th><th>Range</th><th>Handy for</th></tr>
<tr><td><code>red</code>, <code>green</code>, <code>blue</code></td><td>0 to 255</td><td>Building your own CSS values</td></tr>
<tr><td><code>hue</code></td><td>0 to 360</td><td>Sorting swatches by colour</td></tr>
<tr><td><code>lightness</code>, <code>saturation</code></td><td>0 to 100</td><td>Borders for pale swatches, contrast for text on top</td></tr>
<tr><td><code>rgb</code></td><td>"44 58 85"</td><td><code>rgb({{ swatch.color.rgb }} / .5)</code></td></tr>
</table></div>
<h2>Size the image request</h2>
<p>Swatch images are tiny on screen, but a merchant may upload a 2000px photo of fabric. <code>image_url: width: request_width</code> asks Shopify's CDN for a small version, twice the display size for sharp screens, so twenty swatches don't download twenty full photos. (Set the circle's CSS size to match the <code>size</code> you pass in.)</p>
