---
title: "Product badges"
part: 1
eyebrow: "Part 1 of 5 · Badges"
heading: "Product badges"
lede: "\"Sale\", \"−20%\", \"New\", \"Sold out\", \"Limited edition\". Each badge needs a rule for when it shows, and the rule should come from product data, never from someone remembering to add it."
description: "\"Sale\", \"−20%\", \"New\", \"Sold out\", \"Limited edition\". Each badge needs a rule for when it shows, and the rule should come from product data, never from someone remembering to add it."
---
<h2>Four sources, one snippet</h2>
<p class="file">snippets/product-badges.liquid</p>

<pre><code>{%- liquid
  assign v = product.selected_or_first_available_variant
  assign on_sale = false
  if product.compare_at_price &gt; product.price
    assign on_sale = true
    assign percent = product.compare_at_price | minus: product.price | times: 100.0 | divided_by: product.compare_at_price | round
  endif
-%}
&lt;ul class="badges" role="list"&gt;
  {%- if product.available == false -%}
    &lt;li class="badge badge--soldout"&gt;Sold out&lt;/li&gt;
  {%- elsif on_sale -%}
    &lt;li class="badge badge--sale"&gt;
      {%- if product.price_varies -%}Sale{%- else -%}−{{ percent }}%{%- endif -%}
    &lt;/li&gt;
  {%- endif -%}

  {%- if product.metafields.custom.badge != blank -%}
    &lt;li class="badge"&gt;{{ product.metafields.custom.badge.value }}&lt;/li&gt;
  {%- endif -%}
&lt;/ul&gt;</code></pre>

<p>The rules behind it:</p>
<ul>
<li><strong>Sold out beats sale.</strong> A discount on something you can't buy is noise.</li>
<li><strong>Only show a percentage when it's true for every variant.</strong> If prices vary, "−20%" may only apply to one size, so say "Sale".</li>
<li><strong>Custom badges from a metafield</strong> (<code>custom.badge</code>, single line text), so merchants write "Limited edition" on the product instead of asking a developer.</li>
</ul>
<h2>"New", worked out properly</h2>
<p>Add this inside the list. Liquid's <code>date</code> filter turns dates into numbers with <code>'%s'</code> (seconds since 1970), so you can subtract:</p>

<pre><code>{%- assign now_s = 'now' | date: '%s' | plus: 0 -%}
{%- assign published_s = product.published_at | date: '%s' | plus: 0 -%}
{%- assign age_days = now_s | minus: published_s | divided_by: 86400 -%}
{%- if age_days &lt; section.settings.new_badge_days -%}&lt;li class="badge"&gt;New&lt;/li&gt;{%- endif -%}</code></pre>

<p>The <code>plus: 0</code> turns the text into a number. "Now" is when the page was rendered, which is fine for a badge measured in days.</p>
<h2>Tags as a fallback</h2>
<p>Older stores often use tags like <code>badge:Bestseller</code>. You can support them alongside the metafield:</p>

<pre><code>{%- for tag in product.tags -%}
  {%- if tag contains 'badge:' -%}&lt;li class="badge"&gt;{{ tag | remove_first: 'badge:' }}&lt;/li&gt;{%- endif -%}
{%- endfor -%}</code></pre>

<p>But tags are free text with no definition, so a metafield is the better home for new work.</p>
<div class="note"><strong>Badges need words</strong>A red dot means nothing to a screen reader. Keep badge text real text, and keep the list short: three badges on a card is already shouting.</div>
