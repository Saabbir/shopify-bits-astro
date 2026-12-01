---
title: "Menus, payments, and the year"
part: 3
eyebrow: "Part 3 of 5 · Content"
heading: "Menus, payments, and the year"
lede: "A link list setting has links on it. Payment icons use payment_type_svg_tag. The year is now, filtered with date."
description: "shop.enabled_payment_types, payment_type_svg_tag, shop.name, and now."
---
<h2>What the footer prints</h2>
<pre><code>{%- assign year = 'now' | date: '%Y' -%}
{%- if section.settings.menu.links.size &gt; 0 -%}
  &lt;nav aria-label="{{ section.settings.menu.title | escape }}"&gt;
    &lt;h2&gt;{{ section.settings.menu.title | escape }}&lt;/h2&gt;
    &lt;ul&gt;
      {%- for link in section.settings.menu.links -%}
        &lt;li&gt;&lt;a href="{{ link.url }}"&gt;{{ link.title | escape }}&lt;/a&gt;&lt;/li&gt;
      {%- endfor -%}
    &lt;/ul&gt;
  &lt;/nav&gt;
{%- endif -%}

{%- if section.settings.show_payments -%}
  &lt;ul&gt;
    {%- for type in shop.enabled_payment_types -%}
      &lt;li&gt;{{ type | payment_type_svg_tag }}&lt;/li&gt;
    {%- endfor -%}
  &lt;/ul&gt;
{%- endif -%}

&lt;p&gt;{{ 'sections.footer.copyright' | t: year: year, shop: shop.name }}&lt;/p&gt;</code></pre>
<p>A <code>link_list</code> setting is the menu. Its links are <code>.links</code>. A blank setting has no links, so the column is skipped. Repeat the same block for <code>menu_2</code>. Format the year before you pass it to <code>t</code>, because a filter after <code>t</code> would format the whole sentence. <code>payment_type_svg_tag</code> returns the SVG Shopify provides for that type. The list is the types the shop has enabled, so a shop that does not take a method does not show its mark.</p>
<p>The market and language controls render in a wrapper you leave empty here, or you render the snippet the Markets series builds. One selector on the page.</p>
<h2>Try it yourself</h2>
<ol class="steps">
<li>Add a payment method in the admin. Its icon should appear without a theme change.</li>
<li>Change the shop name. The copyright should follow.</li>
<li>Confirm the year in the footer matches the current year.</li>
</ol>

