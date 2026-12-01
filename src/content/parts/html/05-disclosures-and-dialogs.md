---
title: "Disclosures and dialogs"
part: 5
eyebrow: "Part 5 of 6 · Overlays"
heading: "Disclosures and dialogs"
lede: "A block of extra detail and a window that takes over the page are different HTML elements. <code>details</code> discloses. <code>dialog</code> takes over. A div that you show and hide does neither."
description: "Use details for a disclosure that stays in the page, and dialog with showModal for a window that takes focus. A button that opens either one needs type=button."
---
<h2>A disclosure stays in the page</h2>
<p><code>details</code> and <code>summary</code> give you an open and closed state, a click target, and a keyboard control, with no script. Use them for a block the shopper can open and still see the rest of the page: a shipping note, a filter group, a footer column on a phone.</p>
<p class="file">sections/main-product.liquid</p>

<pre><code>&lt;details&gt;
  &lt;summary&gt;{{ block.settings.heading }}&lt;/summary&gt;
  &lt;div&gt;{{ block.settings.text }}&lt;/div&gt;
&lt;/details&gt;</code></pre>

<p>The summary is already a control. A button inside the summary puts a control inside a control. If the disclosure should start open, add the <code>open</code> attribute. Keep the heading text in the summary, and the longer text in the div, so the closed state still has a name.</p>
<h2>A dialog takes over</h2>
<p><code>showModal()</code> does the work that hand-rolled overlays get wrong. Focus moves inside the dialog, Tab stays there, Escape closes it, and the rest of the page is inert. A div toggled with a class does none of that.</p>
<p class="file">sections/header.liquid</p>

<pre><code>&lt;button type="button" data-open="Menu-{{ section.id }}"&gt;{{ 'general.menu' | t }}&lt;/button&gt;
&lt;dialog id="Menu-{{ section.id }}"&gt;
  &lt;button type="button" data-close&gt;{{ 'accessibility.close' | t }}&lt;/button&gt;
  &lt;nav&gt;{% for link in section.settings.menu.links %}
    &lt;a href="{{ link.url }}"&gt;{{ link.title }}&lt;/a&gt;
  {% endfor %}&lt;/nav&gt;
&lt;/dialog&gt;</code></pre>

<pre><code>const root = document.currentScript.closest('.shopify-section') || document;
root.querySelector('[data-open]')?.addEventListener('click', (event) =&gt; {
  const dialog = document.getElementById(event.currentTarget.dataset.open);
  dialog.showModal();
});
root.querySelector('[data-close]')?.addEventListener('click', (event) =&gt; {
  event.currentTarget.closest('dialog').close();
});</code></pre>

<p>Both buttons are <code>type="button"</code>. The open button is often inside the header, and the close button is inside the dialog. Either one can also sit inside a product form on another section. A button with no type, in that form, submits it.</p>
<div class="note"><strong>Closing has to return focus</strong><code>close()</code> does not always put focus back on the button that opened the dialog. After <code>close()</code>, focus that opener. The A11y series treats the full focus path. Quick buy, later, is this same dialog with a product form inside it.</div>
<h2>Try it yourself</h2>
<ol class="steps">
<li>Open the dialog with the keyboard and press Tab. Focus should stay inside until Escape or Close.</li>
<li>Press Escape. Focus should be back on the button that opened it.</li>
<li>Put the open button inside a product form and click it. The form should not submit, because the button is <code>type="button"</code>.</li>
</ol>
