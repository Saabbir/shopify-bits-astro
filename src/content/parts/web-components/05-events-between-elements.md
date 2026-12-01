---
title: "Events between elements"
part: 5
eyebrow: "Part 5 of 6 · Events"
heading: "Events between elements"
lede: "The quantity element knows the number changed. The product form, the cart note, and a sticky bar need to hear it without importing the quantity class. A bubbling event is that message. The name has a prefix so it is not the input's own <code>change</code>."
description: "Dispatch a bubbling CustomEvent with a prefixed name and a detail object. Listeners stay outside the element. A generic name like change collides with the input."
---
<h2>Dispatch on the element that changed</h2>
<p>The event is fired on the quantity element, with <code>bubbles: true</code>, so a listener on the product form or on <code>document</code> can hear it. <code>detail</code> carries the new value. The listener does not query inside the quantity element to find the input.</p>
<p class="file">assets/quantity-input.js</p>

<pre><code>this.dispatchEvent(new CustomEvent('theme:quantity-change', {
  bubbles: true,
  detail: { value: this.input.value }
}));</code></pre>

<p class="file">assets/theme.js</p>

<pre><code>document.addEventListener('theme:quantity-change', (event) => {
  const note = document.querySelector('[data-quantity-note]');
  if (note) note.textContent = event.detail.value;
});</code></pre>

<p>The JavaScript series registered document listeners once. This is the same rule. The quantity element can be replaced all afternoon. The listener is not on it.</p>
<h2>The name is the contract</h2>
<div class="tablewrap"><table>
<tr><th>Name</th><th>Who sends it</th></tr>
<tr><td><code>change</code></td><td>The input, after <code>stepUp</code> or <code>stepDown</code>. Keep that. It is the native event.</td></tr>
<tr><td><code>theme:quantity-change</code></td><td>The quantity element, when the number actually changed</td></tr>
<tr><td><code>theme:variant-change</code></td><td>A picker, after the new variant HTML is in place</td></tr>
<tr><td><code>theme:cart-added</code></td><td>The add-to-cart request, after <code>response.ok</code></td></tr>
</table></div>
<p><code>change</code> is already taken by the input. A second <code>change</code> from the element, with a different <code>detail</code>, is how a listener updates the wrong thing. The prefix is the same idea as a custom element's hyphen: it keeps the theme's names out of the way of the browser's and out of the way of an app's.</p>
<p>The variant picker in the Variants series does its own fetch on the input's <code>change</code> and does not dispatch <code>theme:variant-change</code>. When a second component needs to react, the price block or a sticky bar, the picker is the place to dispatch it, after the swap. The Cart series is the place that knows the add succeeded, which is when <code>theme:cart-added</code> is honest.</p>
<div class="note"><strong>Dispatch after the value sticks</strong>If <code>stepUp</code> hit <code>max</code>, the input's value did not change. The quantity series relies on that stop. Compare the value before and after, and dispatch only when they differ. Otherwise a sticky bar announces a quantity the input refused.</div>
<h2>Try it yourself</h2>
<ol class="steps">
<li>Listen for <code>theme:quantity-change</code> on <code>document</code> and log <code>event.detail.value</code>. Plus and minus should log the new number.</li>
<li>Hold plus at the maximum. The listener should stay quiet once the value stops moving.</li>
<li>Replace the quantity element by editing the section. The document listener should still log, because it was not registered on the element that was removed.</li>
</ol>
