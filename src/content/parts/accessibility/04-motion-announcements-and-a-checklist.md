---
title: "Motion, announcements, and a checklist"
part: 4
eyebrow: "Part 4 of 4 · Checklist"
heading: "Motion, announcements, and a checklist"
lede: "If something moves on its own, someone needs a way to stop it. If something changes without a reload, someone who can't see it needs to hear about it."
description: "If something moves on its own, someone needs a way to stop it. If something changes without a reload, someone who can't see it needs to hear about it."
---
<h2>Motion</h2>
<p>The slideshow and the announcement bar already pause after five seconds, because that's the bar those series aimed at. Anything new follows the same rule, and it also respects a system setting:</p>

<pre><code>@media (prefers-reduced-motion: reduce) {
  .marquee { animation: none; }
}</code></pre>

<p>Reduced motion means no autoplay video, no entrance animation that hides the content until it runs, and no smooth scroll you can't interrupt. The content has to be on the page either way. The Forms series says this for its own animation. It applies to every series.</p>
<h2>Announcements</h2>
<p>A cart count that changes in place is invisible to a screen reader unless something is announced. One polite live region, updated with the same text you'd show a sighted shopper, is enough. Don't announce on every section re-render if the text didn't change, or a filter update becomes a stream of noise.</p>
<p class="file">sections/cart-drawer.liquid</p>

<pre><code>&lt;p class="visually-hidden" aria-live="polite"&gt;
  {{ 'cart.item_count' | t: count: cart.item_count }}
&lt;/p&gt;</code></pre>

<p>The class hides it visually and leaves it available to assistive tech. <code>aria-live="assertive"</code> interrupts speech. Reserve it for errors, which the cart error state in the Cart series already puts in <code>role="alert"</code>.</p>
<h2>Before you ship it</h2>
<ul>
<li><strong>Tab through the header, a product form, a dialog and the cart drawer</strong> with the mouse unplugged. Focus is always visible, and it returns to the opener.</li>
<li><strong>Icon buttons have an <code>aria-label</code> from a locale file.</strong> Decorative icons are <code>aria-hidden</code>.</li>
<li><strong>Inputs have labels.</strong> Placeholders don't count.</li>
<li><strong>New overlays are <code>&lt;dialog&gt;</code> with <code>showModal()</code></strong>, and the cart swap puts focus back inside the drawer.</li>
<li><strong>Autoplay pauses, and <code>prefers-reduced-motion</code> disables the motion.</strong></li>
<li><strong>Cart and filter updates that matter are announced once</strong>, in a polite live region, using the visible sentence.</li>
</ul>
<p>That's the series. Next on the path: <a href="../../security/liquid-doesnt-escape-for-you/">Theme security</a>.</p>
