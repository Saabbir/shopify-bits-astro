---
title: "One section, on demand"
part: 1
eyebrow: "Part 1 of 6 · The basics"
heading: "One section, on demand"
lede: "Every page of a Shopify theme is built from sections. The Section Rendering API lets you ask for just one of them, from any page, and get back only its HTML."
description: "Every page of a Shopify theme is built from sections. The Section Rendering API lets you ask for just one of them, from any page, and get back only its HTML."
---
<h2>Add one parameter to any URL</h2>
<p>You've already met this twice. Predictive search in the Search series asked for <code>/search?…&amp;section_id=predictive-search</code>, and the cart drawer in the Cart series asked for <code>sections=cart-drawer</code>. Both were the same feature. Here it is on its own:</p>

<pre><code>https://your-store.com/?section_id=<mark>cart-icon-bubble</mark></code></pre>

<p>Open that on a store running Dawn and you won't get the home page. You'll get a tiny scrap of HTML: just the cart count bubble from the header, and nothing else.</p>

<pre><code>&lt;div id="shopify-section-cart-icon-bubble" class="shopify-section"&gt;
  &lt;div class="cart-count-bubble"&gt;&lt;span aria-hidden="true"&gt;3&lt;/span&gt;…&lt;/div&gt;
&lt;/div&gt;</code></pre>

<p>Shopify always wraps the section in a <code>&lt;div id="shopify-section-…" class="shopify-section"&gt;</code>, the same wrapper it uses on a normal page. That's handy: the wrapper tells you which section you got.</p>
<h2>Same Liquid, less of it</h2>
<div class="note"><strong>The one idea to hold on to</strong>Shopify doesn't run some special "API version" of your section. It loads the page you asked for, with all its normal data, runs the section's Liquid exactly as it would on that page, and sends back only that section.</div>
<div class="flow">
<div class="step"><b>1. Request</b>A page URL plus <code>section_id</code>.</div>
<div class="arrow">→</div>
<div class="step"><b>2. Load the page's data</b>The product, the collection, the cart, the search results.</div>
<div class="arrow">→</div>
<div class="step"><b>3. Render one section</b>Only that section's Liquid runs.</div>
<div class="arrow">→</div>
<div class="step"><b>4. Return HTML</b>Wrapped in the usual section div.</div>
</div>
<p>That's why the theme never has to rebuild markup in JavaScript. The HTML that arrives is exactly what the page would have shown, with the shop's money formatting, translations and badges.</p>
<h2>Any section file works</h2>
<p>A section doesn't have to be placed on a page to be rendered this way. Any file in your theme's <code>sections/</code> folder can be requested by its file name. Dawn's <code>sections/cart-icon-bubble.liquid</code> and <code>sections/predictive-search.liquid</code> exist <em>only</em> to be requested like this; they never appear in the theme editor.</p>
<p>One limit to know straight away: you can't send section settings in the request. A section placed on a template uses that template's saved settings. A file that isn't placed anywhere uses its schema defaults.</p>
<h3>The three things worth remembering</h3>
<div class="tablewrap"><table>
<tr><th>Part of the URL</th><th>What it decides</th></tr>
<tr><td>The path, like <code>/products/linen-overshirt</code></td><td>Which page's data the section sees (Part 3)</td></tr>
<tr><td><code>section_id</code> or <code>sections</code></td><td>Which section, or sections, to render (Part 2)</td></tr>
<tr><td>Other parameters, like <code>q</code>, <code>page</code> or <code>variant</code></td><td>Still apply, exactly as on the normal page</td></tr>
</table></div>
<h2>Try it yourself</h2>
<ol class="steps">
<li>On a store running Dawn, add something to the cart.</li>
<li>Open <code>/?section_id=cart-icon-bubble</code>. You'll see the count bubble's HTML on its own.</li>
<li>Open <code>/?section_id=does-not-exist</code>. Shopify answers <code>404</code>.</li>
<li>Open <code>/search?q=shirt&amp;section_id=predictive-search</code>. The same predictive search HTML a dropdown would show.</li>
</ol>
<p>In Part 2 we'll ask for several sections at once, and deal with the awkward question of section IDs.</p>
