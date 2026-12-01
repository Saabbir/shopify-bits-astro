---
title: "Contrast, motion, and announcements"
part: 6
eyebrow: "Part 6 of 7 · Perception"
heading: "Contrast, motion, and announcements"
lede: "A control can be reachable and still fail. The text can be too close to its background, the target too small to hit, the motion unwilling to stop, or a change silent to anyone who cannot see it."
description: "Text needs 4.5 to 1 contrast, controls need a 24 pixel target, motion has to stop, and a cart or filter change is announced once."
---
<h2>Contrast and the size of a target</h2>
<p>Normal text needs a contrast of 4.5 to 1 against its background. Large text, roughly 24px regular or 19px bold, and the boundary of a control can sit at 3 to 1. A yellow note with black text passes. Yellow text on white does not, which is why the price and the sale badge cannot share the same pale yellow.</p>
<p>The smallest target that passes the current minimum is 24 by 24 CSS pixels. Add to cart, the menu button, and the quantity buttons are tapped constantly, and 44 by 44 is the size that stays comfortable. A link inside a sentence is exempt from the 24px rule. An icon button is not.</p>
<h2>Motion</h2>
<p>The slideshow and the announcement bar already pause after five seconds, because that's the bar those series aimed at. Anything new follows the same rule, and it also respects a system setting:</p>

<pre><code>@media (prefers-reduced-motion: reduce) {
  .marquee { animation: none; }
}</code></pre>

<p>Reduced motion means no autoplay video, no entrance animation that hides the content until it runs, and no smooth scroll you can't interrupt. The content has to be on the page either way. The Forms series says this for its own animation. It applies to every series. The CSS series is where the query is written.</p>
<h2>Announcements</h2>
<p>A cart count that changes in place is invisible to a screen reader unless something is announced. One polite live region, updated with the same text you'd show a sighted shopper, is enough. Don't announce on every section re-render if the text didn't change, or a filter update becomes a stream of noise.</p>
<p class="file">sections/cart-drawer.liquid</p>

<pre><code>&lt;p class="visually-hidden" aria-live="polite"&gt;
  {{ 'cart.item_count' | t: count: cart.item_count }}
&lt;/p&gt;</code></pre>

<p>The class hides it visually and leaves it available to assistive tech. <code>aria-live="assertive"</code> interrupts speech. Reserve it for errors, which the cart error state in the Cart series already puts in <code>role="alert"</code>. Part 7 is the list you run before a component is done.</p>
