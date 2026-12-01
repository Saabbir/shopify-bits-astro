---
title: "The form inside the dialog"
part: 3
eyebrow: "Part 3 of 5 · The form"
heading: "The form inside the dialog"
lede: "The fetched section contains the product form. Adding from it uses the same cart request as the product page, then the dialog closes."
description: "The dialog holds product-form. A successful add closes it and refreshes the cart."
---
<h2>The same form, a smaller place</h2>
<p>Do not write a second add form for the dialog. The section you fetch renders <code>product-form</code>, so the field is still <code>name="id"</code>, the quantity is still <code>name="quantity"</code>, and the button is still <code>type="submit"</code>. The Ajax series sends that form as <code>FormData</code> to <code>/cart/add.js</code>. On success, close the dialog and refresh the cart the way the Cart series already does, because <code>add.js</code> does not return the other lines' new discounts.</p>
<p>With JavaScript off, the card button does nothing useful and the product link still works. The dialog is an upgrade. The product page remains the place the form posts on its own.</p>
<h2>Try it yourself</h2>
<ol class="steps">
<li>Choose a variant in the dialog and add it. The cart count should change and the dialog should close.</li>
<li>Open the cart. The line should be the variant you chose.</li>
<li>Disable JavaScript. The card should still link to the product page.</li>
</ol>

