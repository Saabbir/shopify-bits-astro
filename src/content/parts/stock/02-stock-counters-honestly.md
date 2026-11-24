---
title: "Stock counters, honestly"
part: 2
eyebrow: "Part 2 of 4 · Stock messages"
heading: "Stock counters, honestly"
lede: "\"Only 2 left\" helps a shopper decide. \"Only 2 left\" on every product, forever, is a lie customers notice. Here's a stock message that's always true."
description: "\"Only 2 left\" helps a shopper decide. \"Only 2 left\" on every product, forever, is a lie customers notice. Here's a stock message that's always true."
---
<h2>One snippet, four messages</h2>
<p class="file">snippets/stock-message.liquid</p>

<pre><code>{%- liquid
  assign v = product.selected_or_first_available_variant
  assign threshold = section.settings.low_stock_threshold | default: 5
  assign tracked = false
  if v.inventory_management != blank
    assign tracked = true
  endif
-%}

&lt;p id="stock-{{ section.id }}" class="stock"&gt;
  {%- if v == blank -%}
    {%- comment -%} No such combination: the buy button already says "Unavailable" {%- endcomment -%}
  {%- elsif v.available == false -%}
    &lt;span class="stock--out"&gt;Sold out&lt;/span&gt;
    {%- if v.incoming and v.next_incoming_date -%} · Back around {{ v.next_incoming_date | date: '%B %-d' }}{%- endif -%}
  {%- elsif tracked and v.inventory_quantity &lt;= 0 and v.inventory_policy == 'continue' -%}
    &lt;span class="stock--backorder"&gt;Available to order&lt;/span&gt; · ships when back in stock
  {%- elsif tracked and v.inventory_quantity &lt;= threshold -%}
    &lt;span class="stock--low"&gt;Only {{ v.inventory_quantity }} left&lt;/span&gt;
  {%- else -%}
    &lt;span class="stock--in"&gt;In stock&lt;/span&gt;
  {%- endif -%}
&lt;/p&gt;</code></pre>

<ul>
<li><strong>The threshold is a section setting.</strong> A shop selling handmade pieces might want 2; a big catalogue, 10.</li>
<li><strong>Backorders get their own message.</strong> "In stock" for something that ships in six weeks is the fastest route to refund requests.</li>
<li><strong>Incoming dates only when Shopify has one.</strong> Never guess.</li>
<li><strong>The <code>id</code> includes the section ID</strong>, so the variant picker can swap it with the price.</li>
</ul>
<h2>Should you show the number at all?</h2>
<p>An exact count tells competitors your stock levels, and "47 left" isn't useful to anyone. Showing the number only below the threshold, as above, is the usual compromise. Some merchants prefer words only ("Low stock") for the same reason.</p>
<h2>Make it a dynamic message</h2>
<p>Stock text is something people listen for. Give the element <code>aria-live="polite"</code> so a screen-reader user hears "Only 2 left" when they change size, not just a silent update. If it's swapped as part of a bigger block, put the live region on an element that stays on the page and copy the text into it.</p>
<div class="note"><strong>Never fake it</strong>Random "12 people are viewing this" counters and stock numbers that never go down are dark patterns, and in some places they're illegal under consumer protection rules. Every number on the page should come from Shopify.</div>
