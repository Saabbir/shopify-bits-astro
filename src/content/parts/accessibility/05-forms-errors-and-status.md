---
title: "Forms, errors, and status"
part: 5
eyebrow: "Part 5 of 7 · Forms"
heading: "Forms, errors, and status"
lede: "A red border is not an error message. The message has to be text, tied to the field, and available when the form comes back. A spinner that replaces the button's name is a status the button just lost."
description: "Tie each error to its field with aria-describedby and aria-invalid. Keep the button's accessible name while a request is in flight, and announce the result once."
---
<h2>The error is part of the field</h2>
<p>The HTML series tied <code>aria-describedby</code> to the message and set <code>aria-invalid</code> when Shopify sent the form back. That is the requirement, not a flourish. A placeholder that turns red, or a toast in the corner, is not connected to the input, so a screen reader user lands on the field and is not told why it failed.</p>
<p class="file">sections/contact-form.liquid</p>

<pre><code>&lt;label for="ContactEmail-{{ section.id }}"&gt;{{ 'contact.form.email' | t }}&lt;/label&gt;
&lt;input id="ContactEmail-{{ section.id }}" type="email" name="contact[email]"
       autocomplete="email" required
       {% if form.errors contains 'email' %}
         aria-invalid="true"
         aria-describedby="ContactEmailError-{{ section.id }}"
       {% endif %}&gt;
{%- if form.errors contains 'email' -%}
  &lt;p id="ContactEmailError-{{ section.id }}" role="alert"&gt;
    {{ form.errors.translated_fields.email | capitalize }}
    {{ form.errors.messages.email }}
  &lt;/p&gt;
{%- endif -%}</code></pre>

<p><code>role="alert"</code> announces the message when it appears. Use it for the failure. A success message that appears after a newsletter signup can be polite, because nobody needs it to interrupt the sentence they are hearing. The Forms series builds the whole section, including the success state. The name of the field stays the label either way.</p>
<h2>A busy button keeps its name</h2>
<p>Disabling the add-to-cart button while <code>fetch</code> runs is fine. Replacing its text with a spinner is fine when the accessible name remains "Add to cart, adding". Emptying the button, or swapping it for a <code>&lt;div&gt;</code>, removes the control from the form and from the tab order.</p>

<pre><code>&lt;button type="submit" aria-live="polite"&gt;
  &lt;span class="visually-hidden"&gt;{{ 'products.product.adding' | t }}&lt;/span&gt;
  &lt;span aria-hidden="true"&gt;{{ 'products.product.add_to_cart' | t }}&lt;/span&gt;
&lt;/button&gt;</code></pre>

<p>That pattern is for the moment of the request. When the request finishes, put the visible label back and announce the result once: the cart count, or the error text from the Cart series. Announcing both the button and a live region, with different sentences, is two messages for one change. Pick the live region in the cart, and let the button go back to its name.</p>
<div class="note"><strong>Required is not the error</strong><code>required</code> lets the browser block an empty submit. The message it shows is the browser's, in the browser's language, and it is not yours to style. After Shopify returns <code>form.errors</code>, the text in the paragraph above is the one that has to match the store's locale.</div>
<h2>Try it yourself</h2>
<ol class="steps">
<li>Submit the contact form with the email empty. Focus should be able to reach the field, and the field's accessible description should include the error sentence.</li>
<li>Start an add-to-cart request and inspect the button. It should still have a name, and it should still be a <code>button</code>.</li>
<li>Trigger the same cart error twice. It should be announced once per failure, not once per section re-render.</li>
</ol>
