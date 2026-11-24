---
title: "In-store pickup"
part: 3
eyebrow: "Part 3 of 4 · Pickup"
heading: "In-store pickup availability"
lede: "\"Pickup available at King Street. Usually ready in 2 hours.\" Shopify knows stock per location; the theme shows it under the buy button and updates it with each variant."
description: "\"Pickup available at King Street. Usually ready in 2 hours.\" Shopify knows stock per location; the theme shows it under the buy button and updates it with each variant."
---
<h2>The <code>store_availability</code> object</h2>
<div class="tablewrap"><table>
<tr><th>Property</th><th>What it holds</th></tr>
<tr><td><code>available</code></td><td>Whether this location has the variant in stock</td></tr>
<tr><td><code>pick_up_enabled</code></td><td>Whether this location offers local pickup</td></tr>
<tr><td><code>pick_up_time</code></td><td>How long pickup orders take, as set in the admin</td></tr>
<tr><td><code>location</code></td><td>The location: name, address and so on</td></tr>
</table></div>
<p>Two details from Shopify's docs shape the code:</p>
<ul>
<li><strong><code>variant.store_availabilities</code> is only filled in for the selected or first available variant.</strong> You can't loop over all variants' pickup stock on one page; you render it for the current one.</li>
<li><strong>A location in the list may not offer pickup.</strong> Check <code>pick_up_enabled</code> before showing it.</li>
</ul>
<h2>A small section</h2>
<p class="file">sections/pickup-availability.liquid</p>

<pre><code>{%- assign v = product.selected_or_first_available_variant -%}
{%- assign spots = v.store_availabilities | where: 'pick_up_enabled', true -%}

&lt;div class="pickup"&gt;
  {%- if spots.size &gt; 0 -%}
    {%- assign first = spots.first -%}
    {%- if first.available -%}
      &lt;p&gt;Pickup available at &lt;strong&gt;{{ first.location.name }}&lt;/strong&gt;. {{ first.pick_up_time }}&lt;/p&gt;
    {%- else -%}
      &lt;p&gt;Pickup currently unavailable at &lt;strong&gt;{{ first.location.name }}&lt;/strong&gt;.&lt;/p&gt;
    {%- endif -%}

    {%- if spots.size &gt; 1 -%}
      &lt;details&gt;
        &lt;summary&gt;Check other stores&lt;/summary&gt;
        &lt;ul&gt;
          {%- for spot in spots -%}
            &lt;li&gt;
              &lt;strong&gt;{{ spot.location.name }}&lt;/strong&gt;:
              {% if spot.available %}{{ spot.pick_up_time }}{% else %}unavailable{% endif %}
              &lt;address&gt;{{ spot.location.address | format_address }}&lt;/address&gt;
            &lt;/li&gt;
          {%- endfor -%}
        &lt;/ul&gt;
      &lt;/details&gt;
    {%- endif -%}
  {%- endif -%}
&lt;/div&gt;</code></pre>

<p>No pickup locations, no output: stores without pickup don't get an empty box.</p>
<h2>Render it for the chosen variant</h2>
<p>This is a static section, so it can be requested on its own for any variant, the Section Rendering way:</p>

<pre><code>/products/linen-overshirt?<mark>variant=41234567890123&amp;section_id=pickup-availability</mark></code></pre>

<pre><code>async function refreshPickup(productUrl, variantId) {
  const box = document.getElementById('pickup-box');
  const response = await fetch(`${productUrl}?variant=${variantId}&amp;section_id=pickup-availability`);
  if (!response.ok) { box.innerHTML = ''; return; }
  const page = new DOMParser().parseFromString(await response.text(), 'text/html');
  box.replaceChildren(...page.querySelector('.pickup').childNodes);
}</code></pre>

<p>Call it after each variant switch with the new variant ID, or include the pickup markup in the product section itself so the picker's swap covers it. Dawn uses its own variant URL for the same request; the product URL with <code>variant=</code> works the same way and needs nothing new.</p>
<p>Since it isn't needed for the first paint, many themes fetch it after load rather than rendering it into the page, which keeps the product page's first response fast.</p>
