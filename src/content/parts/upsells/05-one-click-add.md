---
title: "One-click add"
part: 5
eyebrow: "Part 5 of 6 · Add to cart"
heading: "One-click add, done properly"
lede: "An upsell that sends the shopper to another page has mostly failed. The best ones add straight to the cart. That only works when there's exactly one thing to add."
description: "An upsell that sends the shopper to another page has mostly failed. The best ones add straight to the cart. That only works when there's exactly one thing to add."
---
<h2>When can you add in one click?</h2>
<p>A product with sizes or colours needs a choice first. Adding "the first variant" for the shopper is how people end up with the wrong size. So the card decides:</p>
<p class="file">snippets/upsell-card.liquid</p>

<pre><code>&lt;div class="upsell-card"&gt;
  &lt;a href="{{ product.url }}"&gt;{{ product.title }}&lt;/a&gt;
  {{ product.price | money }}

  {%- if product.has_only_default_variant and product.available -%}
    &lt;button type="button" class="upsell-add"
            data-variant-id="{{ product.selected_or_first_available_variant.id }}"&gt;
      Add
    &lt;/button&gt;
  {%- else -%}
    &lt;a href="{{ product.url }}"&gt;Choose options&lt;/a&gt;
  {%- endif -%}
&lt;/div&gt;</code></pre>

<p><code>product.has_only_default_variant</code> is <code>true</code> when the product has no real options, just one variant. That's the safe case. For everything else, link to the product, or open the quick view from the Section Rendering series.</p>
<h2>The add itself</h2>
<p>Everything from the Cart series applies: JSON body, check <code>response.ok</code>, queue requests, and ask for the drawer's sections in the same request.</p>

<pre><code>document.addEventListener('click', (event) =&gt; {
  const button = event.target.closest('.upsell-add');
  if (!button) return;
  button.disabled = true;

  enqueue(async () =&gt; {                                  // the queue from Cart, Part 5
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
    if (!response.ok) {
      button.disabled = false;
      showCartError(data.description || data.message);
      return;
    }
    renderSections(data.sections, DRAWER_SELECTORS);    // from Cart, Part 6
  });
});</code></pre>

<p>Event delegation (listening on <code>document</code>) matters here: the upsell buttons are replaced every time the drawer re-renders, and a listener attached to the old button would be lost.</p>
<h2>Tagging upsell lines, and the cost</h2>
<p>To measure how many sales the upsell brings, some themes add a private property:</p>

<pre><code>items: [{ id: variantId, quantity: 1, properties: { <mark>_source: 'cart-upsell'</mark> } }]</code></pre>

<p>The underscore hides it at checkout, and it still shows on the order in the admin (Cart series, Part 4). But remember what properties do: a line <em>with</em> <code>_source</code> and a line <em>without</em> it are different lines. If the shopper later adds the same product from its own page, they get two lines of the same thing. Decide whether the measurement is worth that before you add it.</p>
<div class="note"><strong>Recap</strong>One click only for single-variant products that are in stock. Use the cart queue, bundled sections and event delegation. Tag lines only if you accept that tagged and untagged lines stay separate.</div>
