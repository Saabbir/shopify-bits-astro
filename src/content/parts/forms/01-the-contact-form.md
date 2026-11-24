---
title: "The contact form"
part: 1
eyebrow: "Part 1 of 5 · Contact"
heading: "The contact form"
lede: "Shopify's contact form sends an email to the store, with whatever fields you add. No app, no server. It's also the base for wholesale enquiries, returns requests and the \"notify me\" form from the Stock series."
description: "Shopify's contact form sends an email to the store, with whatever fields you add. No app, no server. It's also the base for wholesale enquiries, returns requests and the \"notify me\" form from the Stock series."
---
<h2>The form</h2>
<p class="file">sections/contact-form.liquid</p>

<pre><code>{%- assign form_id = 'contact-' | append: section.id -%}
{%- form 'contact', id: form_id -%}
  {%- if form.posted_successfully? -%}
    &lt;p class="form-status" role="status" tabindex="-1" autofocus&gt;Thanks, we'll get back to you soon.&lt;/p&gt;
  {%- elsif form.errors -%}
    &lt;div class="form-status form-status--error" role="alert"&gt;
      &lt;p&gt;Please check the following:&lt;/p&gt;
      {{ form.errors | default_errors }}
    &lt;/div&gt;
  {%- endif -%}

  &lt;label for="{{ form_id }}-name"&gt;Name&lt;/label&gt;
  &lt;input id="{{ form_id }}-name" name="contact[Name]" autocomplete="name" value="{{ form.name }}"&gt;

  &lt;label for="{{ form_id }}-email"&gt;Email &lt;span aria-hidden="true"&gt;*&lt;/span&gt;&lt;/label&gt;
  &lt;input id="{{ form_id }}-email" type="email" name="contact[email]" required autocomplete="email"
         value="{{ form.email }}" {% if form.errors contains 'email' %}aria-invalid="true"{% endif %}&gt;

  &lt;label for="{{ form_id }}-order"&gt;Order number (optional)&lt;/label&gt;
  &lt;input id="{{ form_id }}-order" name="contact[Order number]"&gt;

  &lt;label for="{{ form_id }}-message"&gt;Message&lt;/label&gt;
  &lt;textarea id="{{ form_id }}-message" name="contact[body]" rows="6"&gt;{{ form.body }}&lt;/textarea&gt;

  &lt;button type="submit"&gt;Send&lt;/button&gt;
{%- endform -%}</code></pre>

<h2>How the fields work</h2>
<ul>
<li><strong><code>contact[email]</code></strong> is the reply-to address, and the one field Shopify checks.</li>
<li><strong><code>contact[body]</code></strong> is the message.</li>
<li><strong>Any other <code>contact[Label]</code></strong> appears in the email with that label: "Order number", "Company", "Size wanted". That's how one form becomes a wholesale or returns form.</li>
<li><strong>After submitting</strong>, the page reloads with <code>form.posted_successfully?</code> or <code>form.errors</code> set. Keeping <code>value="{{ form.email }}"</code> means a failed form doesn't lose what was typed.</li>
</ul>
<p>Shopify protects contact and customer forms from spam itself, so don't add your own CAPTCHA unless the store asks for it.</p>
<div class="note"><strong>Labels, always</strong>A placeholder isn't a label: it disappears when typing starts and is often too faint to read. Every field gets a visible <code>&lt;label&gt;</code>, linked by <code>for</code> and <code>id</code>, built from the section ID so two forms on a page don't clash.</div>
