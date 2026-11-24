---
title: "Promo tiles, press, and a checklist"
part: 5
eyebrow: "Part 5 of 5 · Promo content"
heading: "Promo tiles and press coverage, and a checklist"
lede: "A promo tile in the product grid and a row of \"As seen in\" logos are both content the merchant changes often. Metaobjects and blocks keep them out of the code."
description: "A promo tile in the product grid and a row of \"As seen in\" logos are both content the merchant changes often. Metaobjects and blocks keep them out of the code."
---
<h2>A promo tile inside the product grid</h2>
<p>"Shop the sale" as the fifth tile in a collection grid. Add it as a block on the collection section, with a position setting:</p>

<pre><code>{%- assign promo = section.blocks | where: 'type', 'grid_promo' | first -%}
{%- for product in collection.products -%}
  {%- if promo and forloop.index == promo.settings.position -%}
    &lt;li class="grid__item grid__item--promo" {{ promo.shopify_attributes }}&gt;
      &lt;a href="{{ promo.settings.link }}"&gt;
        {{ promo.settings.image | image_url: width: 600 | image_tag: loading: 'lazy', sizes: card_sizes }}
        &lt;span&gt;{{ promo.settings.heading }}&lt;/span&gt;
      &lt;/a&gt;
    &lt;/li&gt;
  {%- endif -%}
  &lt;li class="grid__item"&gt;{%- render 'product-card', product: product -%}&lt;/li&gt;
{%- endfor -%}</code></pre>

<p>Only on page 1 (check <code>paginate.current_page == 1</code>), or "Load more" from the Pagination series will add a promo to every page. And count it when announcing "Showing 24 products".</p>
<h2>Press coverage from metaobjects</h2>
<p>A metaobject <strong>Press mention</strong> with <code>outlet</code>, <code>logo</code>, <code>quote</code> and <code>url</code>. Real quotes from real articles, entered by the merchant:</p>

<pre><code>&lt;ul class="press" role="list"&gt;
  {%- for mention in metaobjects.press_mention.values limit: 6 -%}
    &lt;li&gt;
      &lt;figure&gt;
        {{ mention.logo.value | image_url: width: 240 | image_tag: alt: mention.outlet.value, loading: 'lazy' }}
        &lt;blockquote cite="{{ mention.url.value }}"&gt;{{ mention.quote.value }}&lt;/blockquote&gt;
        &lt;figcaption&gt;&lt;a href="{{ mention.url.value }}"&gt;Read in {{ mention.outlet.value }}&lt;/a&gt;&lt;/figcaption&gt;
      &lt;/figure&gt;
    &lt;/li&gt;
  {%- endfor -%}
&lt;/ul&gt;</code></pre>

<p>The logo's alt text is the outlet's name: the logo <em>is</em> the information. Link to the real article, so the claim can be checked.</p>
<h2>Testing it properly</h2>
<ol class="steps">
<li>A product on sale with one price, and one with varying prices: "−20%" and "Sale".</li>
<li>A sold-out product on sale: "Sold out" only.</li>
<li>Set the custom badge metafield: it appears on the card and the product page.</li>
<li>Announcement bar: pause works; with reduced motion on, nothing rotates.</li>
<li>Popup: not on first load, not on the cart page, not again after closing.</li>
<li>Countdown: correct in two different time zones; disappears at zero; matches the discount end in the admin.</li>
<li>Promo tile: only on page 1 of the collection.</li>
</ol>
<h2>Your checklist for next time</h2>
<ul>
<li><strong>Badges come from data</strong>: compare-at price, availability, publish date, a metafield.</li>
<li><strong>Percentages only when true for every variant.</strong></li>
<li><strong>Rotating banners can be paused</strong>, and stop for reduced motion.</li>
<li><strong>Popups wait, appear once, and stay off the buying flow.</strong></li>
<li><strong>Countdowns use a real end time with a time zone</strong>, hide at zero, and match the real discount.</li>
<li><strong>Promo tiles on page 1 only.</strong></li>
<li><strong>Press quotes are real and linked.</strong> Never invent testimonials.</li>
</ul>
<p>That's the series. Next on the path: <a href="../../forms/the-contact-form/">Forms and theme UI patterns</a>.</p>
