---
title: "Forms the theme builds"
part: 3
eyebrow: "Part 3 of 6 · Forms"
heading: "Forms the theme builds"
lede: "The contact form, the newsletter, and the product form are all the same HTML: a label tied to a control, a name Shopify expects, and a button that submits."
description: "Tie every control to a label with a unique id, use the name Shopify expects, and mark the field when the form comes back with an error."
---
<h2>The label is the name</h2>
<p>A placeholder disappears as soon as someone types, and it is not announced as the field's name in every browser. The <code>label</code>'s <code>for</code> matches the control's <code>id</code>. Two sections of the same type on one page would share an id of <code>Email</code>, so the id includes <code>section.id</code>.</p>
<p class="file">sections/newsletter.liquid</p>

<pre><code>{% form 'customer' %}
  &lt;input type="hidden" name="contact[tags]" value="newsletter"&gt;
  &lt;label for="NewsletterEmail-{{ section.id }}"&gt;{{ 'newsletter.label' | t }}&lt;/label&gt;
  &lt;input id="NewsletterEmail-{{ section.id }}"
         type="email"
         name="contact[email]"
         autocomplete="email"
         required&gt;
  &lt;button type="submit"&gt;{{ 'newsletter.button_label' | t }}&lt;/button&gt;
{% endform %}</code></pre>

<p><code>{% form 'customer' %}</code> prints the <code>&lt;form&gt;</code> and the fields Shopify needs to create the customer. The hidden <code>contact[tags]</code> is how this submission is filed as a newsletter signup rather than a contact message.</p>
<h2>Names Shopify already expects</h2>
<div class="tablewrap"><table>
<tr><th>Form</th><th>The names that matter</th></tr>
<tr><td><code>{% form 'contact' %}</code></td><td><code>contact[name]</code>, <code>contact[email]</code>, <code>contact[phone]</code>, <code>contact[body]</code></td></tr>
<tr><td><code>{% form 'customer' %}</code></td><td><code>contact[email]</code>, plus <code>contact[tags]</code></td></tr>
<tr><td><code>{% form 'product', product %}</code></td><td><code>id</code>, the variant id. Quantity is <code>quantity</code></td></tr>
</table></div>
<p><code>autocomplete</code> tells the browser which saved value belongs here: <code>email</code>, <code>name</code>, <code>tel</code>. The message body has no autocomplete worth setting.</p>
<h2>When the form comes back with an error</h2>
<p>Shopify re-renders the page with <code>form.errors</code>. Point the field at the message, and mark it invalid, so the error is part of the control rather than a loose paragraph above the form.</p>
<p class="file">sections/contact-form.liquid</p>

<pre><code>&lt;label for="ContactEmail-{{ section.id }}"&gt;{{ 'contact.form.email' | t }}&lt;/label&gt;
&lt;input id="ContactEmail-{{ section.id }}" type="email" name="contact[email]" autocomplete="email" required
  {% if form.errors contains 'email' %}
    aria-invalid="true"
    aria-describedby="ContactEmailError-{{ section.id }}"
  {% endif %}&gt;
{%- if form.errors contains 'email' -%}
  &lt;p id="ContactEmailError-{{ section.id }}"&gt;{{ form.errors.translated_fields.email }} {{ form.errors.messages.email }}&lt;/p&gt;
{%- endif -%}</code></pre>

<p>The Forms series builds these into finished sections, including the success state. The HTML stays what is on this page.</p>
<h2>Try it yourself</h2>
<ol class="steps">
<li>Submit the contact form with the email empty. The email field should be marked invalid, and the message beside it should be the one announced with the field.</li>
<li>Add the newsletter section twice. Both email fields should still have different ids, and each label should focus its own field.</li>
<li>In the product form, confirm the variant input is <code>name="id"</code> and the add button is <code>type="submit"</code>.</li>
</ol>
