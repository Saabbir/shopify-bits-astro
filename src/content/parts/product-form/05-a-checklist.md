---
title: "A product form checklist"
part: 5
eyebrow: "Part 5 of 5 · Checklist"
heading: "A product form checklist"
lede: "The form is done when JavaScript can be turned off and the right variant still lands in the cart. The picker, the drawer, and the wallet buttons are guests in this form."
description: "name id is the variant, quantity submits, properties stay on the line, and one payment button lives on the product template."
---
<h2>Before the button is done</h2>
<ul>
<li><strong>The form is <code>{% form 'product', product %}</code></strong> with the id <code>product-form-</code> plus <code>section.id</code>.</li>
<li><strong>One field is named <code>id</code></strong>, and its value is the current variant. A select can be that field. A later picker writes the same name.</li>
<li><strong>Quantity is <code>name="quantity"</code></strong>, with a label, and <code>min</code> at least 1. The quantity element may sit outside the form and point at it.</li>
<li><strong>The add button is <code>type="submit"</code></strong> and disabled when the current variant is unavailable. Every other button in the section has an explicit type.</li>
<li><strong>Properties use <code>properties[Label]</code>.</strong> A leading underscore hides a property from the shopper. Gift-card recipient names stay the ones Shopify defined.</li>
<li><strong><code>payment_button</code> is inside this form, once on the page.</strong> It is omitted when a gift card is collecting a recipient.</li>
<li><strong>With JavaScript off, the form still adds the chosen variant.</strong> The Cart API series sends this same form as <code>FormData</code>. It does not invent a second payload.</li>
</ul>
<p>The variant series is the picker on top of this form. Next on the path: <a href="../../collection-page/the-collection-template/">The collection page</a>.</p>
