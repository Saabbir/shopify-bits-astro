---
title: "The old way, and why it stopped scaling"
part: 2
eyebrow: "Part 2 of 6 · History"
heading: "The old way, and why it stopped scaling"
lede: "Most themes you'll inherit still use the old pattern: load every variant into the page, then let JavaScript work out the rest. It's worth knowing exactly why that breaks."
description: "Most themes you'll inherit still use the old pattern: load every variant into the page, then let JavaScript work out the rest. It's worth knowing exactly why that breaks."
---
<h2>The old pattern</h2>
<p class="file">sections/main-product.liquid (an older theme)</p>

<pre><code>&lt;select name="id" class="hidden"&gt;
  {%- for variant in <mark>product.variants</mark> -%}
    &lt;option value="{{ variant.id }}"&gt;{{ variant.title }}&lt;/option&gt;
  {%- endfor -%}
&lt;/select&gt;

&lt;script type="application/json" id="product-json"&gt;
  {{ <mark>product | json</mark> }}
&lt;/script&gt;</code></pre>

<p>Then JavaScript reads the JSON, finds the variant whose <code>option1</code>, <code>option2</code> and <code>option3</code> match the buttons, and works out which buttons to grey out by looping over every variant.</p>
<p>For a t-shirt with nine variants, that's fine. It was the standard approach for years.</p>
<h2>What changed</h2>
<p>Shopify raised the limit to 2,048 variants per product. Two problems follow:</p>
<ol class="steps">
<li><strong><code>product.variants</code> stops at 250.</strong> Shopify's docs warn that a loop like the hidden select above only goes through the first 250 variants. Variant 251 can't be chosen at all.</li>
<li><strong>It's slow.</strong> Loading every variant, and printing <code>product | json</code>, makes Shopify fetch all of them before the page can start to arrive. Shopify's performance docs call this out as a cause of slow time to first byte on high-variant products.</li>
</ol>
<div class="note"><strong>What's still fine</strong>Shopify's docs note that <code>product.variants.first</code> and <code>product.variants.size &gt; 1</code> still work, because they don't need the whole list. It's the loops over every variant, and dumping the product as JSON, that need replacing.</div>
<h2>The new pattern, in one sentence</h2>
<p>Draw the buttons from the product's <em>options</em>, let Liquid tell you each button's state, and when the shopper picks, ask Shopify for the matching variant with a section request. No full variant list ever reaches the browser.</p>
<div class="tablewrap"><table>
<tr><th></th><th>Old</th><th>New</th></tr>
<tr><td>Buttons drawn from</td><td><code>product.variants</code></td><td><code>product.options_with_values</code></td></tr>
<tr><td>Availability worked out by</td><td>JavaScript, looping over variants</td><td>Liquid: <code>option_value.available</code></td></tr>
<tr><td>Finding the variant</td><td>JavaScript matches option1/2/3</td><td>Shopify, from the <code>option_values</code> URL parameter</td></tr>
<tr><td>Data sent to the browser</td><td>Every variant</td><td>Only the HTML for the current choice</td></tr>
<tr><td>Works past 250 variants</td><td class="bad">No</td><td class="good">Yes</td></tr>
</table></div>
<h2>Audit your theme</h2>
<p>Search the theme for these, and treat each match as something to check:</p>
<ul>
<li><code>product.variants</code> inside a <code>for</code> loop on the product page or in a product card.</li>
<li><code>product | json</code> and <code>product.variants | json</code>.</li>
<li>JavaScript that reads a product JSON blob to find variants.</li>
</ul>
<p>Parts 3 and 4 build the replacement.</p>
