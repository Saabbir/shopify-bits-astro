---
title: "The picker and form inside the modal"
part: 4
eyebrow: "Part 4 of 5 · Inside the modal"
heading: "The picker and form inside the modal"
lede: "The modal holds a real variant picker and a real product form. Three things need care: IDs, the section ID the picker asks for, and what happens after \"Add to cart\"."
description: "The modal holds a real variant picker and a real product form. Three things need care: IDs, the section ID the picker asks for, and what happens after \"Add to cart\"."
---
<h2>1. Unique IDs</h2>
<p>The product page might already have a picker with IDs like <code>template--5678__main-1-1</code>. Inside the modal, the snippets get <code>section.id</code> from the quick-view section, which is <code>quick-view</code>. So every ID becomes <code>quick-view-1-1</code> and nothing clashes, as long as the snippets build IDs from the section ID they're given. That's why the earlier series always did.</p>
<p>The same goes for the form: <code>product-form-quick-view</code>, not <code>product-form</code>.</p>
<h2>2. The picker asks for the right section</h2>
<p>The <code>&lt;variant-picker&gt;</code> from the Variant switcher series reads <code>data-section-id</code> and <code>data-url</code>. Inside the modal those are <code>quick-view</code> and the product's URL, so switching a size fetches:</p>

<pre><code>/products/linen-overshirt?section_id=quick-view&amp;option_values=1001,2003</code></pre>

<p>That returns the quick-view section for the new variant, and the picker swaps price, media and buttons inside the modal exactly as it does on the product page. Because it's a custom element, it woke up by itself when the modal content was inserted.</p>
<div class="note"><strong>Don't touch the address bar</strong>On the product page the picker updates <code>?variant=</code> in the URL. Inside a modal on a collection page, that would be wrong. Give the picker a <code>data-update-url="false"</code> in the quick-view section and skip <code>replaceState</code> when it's set.</div>
<h2>3. After "Add to cart"</h2>
<ol class="steps">
<li>The form submits through the same Ajax add-to-cart code as the product page, with bundled sections for the drawer.</li>
<li>If it fails (sold out, say), show the error <em>inside</em> the modal and keep it open.</li>
<li>If it succeeds, close the modal and open the cart drawer.</li>
<li>When the drawer closes, focus goes back to the card that opened the quick view.</li>
</ol>

<pre><code>form.addEventListener('submit', async (event) =&gt; {
  event.preventDefault();
  const result = await addFormToCart(form);       // FormData + sections, from the Cart series
  if (!result.ok) return showErrorIn(dialog, result.message);
  dialog.close();
  openCartDrawer({ returnFocusTo: opener });
});</code></pre>

<p>Because the form is built from the same snippets, line properties and the <code>selling_plan</code> input come along automatically.</p>
