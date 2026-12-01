---
title: "Events that survive a new section"
part: 3
eyebrow: "Part 3 of 6 · Events"
heading: "Events that survive a new section"
lede: "A listener attached to a button dies when that button is replaced. A listener on <code>document</code>, which asks which button was clicked, keeps working for buttons that were not on the page when the script ran."
description: "Delegate clicks from document with closest. A listener registered inside shopify:section:load is added again on every editor refresh."
---
<h2>One listener, any button</h2>
<p>The theme editor re-renders a section in place. So does a cart drawer swap and a variant change. The new button is a different element. A listener added with <code>querySelector(...).addEventListener</code> is still attached to the element that was thrown away.</p>
<p class="file">assets/theme.js</p>

<pre><code>document.addEventListener('click', (event) =&gt; {
  const button = event.target.closest('[data-quantity]');
  if (!button) return;

  const field = button.closest('[data-quantity-field]');
  const input = field.querySelector('input');
  const next = Number(input.value) + Number(button.dataset.quantity);
  input.value = String(Math.max(1, next));
  input.dispatchEvent(new Event('change', { bubbles: true }));
});</code></pre>

<p><code>closest</code> walks up from whatever was clicked, including an icon inside the button. The HTML series already required <code>type="button"</code> on this control, so the click adjusts the quantity and does not submit the product form.</p>
<h2>Where the listener is registered</h2>
<p>Register it once, when the deferred script runs. The DOM is already parsed. <code>DOMContentLoaded</code> has not fired yet for a deferred script, and it will not fire again when the editor replaces a section, so it cannot be the place you bind buttons.</p>
<p>Registering the same document listener inside <code>shopify:section:load</code> adds a second copy every time the merchant changes a setting. Two copies means one click steps the quantity by two. Part 5 is that editor event. It is for work that has to run on the new markup, such as reading a data attribute into a timer. It is the wrong place to add another document listener.</p>
<div class="note"><strong>A change event has to bubble</strong><code>new Event('change')</code> does not bubble, so a listener on <code>document</code> never hears it. <code>{ bubbles: true }</code> is what lets the quantity input tell the rest of the page that the value moved. The input's own listeners still run either way.</div>
<h2>Try it yourself</h2>
<ol class="steps">
<li>Bind the quantity buttons with one document listener. Add the section a second time in the editor. Both pairs of buttons should work.</li>
<li>Move that <code>addEventListener</code> into <code>shopify:section:load</code> and change a setting twice. One click should start stepping by more than the data attribute says. Move the listener back out.</li>
<li>Click the icon inside the button, not the button's padding. <code>closest</code> should still find <code>[data-quantity]</code>.</li>
</ol>
