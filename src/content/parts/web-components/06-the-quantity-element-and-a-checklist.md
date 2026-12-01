---
title: "The quantity element, and a checklist"
part: 6
eyebrow: "Part 6 of 6 · Checklist"
heading: "The quantity element, and a checklist"
lede: "The pieces are one class. Liquid prints the buttons and the input. The class steps with <code>stepUp</code> and <code>stepDown</code>, tells the page when the number changes, and cleans up when the element is removed."
description: "quantity-input steps with stepUp and stepDown, dispatches theme:quantity-change when the value changes, and removes its listener on disconnect. The checklist is the bar for the next custom element."
---
<h2>The class</h2>
<p class="file">assets/quantity-input.js</p>

<pre><code>class QuantityInput extends HTMLElement {
  connectedCallback() {
    this.input = this.querySelector('input[name="quantity"]');
    if (!this.input) return;
    this.addEventListener('click', this.onClick);
  }

  disconnectedCallback() {
    this.removeEventListener('click', this.onClick);
  }

  onClick = (event) => {
    const button = event.target.closest('button');
    if (!button || !this.input) return;
    const previous = this.input.value;
    if (button.name === 'plus') this.input.stepUp();
    if (button.name === 'minus') this.input.stepDown();
    if (previous === this.input.value) return;
    this.input.dispatchEvent(new Event('change', { bubbles: true }));
    this.dispatchEvent(new CustomEvent('theme:quantity-change', {
      bubbles: true,
      detail: { value: this.input.value }
    }));
  };
}

if (!customElements.get('quantity-input')) {
  customElements.define('quantity-input', QuantityInput);
}</code></pre>

<p><code>stepUp</code> and <code>stepDown</code> honor <code>min</code>, <code>max</code>, and <code>step</code> from the Quantity rules series. The input stays the form field. The carousel series can use this same shape: a custom element, children rendered by Liquid, a connect and a disconnect, and a prefixed event when something actually changed.</p>
<h2>Before the next element</h2>
<ul>
<li><strong>The name contains a hyphen,</strong> and <code>customElements.define</code> is guarded so a second evaluation does not throw.</li>
<li><strong>The children stay in the page.</strong> No shadow root. Theme CSS and app CSS can see them. The form field has a <code>name</code> and still submits with JavaScript off.</li>
<li><strong>Children are queried in <code>connectedCallback</code>.</strong> A timer or a document listener is cleared in <code>disconnectedCallback</code>. A listener on the element is removed there too, so a second connect does not double it.</li>
<li><strong>Attributes are strings.</strong> <code>observedAttributes</code> is for a value that changes in place. A section reload builds a new element and <code>connectedCallback</code> reads it again.</li>
<li><strong>Liquid prints the inside.</strong> <code>innerHTML</code> is not how the element builds its buttons, its label, or a block that carries <code>shopify_attributes</code>.</li>
<li><strong>A message to the rest of the page is a bubbling <code>CustomEvent</code> with a <code>theme:</code> prefix.</strong> It fires only when the value changed. The document listener that hears it is registered once.</li>
</ul>
<p>That's the series. Next on the path: <a href="../../accessibility/what-the-theme-is-responsible-for/">A11y</a>.</p>
