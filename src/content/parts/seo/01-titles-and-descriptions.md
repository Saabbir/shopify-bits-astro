---
title: "Titles and descriptions"
part: 1
eyebrow: "Part 1 of 5 · The head"
heading: "The title and the description are Liquid objects"
lede: "Search engines read the title and the meta description from the head. Both already exist as Liquid. The theme's job is to print them once, with the shop name and the page number, and not to invent a second pair in JavaScript."
description: "Search engines read the title and the meta description from the head. Both already exist as Liquid. The theme's job is to print them once, with the shop name and the page number, and not to invent a second pair in JavaScript."
---
<h2>What the admin already stores</h2>
<p><code>page_title</code> and <code>page_description</code> are the title and description for the page being rendered: a product, a collection, a page, an article, or the shop on the homepage. Merchants edit them in the admin. A theme that hard-codes a title, or builds one only in JavaScript after load, throws away that field.</p>
<p class="file">layout/theme.liquid</p>

<pre><code>&lt;title&gt;
  {{ page_title | escape -}}
  {%- if current_tags -%}
    {%- assign tag_list = current_tags | join: ', ' -%}
    – {{ 'general.meta.tags' | t: tags: tag_list }}
  {%- endif -%}
  {%- if current_page != 1 %} – {{ 'general.meta.page' | t: page: current_page }}{% endif -%}
  {%- unless page_title contains shop.name %} – {{ shop.name | escape }}{% endunless -%}
&lt;/title&gt;

{%- if page_description -%}
  &lt;meta name="description" content="{{ page_description | escape }}"&gt;
{%- endif -%}</code></pre>

<p><code>current_tags</code> is the older tag-filtered collection URL from the Filtering series. <code>current_page</code> keeps "Page 2" out of a title that would otherwise repeat on every page of a collection. <code>page_description | escape</code> is required: a description with a quote would break the attribute. The <a href="../../security/liquid-doesnt-escape-for-you/">Security series</a> is why.</p>
<div class="note"><strong>One title element</strong>Apps and <code>content_for_header</code> must not be asked to supply a second <code>&lt;title&gt;</code>. If the merchant's title is wrong, the fix is the admin field, not a script that rewrites it after the page has been read.</div>
<p><code>content_for_header</code> still belongs in the head. The Performance series wants the critical bits before it. The title and the description are part of those critical bits: they go above it.</p>
