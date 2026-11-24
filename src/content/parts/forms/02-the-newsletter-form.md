---
title: "The newsletter form"
part: 2
eyebrow: "Part 2 of 5 · Newsletter"
heading: "The newsletter form"
lede: "The newsletter form looks like the contact form, but it does something different: it creates a customer record that accepts marketing. The footer, the popup from the Badges series and the blog all reuse it."
description: "The newsletter form looks like the contact form, but it does something different: it creates a customer record that accepts marketing. The footer, the popup from the Badges series and the blog all reuse it."
---
<h2>The <code>customer</code> form</h2>

<pre><code>{%- assign form_id = 'newsletter-' | append: section.id -%}
{%- form 'customer', id: form_id, class: 'newsletter' -%}
  &lt;input type="hidden" name="contact[tags]" value="newsletter"&gt;

  {%- if form.posted_successfully? -%}
    &lt;p role="status"&gt;Thanks for subscribing.&lt;/p&gt;
  {%- else -%}
    &lt;label for="{{ form_id }}-email"&gt;Email&lt;/label&gt;
    &lt;div class="newsletter__row"&gt;
      &lt;input id="{{ form_id }}-email" type="email" name="contact[email]" required autocomplete="email"
             {% if form.errors %}aria-invalid="true" aria-describedby="{{ form_id }}-error"{% endif %}&gt;
      &lt;button type="submit"&gt;Subscribe&lt;/button&gt;
    &lt;/div&gt;
    {%- if form.errors -%}
      &lt;p id="{{ form_id }}-error" class="form-error"&gt;{{ form.errors.translated_fields.email | capitalize }} {{ form.errors.messages.email }}&lt;/p&gt;
    {%- endif -%}
  {%- endif -%}
{%- endform -%}</code></pre>

<p>Shopify's docs explain what happens: a customer is created with that email, and their <code>accepts_marketing</code> is set to true. The <code>newsletter</code> tag lets the merchant see where the signup came from; give the popup a different tag (<code>newsletter, popup</code>) to compare.</p>
<h2>Where did the success message go?</h2>
<p>The form reloads the page. If it's in the footer, the shopper lands at the top and never sees "Thanks for subscribing". Two fixes:</p>
<ul>
<li><strong>Jump back to the form</strong>: give the form an <code>id</code> and add <code>#</code> plus that id to the form's <code>action</code>, so the page reloads scrolled to it. Dawn's footer does this.</li>
<li><strong>Submit with <code>fetch</code></strong> and swap in the response's form HTML, so there's no reload at all. Read the returned page with <code>DOMParser</code> and copy the form by its <code>id</code>, exactly like a section swap.</li>
</ul>
<h2>Already subscribed?</h2>
<p>If the email already belongs to a customer account, Shopify may answer with an error on the email field rather than a success. Test it on the store, and if it does, replace the raw message with something friendlier:</p>

<pre><code>{%- if form.errors contains 'email' -%}
  &lt;p class="form-error"&gt;Looks like you're already subscribed, or that email isn't valid. Check it and try again.&lt;/p&gt;
{%- endif -%}</code></pre>

<p>If the store requires customers to confirm by email first (double opt-in), say "Check your inbox to confirm" rather than "Thanks for subscribing".</p>
