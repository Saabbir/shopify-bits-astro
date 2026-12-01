---
title: "Connected and disconnected"
part: 2
eyebrow: "Part 2 of 6 · Lifecycle"
heading: "Connected and disconnected"
lede: "The theme editor, and a section swap, remove an element and insert another. The browser calls <code>connectedCallback</code> on the new one and <code>disconnectedCallback</code> on the old one. That pair is the start and stop the JavaScript series wrote by hand."
description: "connectedCallback runs when the element enters the page, including after a section swap. disconnectedCallback is where a timer or a document listener is cleared."
---
<h2>Query the children when the element connects</h2>
<p>The constructor runs when the element is created, which can be before its children have been parsed. <code>connectedCallback</code> runs when it enters the document. Read the buttons and the input there.</p>
<p class="file">assets/quantity-input.js</p>

<pre><code>class QuantityInput extends HTMLElement {
  connectedCallback() {
    this.input = this.querySelector('input');
    if (!this.input) return;
    this.addEventListener('click', this.onClick);
  }

  disconnectedCallback() {
    this.removeEventListener('click', this.onClick);
  }

  onClick = (event) => {
    const button = event.target.closest('button');
    if (!button || !this.input) return;
  };
}</code></pre>

<p>A listener on <code>this</code> would die with a discarded element anyway. Removing it in <code>disconnectedCallback</code> still matters, because connecting again, after a move, would add a second listener. One click would then step the quantity twice.</p>
<h2>A timer has to be cleared by name</h2>
<p>The countdown in the Badges series is the same pair. The interval is not a listener on the element. Removing the element does not stop it. <code>disconnectedCallback</code> does.</p>

<pre><code>connectedCallback() {
  this.timer = setInterval(() => this.tick(), 1000);
}
disconnectedCallback() {
  clearInterval(this.timer);
}</code></pre>

<p>You do not also listen for <code>shopify:section:load</code> to wake this element. The editor inserts the new tag, and the browser connects it. <code>section:load</code> remains the right event for a script that is not a custom element, which is what the JavaScript series used for the slideshow.</p>
<div class="note"><strong>The first page load connects it too</strong>A deferred script defines the class, the browser upgrades the tags already in the document, and <code>connectedCallback</code> runs. There is no separate storefront startup. A section that arrives later, from the editor or from <code>replaceWith</code>, gets the same call.</div>
<h2>Try it yourself</h2>
<ol class="steps">
<li>Log inside <code>connectedCallback</code> and reload a product page. It should log once for each <code>quantity-input</code> already in the HTML.</li>
<li>Change a setting on that section in the theme editor. The log should run again for the new element, without a listener for <code>shopify:section:load</code>.</li>
<li>Start an interval in <code>connectedCallback</code> and skip <code>disconnectedCallback</code>. Edit the section three times. The console should show three intervals still firing. Clear the interval and only one should remain.</li>
</ol>
