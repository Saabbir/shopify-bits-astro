---
title: "Swatches on product cards"
part: 4
eyebrow: "Part 4 of 5 · Collection pages"
heading: "Swatches on product cards"
lede: "Showing the colours on a collection page tells shoppers \"this comes in sand too\" before they click. Done carelessly, it also slows the page. Here's the careful version."
description: "Showing the colours on a collection page tells shoppers \"this comes in sand too\" before they click. Done carelessly, it also slows the page. Here's the careful version."
---
<h2>Find the swatch option</h2>
<p class="file">snippets/card-swatches.liquid</p>

<pre><code>{%- for option in product.options_with_values -%}
  {%- unless option.values.first.swatch -%}{%- continue -%}{%- endunless -%}

  &lt;ul class="card-swatches" aria-label="{{ option.name }}"&gt;
    {%- for value in option.values limit: 5 -%}
      {%- assign media = value.variant.featured_media -%}
      &lt;li&gt;
        &lt;a href="{{ value.variant.url | default: product.url }}"
           {% if media %}data-image="{{ media | image_url: width: 600 }}"{% endif %}&gt;
          {%- render 'swatch', swatch: value.swatch, label: value.name, size: 20 -%}
          &lt;span class="visually-hidden"&gt;{{ value.name }}&lt;/span&gt;
        &lt;/a&gt;
      &lt;/li&gt;
    {%- endfor -%}
    {%- if option.values.size &gt; 5 -%}
      &lt;li&gt;&lt;a href="{{ product.url }}"&gt;+{{ option.values.size | minus: 5 }}&lt;/a&gt;&lt;/li&gt;
    {%- endif -%}
  &lt;/ul&gt;
  {%- break -%}
{%- endfor -%}</code></pre>

<ul>
<li><strong>Only the first swatch option</strong> (<code>break</code>), so a product with Color and Finish doesn't show two rows.</li>
<li><strong>At most five</strong>, then "+3". A card is small, and every swatch is work for Liquid.</li>
<li><strong>Each swatch is a link</strong> to that colour's variant (<code>value.variant.url</code>), so it works with no JavaScript and opens the product on the right colour.</li>
</ul>
<h2>Swap the card image on hover</h2>
<p>The <code>data-image</code> holds a URL for that colour's photo. A few lines of JavaScript swap it in:</p>
<p class="file">assets/card-swatches.js</p>

<pre><code>document.addEventListener('pointerover', (event) =&gt; {
  const link = event.target.closest('.card-swatches a[data-image]');
  if (!link) return;
  const img = link.closest('.product-card').querySelector('.product-card__image');
  if (img &amp;&amp; img.src !== link.dataset.image) {
    img.srcset = '';                       // or rebuild srcset for this colour
    img.src = link.dataset.image;
  }
});</code></pre>

<p>Touch screens have no hover, which is fine: there a tap follows the link to the right colour.</p>
<h2>Mind the cost</h2>
<p>A collection page with 24 cards and 5 swatches each asks Liquid for 120 option values and their variants. Keep the limit low, cache nothing in JavaScript you don't need, and check the page's response time (time to first byte) before and after adding swatches, as Shopify's performance docs suggest for variant-heavy pages.</p>
