---
title: "Drawing the rating"
part: 2
eyebrow: "Part 2 of 4 · The summary"
heading: "A rating that doesn't wait for an app script"
lede: "The stars on a product card should be HTML, from the metafield, so they appear with the price. The app can still own the long list of written reviews."
description: "The stars on a product card should be HTML, from the metafield, so they appear with the price. The app can still own the long list of written reviews."
---
<h2>Read the value, then stop</h2>
<p class="file">snippets/rating.liquid</p>

<pre><code>{%- assign rating = product.metafields.reviews.rating.value -%}
{%- if rating != blank -%}
  &lt;p class="rating"&gt;
    &lt;span role="img" aria-label="{{ rating.rating }} out of {{ rating.scale_max }}"&gt;
      {{ rating.rating }} / {{ rating.scale_max }}
    &lt;/span&gt;
    {%- assign count = product.metafields.reviews.rating_count.value -%}
    {%- if count != blank -%}
      &lt;span&gt;({{ count }})&lt;/span&gt;
    {%- endif -%}
  &lt;/p&gt;
{%- endif -%}</code></pre>

<p>A row of decorative stars can sit inside the <code>role="img"</code> element, with <code>aria-hidden="true"</code> on the glyphs, because the accessible name is already the sentence. The width of a filled bar is the rating as a percentage of the scale. Multiply before you divide, or Liquid's integer division turns 4 out of 5 into 0:</p>

<pre><code>{{ rating.rating | times: 100.0 | divided_by: rating.scale_max }}%</code></pre>
<div class="note"><strong>Cards and the product page share this snippet</strong>The summary is the same in both places. The product page adds the written reviews, which Part 3 does not rebuild.</div>
<p>Skip the snippet when <code>rating</code> is blank so a product with no reviews doesn't show an empty "0 / 5".</p>
