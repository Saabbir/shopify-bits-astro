---
title: "Gift cards"
part: 3
eyebrow: "Part 3 of 4 · Gift cards"
heading: "Sending a gift card to someone else"
lede: "A gift card product is still a product form. Sending it to another person means a few line item properties Shopify already knows how to read."
description: "A gift card product is still a product form. Sending it to another person means a few line item properties Shopify already knows how to read."
---
<h2>The properties Shopify expects</h2>
<p>The names are fixed. Shopify uses them to send the gift card email, so a friendlier label in the markup is fine and a friendlier <code>name</code> is not.</p>
<div class="tablewrap"><table>
<tr><th><code>properties[…]</code></th><th>Role</th></tr>
<tr><td><code>__shopify_send_gift_card_to_recipient</code></td><td>Must be <code>true</code> or the rest is ignored</td></tr>
<tr><td><code>Recipient email</code></td><td>Where the gift card is sent</td></tr>
<tr><td><code>Recipient name</code></td><td>Optional. 255 characters at most</td></tr>
<tr><td><code>Message</code></td><td>Optional. 200 characters at most</td></tr>
<tr><td><code>Send on</code></td><td>Optional. <code>yyyy-mm-dd</code>, at most 90 days ahead. Omitted means send now</td></tr>
<tr><td><code>__shopify_offset</code></td><td>Optional. The shopper's timezone offset in minutes, from <code>Date#getTimezoneOffset()</code>. Without it, the shop's timezone is used</td></tr>
</table></div>
<h2>Inside the product form</h2>
<p>The fields have to sit inside <code>{% form 'product' %}</code>, and only when <code>product.gift_card?</code> is true. Render the snippet from that section so <code>section.id</code> is in scope. The two names that start with an underscore stay off the checkout summary, which is what the <a href="../../cart/properties-attributes-and-notes/">Cart series</a> already relies on.</p>
<p class="file">snippets/gift-card-recipient.liquid</p>

<pre><code>{%- if product.gift_card? -%}
  &lt;div class="recipient"&gt;
    &lt;input type="checkbox" id="gift-{{ section.id }}" name="properties[__shopify_send_gift_card_to_recipient]" value="true"&gt;
    &lt;label for="gift-{{ section.id }}"&gt;{{ 'gift_cards.recipient.send' | t }}&lt;/label&gt;

    &lt;label for="gift-email-{{ section.id }}"&gt;{{ 'gift_cards.recipient.email' | t }}&lt;/label&gt;
    &lt;input id="gift-email-{{ section.id }}" type="email" name="properties[Recipient email]"&gt;

    &lt;label for="gift-name-{{ section.id }}"&gt;{{ 'gift_cards.recipient.name' | t }}&lt;/label&gt;
    &lt;input id="gift-name-{{ section.id }}" name="properties[Recipient name]" maxlength="255"&gt;

    &lt;label for="gift-message-{{ section.id }}"&gt;{{ 'gift_cards.recipient.message' | t }}&lt;/label&gt;
    &lt;textarea id="gift-message-{{ section.id }}" name="properties[Message]" maxlength="200"&gt;&lt;/textarea&gt;

    &lt;label for="gift-date-{{ section.id }}"&gt;{{ 'gift_cards.recipient.send_on' | t }}&lt;/label&gt;
    &lt;input id="gift-date-{{ section.id }}" type="date" name="properties[Send on]"&gt;

    &lt;input type="hidden" name="properties[__shopify_offset]" data-gift-offset&gt;
  &lt;/div&gt;
{%- endif -%}</code></pre>

<pre><code>const offset = document.querySelector('[data-gift-offset]');
if (offset) offset.value = new Date().getTimezoneOffset();</code></pre>

<p>Show <code>form.errors</code> the same way the contact form does, so a bad email comes back on the product page instead of failing quietly. If the checkbox is off, the browser doesn't submit <code>__shopify_send_gift_card_to_recipient</code>, and the card is kept by the buyer.</p>
<div class="note"><strong>No accelerated checkout on this form</strong>Shop Pay and the other dynamic checkout buttons don't run the recipient validation. On a gift card, offer Add to cart and leave those buttons off.</div>
<p>Recipient email, name and message show on the cart line like any other property. Part 4 of the Cart series already prints them.</p>
