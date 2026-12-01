---
title: "Sticky add to cart and a checklist"
part: 5
eyebrow: "Part 5 of 5 · Sticky cart"
heading: "A sticky add-to-cart bar, and a checklist"
lede: "On a long product page, the buy button scrolls away. A small bar that appears once it's gone keeps buying one tap away. The trick is to make the bar a remote control, not a second form."
description: "On a long product page, the buy button scrolls away. A small bar that appears once it's gone keeps buying one tap away. The trick is to make the bar a remote control, not a second form."
---
<h2>Show it when the real button leaves the screen</h2>

<pre><code>const realButton = document.querySelector(`#buy-${sectionId} button[type="submit"]`);
const bar = document.getElementById('sticky-atc');

new IntersectionObserver(([entry]) =&gt; {
  const scrolledPast = !entry.isIntersecting &amp;&amp; entry.boundingClientRect.top &lt; 0;
  bar.hidden = !scrolledPast;
}).observe(realButton);</code></pre>

<p>The bar only shows when the button is <em>above</em> the screen (scrolled past), not below it on first load.</p>
<h2>One form, two buttons</h2>
<p>If the bar had its own form, it could add a different variant from the one the shopper picked, or forget the selling plan. Instead, the bar's button submits the main product form:</p>

<pre><code>&lt;div id="sticky-atc" class="sticky-atc" hidden&gt;
  &lt;span&gt;{{ product.title }} · &lt;span data-sticky-price&gt;{{ variant.price | money }}&lt;/span&gt;&lt;/span&gt;
  &lt;button type="submit" <mark>form="product-form-{{ section.id }}"</mark>&gt;Add to cart&lt;/button&gt;
&lt;/div&gt;</code></pre>

<p>The <code>form</code> attribute ties the button to the main form wherever it sits on the page. Whatever variant, quantity, properties and plan are chosen up there, the bar adds exactly that. When the variant picker swaps the price (Variant switcher, Part 4), add the bar's price to the list of things it swaps.</p>

<pre><code>.sticky-atc {
  position: fixed; inset-inline: 0; bottom: 0;
  padding: 12px 16px calc(12px + env(safe-area-inset-bottom));
  display: flex; justify-content: space-between; align-items: center; gap: 12px;
}</code></pre>

<p><code>env(safe-area-inset-bottom)</code> keeps the button clear of the home indicator on phones without a home button.</p>
<h2>Testing it properly</h2>
<ol class="steps">
<li>A single-variant product on a card: "Add" adds it and opens the drawer.</li>
<li>A one-option product: each size adds that size; sold-out sizes are disabled and say so.</li>
<li>A two-option product: quick view opens with focus inside; Esc closes it; focus returns to the card.</li>
<li>Switch variants in quick view: price and image update; the address bar doesn't change.</li>
<li>A product that requires a selling plan: no one-tap add; the modal shows the plan picker.</li>
<li>Add from quick view: modal closes, drawer opens with the right line.</li>
<li>Product page: the sticky bar appears only after scrolling past the button, and adds the selected variant.</li>
<li>With JavaScript off: every card still links to its product page.</li>
</ol>
<h2>Your checklist for next time</h2>
<ul>
<li><strong>Choose per product</strong>: quick add, quick buy or quick view.</li>
<li><strong>Quick buy uses <code>option_value.variant</code></strong>; no variant lists.</li>
<li><strong>Send selling-plan products to quick view.</strong></li>
<li><strong>Quick view is a static section</strong> rendered with <code>?section_id=quick-view</code>, reusing the product snippets.</li>
<li><strong>Use <code>&lt;dialog&gt;</code> and <code>showModal()</code></strong>; return focus on close.</li>
<li><strong>Build every ID from the section ID</strong> so the modal and page don't clash.</li>
<li><strong>Don't update the URL</strong> from inside a modal.</li>
<li><strong>The sticky bar submits the main form</strong> with the <code>form</code> attribute.</li>
<li><strong>Every quick control has a real link</strong> underneath.</li>
</ul>
<p>That's the series. That completes level 7. Next on the path, level 8: <a href="../../recent/remembering-what-was-viewed/">Recently viewed</a>.</p>
