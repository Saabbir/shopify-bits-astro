---
title: "Social previews and a checklist"
part: 5
eyebrow: "Part 5 of 5 · Checklist"
heading: "Social previews, and an SEO checklist"
lede: "The image that shows when a product is pasted into a chat comes from page_image. If the theme doesn't set it, Shopify does. Either way there should be one."
description: "The image that shows when a product is pasted into a chat comes from page_image. If the theme doesn't set it, Shopify does. Either way there should be one."
---
<h2>page_image</h2>
<p><code>page_image</code> is the featured image on a product, a collection and an article, and the social sharing image everywhere else, including pages with no image of their own. Shopify writes <code>og:image</code> and the related width and height tags from it when the theme doesn't. Add your own only when you want a specific crop, and then the automatic ones step aside.</p>
<p class="file">layout/theme.liquid</p>

<pre><code>{%- if page_image -%}
  &lt;meta property="og:image" content="https:{{ page_image | image_url: width: 1200 }}"&gt;
{%- endif -%}</code></pre>

<p><code>image_url</code> returns a protocol-relative URL, so the <code>https:</code> prefix matters for scrapers that won't assume one. Skip the tag when <code>page_image</code> is nil and let the fallback work, rather than pointing at a missing asset.</p>
<h2>Before you ship it</h2>
<ul>
<li><strong>One <code>&lt;title&gt;</code></strong>, from <code>page_title</code>, with the shop name and <code>current_page</code> when it isn't 1.</li>
<li><strong><code>page_description | escape</code></strong> in the meta description, and only when it's present.</li>
<li><strong>One canonical</strong>, <code>href="{{ canonical_url }}"</code>, in the layout and nowhere else.</li>
<li><strong>Title, description and canonical sit above <code>content_for_header</code>.</strong></li>
<li><strong><code>product | structured_data</code> and <code>article | structured_data</code> once each.</strong> No hand-built price JSON, no second product from a quick view.</li>
<li><strong>Review ratings don't become a second Product.</strong> See the Reviews series.</li>
<li><strong><code>hreflang</code> comes from <code>content_for_header</code></strong> on a Markets store. Add a set only after turning the automatic one off.</li>
<li><strong>Social image: yours, or Shopify's, not both fighting.</strong> Check a product and a page with no featured image.</li>
</ul>
<p>That's the series. Next on the path: <a href="../../horizon/why-start-from-horizon-and-the-rules/">Client themes from Figma, on Horizon</a>.</p>
