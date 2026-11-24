---
title: "Markets, from the theme's side"
part: 1
eyebrow: "Part 1 of 6 · The basics"
heading: "Markets, from the theme's side"
lede: "A store can sell to many countries in many languages and currencies. Most of that is set up by the merchant in Markets; the theme's job is to show the right words and prices, and let shoppers switch."
description: "A store can sell to many countries in many languages and currencies. Most of that is set up by the merchant in Markets; the theme's job is to show the right words and prices, and let shoppers switch."
---
<h2>What a market is</h2>
<p>A market is a group of countries the merchant sells to in the same way: same currency, same languages, same domain or subfolder. "United Kingdom" might be one market; "EU" another, with euros and five languages.</p>
<div class="tablewrap"><table>
<tr><th>Set by the merchant</th><th>The theme sees</th></tr>
<tr><td>Which countries are in each market</td><td><code>localization.country</code>, <code>localization.available_countries</code></td></tr>
<tr><td>Each market's currency and prices</td><td>Every <code>| money</code> output, in the shopper's currency</td></tr>
<tr><td>Each market's languages</td><td><code>localization.language</code>, <code>localization.available_languages</code>, and the locale file in use</td></tr>
<tr><td>Each market's URL: domain or subfolder</td><td><code>window.Shopify.routes.root</code>, <code>request.locale</code>, every Liquid URL</td></tr>
</table></div>
<h2>The theme mostly just has to not break it</h2>
<p>If the theme already follows the habits from earlier series, most of the work is done:</p>
<ul>
<li><strong>Prices through <code>| money</code></strong>, never formatted in JavaScript (Cart and Ajax API series). Shopify converts and formats for the shopper's currency.</li>
<li><strong>Locale-aware URLs</strong> from <code>window.Shopify.routes.root</code> and Liquid's <code>routes</code>, so <code>/fr/</code> shoppers stay in French.</li>
<li><strong>No hard-coded words</strong> in templates or JavaScript: every label comes from a locale file (Part 3).</li>
<li><strong>Layouts that flip</strong> for right-to-left languages (Part 5).</li>
</ul>
<h2>Try it yourself</h2>
<ol class="steps">
<li>On a store with several markets, print <code>{{ localization.country.iso_code }}</code>, <code>{{ localization.country.currency.iso_code }}</code> and <code>{{ localization.language.iso_code }}</code>.</li>
<li>Switch country with the store's selector. All three change, and every price on the page changes currency.</li>
<li>Open <code>/cart.js</code>: its <code>currency</code> matches.</li>
</ol>
<p>Checkout then sets the final prices and availability from the shipping address the shopper chooses, so the storefront's job is a good preview, not the final word.</p>
