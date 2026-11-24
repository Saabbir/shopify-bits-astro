---
title: "The mega menu"
part: 3
eyebrow: "Part 3 of 5 · Mega menu"
heading: "The mega menu, with images and promos"
lede: "A mega menu is the same nested menu laid out in columns, plus pictures: a collection image beside its link, or a promo tile in the corner. The menu stays the merchant's single source of truth."
description: "A mega menu is the same nested menu laid out in columns, plus pictures: a collection image beside its link, or a promo tile in the corner. The menu stays the merchant's single source of truth."
---
<h2>Columns from the third level</h2>
<p>Shopify menus nest: Shop › Clothing › Shirts. In a mega menu, each second-level link becomes a column heading and its children become the column's links.</p>

<pre><code>{%- if link.levels == 2 -%}
  &lt;div class="mega" id="mega-{{ forloop.index }}"&gt;
    {%- for column in link.links -%}
      &lt;div class="mega__column"&gt;
        &lt;a class="mega__heading" href="{{ column.url }}"&gt;{{ column.title }}&lt;/a&gt;
        &lt;ul&gt;
          {%- for child in column.links -%}
            &lt;li&gt;&lt;a href="{{ child.url }}"&gt;{{ child.title }}&lt;/a&gt;&lt;/li&gt;
          {%- endfor -%}
        &lt;/ul&gt;
      &lt;/div&gt;
    {%- endfor -%}
  &lt;/div&gt;
{%- endif -%}</code></pre>

<p><code>link.levels</code> decides the layout: 2 means "has grandchildren", so it gets columns; 1 gets a simple dropdown from Part 2.</p>
<h2>Images from the link's own object</h2>
<p>A link to a collection knows its collection: <code>link.object</code>. So the image comes from the collection itself, not from a separate setting the merchant has to keep in step.</p>

<pre><code>{%- if column.type == 'collection_link' and column.object.featured_image -%}
  {{ column.object.featured_image | image_url: width: 400 | image_tag: loading: 'lazy', sizes: '200px', alt: '' }}
{%- endif -%}</code></pre>

<p>The image is decorative (the link text says where it goes), so it gets empty alt text. And it's lazy: a mega menu's images shouldn't load until someone opens it.</p>
<h2>Promo tiles, placed by the merchant</h2>
<p>For "New season, 20% off" in the corner of the Clothing menu, use header section <strong>blocks</strong>. Each promo block has an image, a link, and the title of the top-level menu item it belongs to:</p>

<pre><code>{
  "type": "menu_promo", "name": "Menu promo",
  "settings": [
    { "type": "text", "id": "menu_item", "label": "Show under menu item", "info": "Exactly as it appears, e.g. Clothing" },
    { "type": "image_picker", "id": "image", "label": "Image" },
    { "type": "text", "id": "heading", "label": "Heading" },
    { "type": "url", "id": "link", "label": "Link" }
  ]
}</code></pre>

<pre><code>{%- for block in section.blocks -%}
  {%- if block.type == 'menu_promo' and block.settings.menu_item == link.title -%}
    &lt;a class="mega__promo" href="{{ block.settings.link }}" {{ block.shopify_attributes }}&gt;
      {{ block.settings.image | image_url: width: 600 | image_tag: loading: 'lazy', sizes: '300px' }}
      &lt;span&gt;{{ block.settings.heading }}&lt;/span&gt;
    &lt;/a&gt;
  {%- endif -%}
{%- endfor -%}</code></pre>

<p>Matching by title is simple for merchants. Its weak spot is renaming: if "Clothing" becomes "Apparel", the promo disappears until the block is updated. Say so in the setting's <code>info</code>.</p>
<div class="note"><strong>Keep it reachable</strong>Everything in a mega menu must be reachable by Tab in reading order, and Esc must close it. Columns are just lists; promo tiles are just links. No hover-only content.</div>
