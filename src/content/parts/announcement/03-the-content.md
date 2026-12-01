---
title: "The newsletter form"
part: 3
eyebrow: "Part 3 of 5 · The form"
heading: "The newsletter form"
lede: "The form is form 'customer', with the email field and a tag of newsletter. Success uses posted_successfully."
description: "contact[email], contact[tags]=newsletter, and form.posted_successfully?."
---
<h2>The same customer form</h2>
<pre><code>{%- if section.settings.newsletter -%}
  {%- form 'customer', id: 'AnnouncementNewsletter' -%}
    &lt;input type="hidden" name="contact[tags]" value="newsletter"&gt;
    &lt;label for="AnnouncementEmail"&gt;{{ 'newsletter.label' | t }}&lt;/label&gt;
    &lt;input id="AnnouncementEmail" type="email" name="contact[email]"
           value="{{ form.email }}"
           aria-invalid="{{ form.errors contains 'email' }}"&gt;
    &lt;button type="submit"&gt;{{ 'newsletter.button' | t }}&lt;/button&gt;
    {%- if form.posted_successfully? -%}
      &lt;p&gt;{{ 'newsletter.success' | t }}&lt;/p&gt;
    {%- endif -%}
    {%- if form.errors -%}
      {{ form.errors | default_errors }}
    {%- endif -%}
  {%- endform -%}
{%- endif -%}</code></pre>
<p>The id includes a fixed string because this section is usually static in the header group, so <code>section.id</code> is stable too. Prefer <code>section.id</code> if the merchant can add the bar twice. <code>posted_successfully?</code> is the flag the Forms series uses for customer and contact forms. The errors object is the same one.</p>
<h2>Try it yourself</h2>
<ol class="steps">
<li>Submit a valid address. The success sentence should show.</li>
<li>Submit a blank address. The field should be marked invalid.</li>
<li>View the source. The tag input should be newsletter, so the customer is tagged.</li>
</ol>

