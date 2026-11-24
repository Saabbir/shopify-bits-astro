---
title: "The quick view modal"
part: 3
eyebrow: "Part 3 of 5 · Quick view"
heading: "The quick view modal"
lede: "Quick view is a small product page in a modal. With the <code>&lt;dialog&gt;</code> element and a section request, it's less code than it looks, and most of the hard accessibility work is done by the browser."
description: "Quick view is a small product page in a modal. With the <dialog> element and a section request, it's less code than it looks, and most of the hard accessibility work is done by the browser."
---
<h2>Step 1: a small section to render</h2>
<p>Make a static section just for this, so it stays light:</p>
<p class="file">sections/quick-view.liquid</p>

<pre><code>&lt;div class="quick-view" data-product-url="{{ product.url }}"&gt;
  &lt;div class="quick-view__media"&gt;
    {%- render 'product-media', product: product, limit: 4 -%}
  &lt;/div&gt;
  &lt;div class="quick-view__info"&gt;
    &lt;h2 id="quick-view-title"&gt;{{ product.title }}&lt;/h2&gt;
    {%- render 'price', product: product, section_id: section.id -%}
    {%- render 'variant-picker', product: product, section_id: section.id -%}
    {%- render 'purchase-options', product: product, section_id: section.id -%}
    {%- render 'buy-buttons', product: product, section_id: section.id -%}
    &lt;a href="{{ product.url }}"&gt;View full details&lt;/a&gt;
  &lt;/div&gt;
&lt;/div&gt;</code></pre>

<p>It reuses the variant picker snippet from the Variant switcher series, plus a purchase options snippet if the store sells subscriptions (Selling plans series, later on the path). Requested on a product URL, it sees that product:</p>

<pre><code>/products/linen-overshirt?<mark>section_id=quick-view</mark></code></pre>

<h2>Step 2: one dialog on the page</h2>

<pre><code>&lt;dialog id="quick-view" aria-labelledby="quick-view-title"&gt;
  &lt;button type="button" class="quick-view__close" aria-label="Close"&gt;✕&lt;/button&gt;
  &lt;div class="quick-view__content"&gt;&lt;/div&gt;
&lt;/dialog&gt;</code></pre>

<h2>Step 3: open it</h2>
<p class="file">assets/quick-view.js</p>

<pre><code>const dialog = document.getElementById('quick-view');
const content = dialog.querySelector('.quick-view__content');
let opener;

document.addEventListener('click', async (event) =&gt; {
  const trigger = event.target.closest('[data-quick-view]');
  if (!trigger) return;
  event.preventDefault();
  opener = trigger;

  content.innerHTML = '&lt;p class="quick-view__loading"&gt;Loading…&lt;/p&gt;';
  dialog.showModal();

  const response = await fetch(`${trigger.dataset.productUrl}?section_id=quick-view`);
  if (!response.ok) { window.location.href = trigger.dataset.productUrl; return; }
  const page = new DOMParser().parseFromString(await response.text(), 'text/html');
  content.replaceChildren(...page.querySelector('.quick-view').childNodes);
  dialog.querySelector('h2')?.focus();
});

dialog.querySelector('.quick-view__close').addEventListener('click', () =&gt; dialog.close());
dialog.addEventListener('close', () =&gt; opener?.focus());</code></pre>

<p>The trigger on the card is a real link to the product with <code>data-quick-view</code> and <code>data-product-url</code>. Without JavaScript, or with Cmd-click, it just opens the product page.</p>
<h2>What <code>showModal()</code> gives you for free</h2>
<ul>
<li><strong>The rest of the page becomes inert</strong>: it can't be clicked or tabbed to.</li>
<li><strong>Esc closes it.</strong></li>
<li><strong>It sits on top</strong> of everything, no z-index battles.</li>
<li><strong>A <code>::backdrop</code></strong> you can style.</li>
</ul>
<p>What it doesn't do: put focus back on the card when it closes. That's the <code>close</code> listener above. Give the heading <code>tabindex="-1"</code> so it can take focus when the content arrives.</p>
