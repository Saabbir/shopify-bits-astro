---
title: "Liquid renders the inside"
part: 4
eyebrow: "Part 4 of 6 · Markup"
heading: "Liquid renders the inside"
lede: "The element upgrades the markup Liquid already printed. It does not build the buttons, the label, or the input. Those have to be real HTML so the form still submits when the script has not run."
description: "Liquid prints the children of a custom element. The class binds behavior to them. Replacing the children with innerHTML throws away the form fields and the text that works without JavaScript."
---
<h2>The children are the interface</h2>
<p>A shopper with no JavaScript still needs a quantity field that submits with the product form. The input is a normal <code>input</code>, with a <code>name</code>, inside the element. The label from the HTML series points at its <code>id</code>. The element adds the plus and minus behavior on top.</p>
<p class="file">snippets/quantity-input.liquid</p>

<pre><code>&lt;label for="Quantity-{{ section.id }}"&gt;{{ 'products.product.quantity' | t }}&lt;/label&gt;
&lt;quantity-input&gt;
  &lt;button type="button" name="minus" aria-label="{{ 'products.product.decrease' | t }}"&gt;−&lt;/button&gt;
  &lt;input id="Quantity-{{ section.id }}" type="number" name="quantity"
         value="1" min="1" step="1" form="product-form-{{ section.id }}"&gt;
  &lt;button type="button" name="plus" aria-label="{{ 'products.product.increase' | t }}"&gt;+&lt;/button&gt;
&lt;/quantity-input&gt;</code></pre>

<p><code>form="product-form-{{ section.id }}"</code> ties the input to the product form even when the element sits outside the <code>&lt;form&gt;</code>. That association is HTML. A class that creates the input in JavaScript and never gives it a <code>name</code> submits the form with no quantity.</p>
<h2>Replacing the inside</h2>
<p>The countdown sets <code>innerHTML</code> every second, and the readable sentence Liquid printed is gone after the first tick. That is a fair trade only because the tick is the whole content, and the Badges series keeps a text alternative. A quantity element has nothing to gain from it. Writing <code>innerHTML</code> would destroy the input the shopper is typing in, and the cursor with it.</p>
<p><code>{{ block.shopify_attributes }}</code> has to stay on a real child for the theme editor to know which block was clicked. A child built in JavaScript does not have it. Render the block in Liquid. Let the element bind it.</p>
<div class="note"><strong>Scripts in swapped HTML do not run</strong>The Section Rendering series says a <code>&lt;script&gt;</code> inserted with <code>replaceWith</code> is not executed. A custom element defined once does not need that script. The new tag connects itself. The definition stays in the asset loaded with the page.</div>
<h2>Try it yourself</h2>
<ol class="steps">
<li>Disable JavaScript and submit the product form with the quantity input set to 3. The cart line should show 3.</li>
<li>From the console, set <code>quantityInput.innerHTML</code> to a new button. The input, its <code>name</code>, and its value should be gone. Put the markup back in Liquid.</li>
<li>Swap the product section's HTML the way the variant picker does. The new <code>quantity-input</code> should step again, with no second <code>define</code> in the response.</li>
</ol>
