---
title: "A custom element"
part: 1
eyebrow: "Part 1 of 6 · The element"
heading: "A custom element"
lede: "A custom element is an HTML tag with a class behind it. The browser constructs that class whenever the tag appears, including a copy that arrived from a section render. The tag's name has a hyphen, and the markup stays in the page where the theme's CSS can see it."
description: "A custom element name contains a hyphen. Define it once. Leave the markup in the light DOM so the theme stylesheet and apps can style it."
---
<h2>A name with a hyphen</h2>
<p>The browser only treats a tag as a custom element when the name contains a hyphen. <code>quantity-input</code> is the name the Quantity rules series already prints, and the Section Rendering series names it as the reason a swapped button still works. One class serves every copy.</p>
<p class="file">assets/quantity-input.js</p>

<pre><code>class QuantityInput extends HTMLElement {}

if (!customElements.get('quantity-input')) {
  customElements.define('quantity-input', QuantityInput);
}</code></pre>

<p><code>define</code> throws if that name is already registered. The guard matters when a bundled script is evaluated twice. A customized built-in, such as <code>&lt;button is="quantity-button"&gt;</code>, is not the tool here. Safari does not support it. The element extends <code>HTMLElement</code> and gets its own tag.</p>
<h2>The markup stays in the page</h2>
<p>Children of <code>&lt;quantity-input&gt;</code> are ordinary HTML. The stylesheet from the CSS series reaches them, and so does an app's CSS. <code>attachShadow</code> would put the buttons in a shadow tree. The theme rule <code>quantity-input button</code> would not apply, and an app would not be able to style them either.</p>
<p class="file">assets/base.css</p>

<pre><code>quantity-input { display: inline-flex; align-items: center; gap: 4px; }
quantity-input input { font: inherit; }</code></pre>

<div class="note"><strong>One file, one class</strong>The JavaScript series allows one <code>{% javascript %}</code> tag per file, and <code>define</code> for several elements can share it. A second tag in the same file is a syntax error. The class itself contains no Liquid.</div>
<h2>Try it yourself</h2>
<ol class="steps">
<li>Register <code>quantity-input</code> and put an empty tag on a product section. In the console, <code>document.querySelector('quantity-input')</code> should be an instance of <code>QuantityInput</code>.</li>
<li>Call <code>customElements.define</code> a second time with the same name, without the guard. The console should throw.</li>
<li>Style <code>quantity-input button</code> from <code>base.css</code>. The buttons should pick up the rule. They would not if they lived in a shadow root.</li>
</ol>
