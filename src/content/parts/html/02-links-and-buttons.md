---
title: "Links and buttons"
part: 2
eyebrow: "Part 2 of 6 · Controls"
heading: "Links and buttons"
lede: "A link goes somewhere. A button does something on this page. Theme code gets this wrong in one direction over and over: an add-to-cart control built as a link, and a menu item built as a button."
description: "Use a link to go somewhere and a button to act on this page. A button inside a link is invalid, and a button's default type is submit."
---
<h2>Pick the element from the job</h2>
<div class="tablewrap"><table>
<tr><th>Element</th><th>The job</th></tr>
<tr><td><code>&lt;a href&gt;</code></td><td>A menu item, a product card, "View all", anything with a URL</td></tr>
<tr><td><code>&lt;button type="submit"&gt;</code></td><td>Add to cart, send a contact form, apply a discount code</td></tr>
<tr><td><code>&lt;button type="button"&gt;</code></td><td>Open a menu, open a dialog, pick a variant, move a slide</td></tr>
</table></div>
<p>A button with no <code>type</code> is <code>submit</code>. Inside a product form, a "next image" button with no type adds the product to the cart. Set the type on every button.</p>
<p class="file">sections/header.liquid</p>

<pre><code>&lt;a href="{{ link.url }}"&gt;{{ link.title }}&lt;/a&gt;

&lt;button type="button" aria-expanded="false" aria-controls="Menu-{{ section.id }}"&gt;
  {{ 'general.menu' | t }}
&lt;/button&gt;</code></pre>

<p class="file">sections/main-product.liquid</p>

<pre><code>&lt;button type="submit" name="add"&gt;{{ 'products.product.add_to_cart' | t }}&lt;/button&gt;</code></pre>

<p>Styling does not change the job. A link can look like a filled button and it is still a link: middle-click opens it in a new tab, and the status bar shows where it goes. A button styled as text is still a button.</p>
<h2>A button cannot live inside a link</h2>
<p>A product card that wraps everything in one <code>&lt;a&gt;</code>, then puts "Choose size" inside that link, is invalid. The browser will repair it in a way you did not write. Split them. The link owns the image and the title. The button is a sibling.</p>

<pre><code>&lt;div class="card"&gt;
  &lt;a href="{{ product.url }}"&gt;
    {{ product.featured_image | image_tag }}
    &lt;h3&gt;{{ product.title }}&lt;/h3&gt;
  &lt;/a&gt;
  &lt;button type="button"&gt;{{ 'products.product.choose_size' | t }}&lt;/button&gt;
&lt;/div&gt;</code></pre>

<p>The same rule covers a button inside a button, and a link inside a link. The Menus series builds the header with this split. Quick buy, later, is the button in that card.</p>
<h2>Try it yourself</h2>
<ol class="steps">
<li>In the theme, find every <code>&lt;button</code> that has no <code>type</code>. Inside a form, give the ones that should not submit <code>type="button"</code>.</li>
<li>Find an add-to-cart control built as <code>&lt;a href="#"&gt;</code> or <code>&lt;a href="/cart/add"&gt;</code>. Make it a submit button in the product form.</li>
<li>On a product card, confirm the quick-add button is not nested inside the card's link. The browser's element inspector will show the repaired tree if it is.</li>
</ol>
