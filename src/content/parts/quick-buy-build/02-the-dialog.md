---
title: "The dialog that loads a section"
part: 2
eyebrow: "Part 2 of 5 · The dialog"
heading: "The dialog that loads a section"
lede: "The dialog fetches one section, the product form, and puts that HTML inside. Focus moves in, and it returns to the button that opened it."
description: "A dialog element, a section render of the product form, and focus that returns to the opener."
---
<h2>One section, inside a dialog</h2>
<pre><code>&lt;dialog id="QuickBuy"&gt;
  &lt;button type="button" data-quick-close&gt;{{ 'accessibility.close' | t }}&lt;/button&gt;
  &lt;div data-quick-body&gt;&lt;/div&gt;
&lt;/dialog&gt;</code></pre>
<p>The click handler reads <code>data-quick-buy</code>, asks for the featured-product section (or a dedicated quick-buy section) with that product, and writes the response into <code>data-quick-body</code>. The request is the Section Rendering series. The form inside the response is the product form series. Closing the dialog, by the button or by Escape, returns focus to the card button that opened it. The opener is saved before <code>showModal()</code>.</p>
<h2>Try it yourself</h2>
<ol class="steps">
<li>Open quick buy from a card. Focus should move into the dialog.</li>
<li>Press Escape. Focus should be back on that card's button.</li>
<li>Open it from a second card. The body should show the second product, not the first.</li>
</ol>

