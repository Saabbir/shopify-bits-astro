---
title: "A quick order list, and a checklist"
part: 4
eyebrow: "Part 4 of 4 · Quick order"
heading: "A quick order list, and a checklist"
lede: "Wholesale buyers don't want to pick one size at a time. A quick order list shows every variant in a table with a quantity box each, and adds them all in one request."
description: "Wholesale buyers don't want to pick one size at a time. A quick order list shows every variant in a table with a quantity box each, and adds them all in one request."
---
<div class="optdemo" aria-hidden="true">
<p class="lbl">Linen Tee · Navy</p>
<div class="pills"><span class="pill">S · 12</span><span class="pill on">M · 24</span><span class="pill">L · 12</span><span class="pill off">XL · 0</span></div>
</div>
<h2>The table</h2>
<p class="file">sections/quick-order-list.liquid (trimmed)</p>

<pre><code>{%- assign quick_order_id = 'quick-order-' | append: section.id -%}
{%- form 'cart', cart, id: quick_order_id -%}
  &lt;table&gt;
    &lt;thead&gt;&lt;tr&gt;&lt;th scope="col"&gt;Variant&lt;/th&gt;&lt;th scope="col"&gt;Price&lt;/th&gt;&lt;th scope="col"&gt;Quantity&lt;/th&gt;&lt;/tr&gt;&lt;/thead&gt;
    &lt;tbody&gt;
      {%- paginate product.variants by 50 -%}
        {%- for variant in product.variants -%}
          {%- assign rule = variant.quantity_rule -%}
          &lt;tr&gt;
            &lt;th scope="row"&gt;{{ variant.title }}&lt;/th&gt;
            &lt;td&gt;{{ variant.price | money }}&lt;/td&gt;
            &lt;td&gt;
              &lt;input type="number" min="0" step="{{ rule.increment }}" value="0"
                     {% if rule.max %}max="{{ rule.max }}"{% endif %}
                     {% unless variant.available %}disabled{% endunless %}
                     data-variant-id="{{ variant.id }}" data-min="{{ rule.min }}"
                     aria-label="Quantity for {{ variant.title | escape }}"&gt;
            &lt;/td&gt;
          &lt;/tr&gt;
        {%- endfor -%}
      {%- endpaginate -%}
    &lt;/tbody&gt;
  &lt;/table&gt;
  &lt;button type="submit"&gt;Add to order&lt;/button&gt;
{%- endform -%}</code></pre>

<p>This is one of the few places a loop over <code>product.variants</code> is right: the shopper really does need every variant. <code>paginate</code> keeps it within limits, since <code>product.variants</code> stops at 250 (Variant switcher, Part 2).</p>
<h2>One request for everything</h2>
<p>Remember from the Cart series that <code>update.js</code> <em>adds</em> a variant ID that isn't in the cart yet? Here that's exactly what we want:</p>

<pre><code>form.addEventListener('submit', async (event) =&gt; {
  event.preventDefault();
  const updates = {};
  for (const input of form.querySelectorAll('input[data-variant-id]')) {
    const qty = Number(input.value);
    if (qty &gt; 0) updates[input.dataset.variantId] = qty;
  }
  if (!Object.keys(updates).length) return;

  const response = await fetch(window.Shopify.routes.root + 'cart/update.js', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ updates, sections: 'cart-drawer,cart-icon-bubble' })
  });
  const data = await response.json();
  if (!response.ok) return showCartError(data.description || data.message);
  renderSections(data.sections, DRAWER_SELECTORS);
});</code></pre>

<div class="note"><strong>Know what <code>update.js</code> does</strong>Keyed by variant ID, it <em>sets</em> the quantity of the first line with that variant; it doesn't add to it. And the Cart series noted that it doesn't check stock for variants already in the cart. So either pre-fill each input with what's in the cart, or tell the buyer the list sets cart quantities. Check minimums yourself before sending, using <code>data-min</code>.</div>
<h2>Testing it properly</h2>
<ol class="steps">
<li>As a normal customer: no rules text, no price table, quantity starts at 1.</li>
<li>As a B2B customer with a rule of min 6, step 6, max 60: the input starts at 6 and steps by 6.</li>
<li>With price breaks: the table shows, and changes when you switch variants.</li>
<li>With 54 in the cart and max 60: the product page allows 6 more.</li>
<li>Quick order: fill three rows, submit once, and the drawer shows three lines.</li>
<li>Send a quantity that breaks the rule from the console: the error is shown and the cart re-read.</li>
</ol>
<h2>Your checklist for next time</h2>
<ul>
<li><strong>Read <code>variant.quantity_rule</code></strong>; the defaults make it safe everywhere.</li>
<li><strong>Put <code>min</code>, <code>max</code> and <code>step</code> on every quantity input</strong>, and say the rule in words.</li>
<li><strong>Show price breaks</strong> from <code>quantity_price_breaks</code>, re-rendered with the variant.</li>
<li><strong>Count what's already in the cart.</strong></li>
<li><strong>Prices and rules depend on the customer</strong>; let Liquid decide.</li>
<li><strong>Quick order lists paginate variants</strong> and send one <code>update.js</code>.</li>
<li><strong>The cart is the final word</strong>; handle its errors.</li>
</ul>
<p>That's the series. That completes level 9. Next on the path, level 10: <a href="../../security/liquid-doesnt-escape-for-you/">Theme security</a>.</p>
