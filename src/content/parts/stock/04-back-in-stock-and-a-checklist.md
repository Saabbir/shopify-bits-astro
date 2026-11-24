---
title: "Back in stock, and a checklist"
part: 4
eyebrow: "Part 4 of 4 · Back in stock"
heading: "\"Notify me when it's back\", and a checklist"
lede: "Shopify doesn't send back-in-stock emails by itself. The theme can collect the request; something else has to send the email."
description: "Shopify doesn't send back-in-stock emails by itself. The theme can collect the request; something else has to send the email."
---
<h2>Two ways to do it</h2>
<div class="tablewrap"><table>
<tr><th>Approach</th><th>How it works</th><th>Good for</th></tr>
<tr><td>A back-in-stock app</td><td>The app adds a form or app block, watches stock, and emails automatically</td><td>Most stores; it's the only automatic option</td></tr>
<tr><td>The contact form</td><td>The request arrives in the merchant's inbox; they email people by hand</td><td>Small catalogues, made-to-order, a quick start</td></tr>
</table></div>
<h2>The contact form version</h2>
<p>Shopify's <code>contact</code> form sends whatever fields you give it to the store's email address. Show it only when the selected variant is sold out:</p>

<pre><code>{%- assign v = product.selected_or_first_available_variant -%}
{%- if v and v.available == false -%}
  {%- assign notify_form_id = 'notify-form-' | append: section.id -%}
  {%- form 'contact', id: notify_form_id -%}
    {%- if form.posted_successfully? -%}
      &lt;p role="status"&gt;Thanks, we'll let you know when it's back.&lt;/p&gt;
    {%- else -%}
      &lt;label for="notify-email-{{ section.id }}"&gt;Email me when it's back&lt;/label&gt;
      &lt;input id="notify-email-{{ section.id }}" type="email" name="contact[email]" required autocomplete="email"&gt;
      &lt;input type="hidden" name="contact[Product]" value="{{ product.title | escape }}"&gt;
      &lt;input type="hidden" name="contact[Variant]" value="{{ v.title | escape }} ({{ v.id }})"&gt;
      &lt;input type="hidden" name="contact[body]" value="Back in stock request"&gt;
      &lt;button type="submit"&gt;Notify me&lt;/button&gt;
    {%- endif -%}
  {%- endform -%}
{%- endif -%}</code></pre>

<p>Any <code>contact[Something]</code> field appears in the email with that label, so the merchant sees exactly which variant was requested. Because the form only renders for sold-out variants, and the variant picker re-renders the section, it appears and disappears as the shopper changes size.</p>
<div class="note"><strong>Set expectations</strong>A contact-form request isn't a subscription. Say "we'll let you know", not "you'll get an automatic email", unless an app is really sending one.</div>
<h2>Testing it properly</h2>
<ol class="steps">
<li>An untracked product: "In stock", never a count.</li>
<li>Tracked, 3 in stock, threshold 5: "Only 3 left". Change size: the message updates and is announced.</li>
<li>Tracked, 0, policy <code>deny</code>: "Sold out", the notify form, and an incoming date if set.</li>
<li>Tracked, 0, policy <code>continue</code>: "Available to order", add to cart still works.</li>
<li>Pickup enabled at two locations: the first shows, "Check other stores" lists both.</li>
<li>Switch variants: pickup updates for the new one.</li>
<li>A store without pickup: no empty box.</li>
</ol>
<h2>Your checklist for next time</h2>
<ul>
<li><strong><code>available</code> for buttons; <code>inventory_quantity</code> only when tracked.</strong></li>
<li><strong>Separate messages</strong> for in stock, low, backorder and sold out.</li>
<li><strong>Low-stock threshold as a setting</strong>; no counts above it.</li>
<li><strong>Never invent urgency.</strong></li>
<li><strong>Stock messages live in the re-rendered section</strong> and are announced.</li>
<li><strong>Pickup: filter by <code>pick_up_enabled</code></strong>, render for the selected variant only.</li>
<li><strong>Back in stock needs an app</strong> for automatic emails; the contact form is a manual fallback.</li>
</ul>
<p>That's the series. Next on the path: <a href="../../upsells/where-recommendations-come-from/">Upsells and recommendations</a>.</p>
