---
title: "The gallery and the variant's image"
part: 3
eyebrow: "Part 3 of 6 · The gallery"
heading: "The gallery, and the variant's image"
lede: "A gallery is a main view, thumbnails, and a rule for which picture to show when the shopper picks a colour. The rule is where most galleries go wrong."
description: "A gallery is a main view, thumbnails, and a rule for which picture to show when the shopper picks a colour. The rule is where most galleries go wrong."
---
<h2>Main view and thumbnails, linked by ID</h2>
<p class="file">snippets/product-gallery.liquid</p>

<pre><code>&lt;div id="media-{{ section.id }}" class="gallery"&gt;
  &lt;ul class="gallery__main"&gt;
    {%- for media in product.media -%}
      {%- if forloop.first -%}{%- assign loading = 'eager' -%}{%- else -%}{%- assign loading = 'lazy' -%}{%- endif -%}
      &lt;li id="media-{{ section.id }}-{{ media.id }}" data-media-id="{{ media.id }}"&gt;
        {%- render 'media-item', media: media, sizes: '(min-width: 990px) 55vw, 100vw', loading: loading -%}
      &lt;/li&gt;
    {%- endfor -%}
  &lt;/ul&gt;

  &lt;ul class="gallery__thumbs"&gt;
    {%- for media in product.media -%}
      &lt;li&gt;
        &lt;button type="button" data-thumbnail-id="{{ media.id }}" aria-label="Show image {{ forloop.index }} of {{ product.media.size }}"&gt;
          {{ media.preview_image | image_url: width: 160 | image_tag: alt: '' }}
        &lt;/button&gt;
      &lt;/li&gt;
    {%- endfor -%}
  &lt;/ul&gt;
&lt;/div&gt;</code></pre>

<p>Each thumbnail's <code>data-thumbnail-id</code> matches a main item's <code>data-media-id</code>, the pairing Shopify's media guide uses. Clicking a thumbnail scrolls that item into view. Thumbnails get empty alt text because the button's label already says what it does.</p>
<h2>The variant's image</h2>
<p>Each variant can have one media attached: <code>variant.featured_media</code>. When the shopper picks Sand, the gallery should show the sand photo. Two common approaches:</p>
<div class="tablewrap"><table>
<tr><th>Approach</th><th>How</th><th>Good for</th></tr>
<tr><td>Move to it</td><td>Scroll the main view to <code>variant.featured_media</code></td><td>Galleries with a few photos per colour, all shown</td></tr>
<tr><td>Put it first</td><td>Render the variant's media first, then the rest (the Variant switcher series, later on the path, does this)</td><td>Section-rendered galleries; simplest</td></tr>
</table></div>

<pre><code>// After a variant switch, the new HTML tells us the variant's media
const mediaId = newPage.querySelector('[data-featured-media-id]')?.dataset.featuredMediaId;
document.getElementById(`media-${sectionId}-${mediaId}`)?.scrollIntoView({ block: 'nearest', inline: 'start' });</code></pre>

<h2>"Only show this colour's photos"</h2>
<p>Clients often want the gallery filtered: pick Sand, see only sand photos. Shopify links just <em>one</em> media to each variant, so there's no built-in "these five photos are Sand". Themes use a convention instead, most often the alt text:</p>

<pre><code>{%- assign colour = product.selected_or_first_available_variant.option1 -%}
{%- for media in product.media -%}
  {%- if media.alt == colour or media.alt == blank -%}
    {%- render 'media-item', media: media -%}
  {%- endif -%}
{%- endfor -%}</code></pre>

<p>It works, but it's fragile: it depends on the merchant typing alt text exactly, and it steals the alt text from its real job of describing the image. If you use it, document it for the merchant, and prefer a dedicated metafield on each media item or on the variant if the store can manage it.</p>
