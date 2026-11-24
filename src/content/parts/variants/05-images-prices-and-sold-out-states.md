---
title: "Images, prices and sold-out states"
part: 5
eyebrow: "Part 5 of 6 · The rest of the page"
heading: "Images, prices and sold-out states"
lede: "The picker is only half the switch. The shopper expects the photo, the price and the button to follow their choice, and to be told clearly when the choice can't be bought."
description: "The picker is only half the switch. The shopper expects the photo, the price and the button to follow their choice, and to be told clearly when the choice can't be bought."
---
<h2>The right image</h2>
<p>Each variant can have a featured image or video: <code>variant.featured_media</code>. The simplest approach puts it first in the gallery:</p>
<p class="file">snippets/product-media.liquid</p>

<pre><code>{%- assign variant = product.selected_or_first_available_variant -%}
{%- assign lead = variant.featured_media | default: product.featured_media -%}

&lt;div id="media-{{ section.id }}"&gt;
  {%- render 'media-item', media: lead, loading: 'eager' -%}
  {%- for media in product.media -%}
    {%- if media.id == lead.id -%}{%- continue -%}{%- endif -%}
    {%- render 'media-item', media: media, loading: 'lazy' -%}
  {%- endfor -%}
&lt;/div&gt;</code></pre>

<p>Because the gallery is part of the section response from Part 4, the swap brings the new order with it. If your gallery is a slider, you may prefer to keep it and just scroll to the variant's slide; either way, the information comes from Liquid.</p>
<h2>The price</h2>

<pre><code>&lt;div id="price-{{ section.id }}"&gt;
  {%- if variant.compare_at_price &gt; variant.price -%}
    &lt;s&gt;{{ variant.compare_at_price | money }}&lt;/s&gt;
  {%- endif -%}
  {{ variant.price | money }}
&lt;/div&gt;</code></pre>

<p>If the product sells on selling plans, show the selected allocation's price instead; the Selling plans series, later on the path, covers how. Because Shopify renders the price, it's always in the shopper's currency and format.</p>
<h2>Sold out, unavailable, and the difference</h2>
<div class="tablewrap"><table>
<tr><th>Situation</th><th>Liquid tells you</th><th>Show</th></tr>
<tr><td>Variant exists, in stock</td><td><code>variant.available</code> is <code>true</code></td><td>Add to cart</td></tr>
<tr><td>Variant exists, sold out</td><td><code>variant.available</code> is <code>false</code></td><td>Sold out (and maybe "notify me")</td></tr>
<tr><td>No such combination</td><td><code>variant</code> is <code>nil</code></td><td>Unavailable; suggest changing another option</td></tr>
</table></div>
<p>"Sold out" means try later. "Unavailable" means pick something else. Using one word for both confuses shoppers.</p>
<h2>First load and deep links</h2>
<p>On first load, <code>product.selected_or_first_available_variant</code> is the variant in the URL (<code>?variant=</code>) if there is one, otherwise the first one in stock. Since the picker, price and buttons are all drawn from it, deep links from ads and emails work with no JavaScript at all.</p>
<p>And because Part 4 keeps <code>?variant=</code> in the address bar, a shopper who copies the link shares exactly what they were looking at.</p>
