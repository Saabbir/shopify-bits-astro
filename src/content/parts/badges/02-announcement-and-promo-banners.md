---
title: "Announcement and promo banners"
part: 2
eyebrow: "Part 2 of 5 · Banners"
heading: "Announcement and promo banners"
lede: "The strip above the header: \"Free shipping over £50\". It looks trivial, and it's one of the most-seen pieces of the store, so it's worth getting the details right."
description: "The strip above the header: \"Free shipping over £50\". It looks trivial, and it's one of the most-seen pieces of the store, so it's worth getting the details right."
---
<h2>A section in the header group</h2>
<p>Put the announcement bar in the header section group, so merchants can add, reorder or hide it in the theme editor across every page. Give it blocks, one per message:</p>

<pre><code>&lt;div class="announcement" role="region" aria-label="Announcements"&gt;
  {%- for block in section.blocks -%}
    &lt;p class="announcement__item" {{ block.shopify_attributes }}&gt;
      {%- if block.settings.link != blank -%}
        &lt;a href="{{ block.settings.link }}"&gt;{{ block.settings.text }}&lt;/a&gt;
      {%- else -%}
        {{ block.settings.text }}
      {%- endif -%}
    &lt;/p&gt;
  {%- endfor -%}
&lt;/div&gt;</code></pre>

<h2>Rotating messages, carefully</h2>
<p>Several messages often rotate. Anything that moves on its own for more than five seconds needs a way to pause it, under the WCAG accessibility guidelines. So:</p>
<ul>
<li>Add a <strong>pause button</strong>, and pause on hover and on keyboard focus.</li>
<li>Respect <strong><code>prefers-reduced-motion</code></strong>: show the first message, with arrows to see the rest.</li>
<li>Don't put the rotating text in a live region; announcing every rotation is exhausting.</li>
</ul>
<h2>Show it to some people only</h2>
<p>Liquid can tailor the message without JavaScript:</p>

<pre><code>{%- if customer -%}
  Welcome back, {{ customer.first_name }}. Members get free shipping.
{%- elsif localization.country.iso_code == 'US' -%}
  Free US shipping over $75
{%- else -%}
  {{ block.settings.text }}
{%- endif -%}</code></pre>

<p>Country-specific messages pair with the Markets series: the shopper's country and currency are known before the page renders.</p>
<h2>Dismissible banners</h2>
<p>If a promo banner can be closed, remember that for the session, so it doesn't come back on every page:</p>

<pre><code>const KEY = 'promo-dismissed-' + banner.dataset.promoId;   // a new id for each new promo
try { if (sessionStorage.getItem(KEY)) banner.hidden = true; } catch (e) {}
banner.querySelector('[data-dismiss]').addEventListener('click', () =&gt; {
  banner.hidden = true;
  try { sessionStorage.setItem(KEY, '1'); } catch (e) {}
});</code></pre>

<p>Tie the key to the promotion (a setting the merchant changes per campaign), so a new campaign shows even to people who closed the last one. When the banner disappears, the sticky header's height changes; the <code>ResizeObserver</code> from the Menus series takes care of it.</p>
