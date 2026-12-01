---
title: "What stays in Liquid"
part: 1
eyebrow: "Part 1 of 6 · The split"
heading: "What stays in Liquid"
lede: "The first thing a shopper sees is already HTML. JavaScript is for what changes after they act. A theme that fetches the price on load is asking the network for a number the page already printed."
description: "The first render of price, title, availability, and translation is Liquid. JavaScript updates the page after a click, a submit, or a section re-render."
---
<h2>The page is finished before the script runs</h2>
<p>Title, price, sold-out state, translated labels, and the image are Liquid. They are in the response, so they are on screen with no script. The HTML series and the Liquid series are that first render. This series is the change that comes after it.</p>
<p class="file">sections/main-product.liquid</p>

<pre><code>&lt;p data-price&gt;{{ product.selected_or_first_available_variant.price | money }}&lt;/p&gt;
&lt;button type="submit" {% unless product.available %}disabled{% endunless %}&gt;
  {{ 'products.product.add_to_cart' | t }}
&lt;/button&gt;</code></pre>

<p>A variant click may replace that price. The replacement is still HTML from Liquid, fetched again for the variant the shopper chose. The Section Rendering series is that second request. Formatting the cents in JavaScript means reimplementing <code>money</code>, including the shop's format and the market's currency. Let Liquid print it.</p>
<div class="note"><strong>A script that hides the price until it runs</strong>is a blank product page for anyone whose script is slow, blocked, or still downloading. The price is visible in the HTML. The script changes it later, and until that change the first price is the right one to show.</div>
<h2>What the script is allowed to own</h2>
<div class="tablewrap"><table>
<tr><th>Liquid</th><th>JavaScript</th></tr>
<tr><td>The first price, title, and stock message</td><td>Swapping that HTML after a variant click</td></tr>
<tr><td>The cart count in the header</td><td>Updating it after <code>cart/add.js</code>, without a reload</td></tr>
<tr><td>The translated label, from <code>t</code></td><td>Reading that label. A second dictionary in the script drifts from the locale file</td></tr>
<tr><td>Whether a button starts disabled</td><td>Disabling it while a request is in flight, then restoring what Liquid rendered</td></tr>
</table></div>
<h2>Try it yourself</h2>
<ol class="steps">
<li>Open a product page with JavaScript disabled. The title, the price, and the add-to-cart button should still be there, and the form should still submit.</li>
<li>Find a script that builds the price string from <code>product.price</code> divided by 100. Replace that string with the HTML Liquid already rendered.</li>
<li>Search the theme's JavaScript for a hard-coded "Add to cart". That string belongs in a locale file, printed by Liquid.</li>
</ol>
