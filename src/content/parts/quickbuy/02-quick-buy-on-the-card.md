---
title: "Quick buy on the card"
part: 2
eyebrow: "Part 2 of 5 · Quick buy"
heading: "Quick buy: sizes right on the card"
lede: "For a product with one option, every value <em>is</em> a variant. Show the values on the card and each one becomes an add-to-cart button."
description: "For a product with one option, every value is a variant. Show the values on the card and each one becomes an add-to-cart button."
---
<div class="optdemo" aria-hidden="true">
<p class="lbl">Quick add · Linen Tee</p>
<div class="pills"><span class="pill">S</span><span class="pill">M</span><span class="pill">L</span><span class="pill off">XL</span></div>
</div>
<h2>The card</h2>
<p class="file">snippets/card-quick-buy.liquid</p>

<pre><code>{%- if product.options.size == 1 and product.requires_selling_plan == false -%}
  {%- assign option = product.options_with_values.first -%}
  &lt;div class="quick-buy" role="group" aria-label="Add {{ product.title | escape }} to cart"&gt;
    {%- for value in option.values -%}
      {%- assign variant = value.variant -%}
      &lt;button type="button" class="quick-buy__value"
              data-variant-id="{{ variant.id }}"
              {% unless variant.available %}disabled aria-disabled="true"{% endunless %}&gt;
        {{ value.name }}
        &lt;span class="visually-hidden"&gt;
          {%- if variant.available -%}, add to cart{%- else -%}, sold out{%- endif -%}
        &lt;/span&gt;
      &lt;/button&gt;
    {%- endfor -%}
  &lt;/div&gt;
{%- endif -%}</code></pre>

<p>For a one-option product, <code>value.variant</code> is the variant for that value. No variant list, no lookups, the same high-variant-friendly pattern as the Variant switcher series.</p>
<p>Here disabling sold-out sizes <em>is</em> right, unlike in the product page picker: on a card, a button that adds to cart can't add something sold out, and there's no other option to switch first.</p>
<h2>The click</h2>
<p class="file">assets/quick-buy.js</p>

<pre><code>document.addEventListener('click', (event) =&gt; {
  const button = event.target.closest('.quick-buy__value');
  if (!button || button.disabled) return;

  const group = button.closest('.quick-buy');
  group.setAttribute('aria-busy', 'true');
  button.classList.add('is-loading');

  enqueue(async () =&gt; {                                   // the cart queue
    const response = await fetch(window.Shopify.routes.root + 'cart/add.js', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        items: [{ id: Number(button.dataset.variantId), quantity: 1 }],
        sections: 'cart-drawer,cart-icon-bubble',
        sections_url: window.location.pathname
      })
    });
    const data = await response.json();
    group.removeAttribute('aria-busy');
    button.classList.remove('is-loading');

    if (!response.ok) return showCartError(data.description || data.message);
    renderSections(data.sections, DRAWER_SELECTORS);
    openCartDrawer({ returnFocusTo: button });
  });
});</code></pre>

<p>Every helper here comes from the Cart series. One addition: when the drawer opens, remember which button opened it, so closing the drawer puts focus back on the size the shopper chose.</p>
<h2>Hover vs. always visible</h2>
<p>Many designs reveal the sizes on hover. On touch screens there's no hover, so either show them all the time on small screens, or show a "+" button that reveals them on tap. Never hide the only way to add behind hover.</p>
