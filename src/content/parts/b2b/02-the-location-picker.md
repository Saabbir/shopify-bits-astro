---
title: "The location picker"
part: 2
eyebrow: "Part 2 of 4 · Location"
heading: "Switching the location they're buying for"
lede: "Payment terms, catalogs and the shipping address all hang off the current location. A customer with two locations needs a way to pick, on every page, before they add to cart."
description: "Payment terms, catalogs and the shipping address all hang off the current location. A customer with two locations needs a way to pick, on every page, before they add to cart."
---
<h2>One link per other location</h2>
<p>Each location has <code>url_to_set_as_current</code>. Following it makes that location current and brings the shopper back to the store. <code>location.current?</code> is true for the one already selected, so the list only offers the others.</p>
<p class="file">snippets/company-location-picker.liquid</p>

<pre><code>{%- if customer.b2b? -%}
  &lt;p&gt;{{ customer.current_location.name | escape }}&lt;/p&gt;
  {%- if customer.company_available_locations.size &gt; 1 -%}
    &lt;ul&gt;
      {%- for location in customer.company_available_locations -%}
        {%- unless location.current? -%}
          &lt;li&gt;&lt;a href="{{ location.url_to_set_as_current }}"&gt;{{ location.name | escape }}&lt;/a&gt;&lt;/li&gt;
        {%- endunless -%}
      {%- endfor -%}
    &lt;/ul&gt;
  {%- endif -%}
{%- endif -%}</code></pre>

<p>Put it in the header, next to the account control, and in the cart. A single-location customer sees the name and no list. The name is escaped because it's merchant data. Any wording around it belongs in a locale file, the same way the Markets series treats every other label.</p>
<h2>What changes when they click</h2>
<p>The page reloads in the new location's context. Prices, quantity rules and which products are visible can all change, because those come from that location's catalog. Anything you stashed in JavaScript (a price, a minimum quantity, a list of handles) is now stale. Read it again from Liquid, the same rule as a market switch in the <a href="../../markets/the-country-and-language-selector/">Markets series</a>.</p>
<div class="note"><strong>The link is the whole mechanism</strong>There is no Ajax endpoint to set the company location. <code>url_to_set_as_current</code> is the supported switch.</div>
