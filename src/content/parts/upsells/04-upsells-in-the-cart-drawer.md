---
title: "Upsells in the cart drawer"
part: 4
eyebrow: "Part 4 of 6 · In the cart"
heading: "Upsells in the cart drawer"
lede: "The cart drawer is the best upsell spot in the theme: the shopper has just said yes. It's also the trickiest, because the cart keeps changing underneath the recommendations."
description: "The cart drawer is the best upsell spot in the theme: the shopper has just said yes. It's also the trickiest, because the cart keeps changing underneath the recommendations."
---
<div class="drawer" aria-hidden="true">
<div class="head"><span>Your cart</span><span class="bubble">1</span></div>
<div class="line"><div class="ph"></div><div>Linen Overshirt - M</div><span class="qty">− 1 +</span></div>
<div class="line"><div class="ph"></div><div><span class="tag">pair it with</span>Linen Chinos · £85.00</div><span class="qty">Add</span></div>
<div class="sub"><span>Subtotal</span><span>£75.00</span></div>
</div>
<h2>Step 1: pick a product to base it on</h2>
<p>Recommendations need one <code>product_id</code>, but a cart can hold many. Most themes pick the first line (the newest addition in most carts). Print it into the drawer so JavaScript can find it:</p>
<p class="file">sections/cart-drawer.liquid</p>

<pre><code>{%- if cart.item_count &gt; 0 -%}
  &lt;cart-upsell data-url="{{ routes.product_recommendations_url }}?section_id=cart-upsell&amp;product_id=<mark>{{ cart.items.first.product_id }}</mark>&amp;limit=6&amp;intent=complementary"&gt;
  &lt;/cart-upsell&gt;
{%- endif -%}</code></pre>

<p>We ask for 6 so that after filtering (step 2) there are still a couple left to show.</p>
<h2>Step 2: don't recommend what's already in the cart</h2>
<p>The upsell section is rendered with the normal global <code>cart</code> object available, so it can skip products the shopper already has:</p>
<p class="file">sections/cart-upsell.liquid</p>

<pre><code>{%- capture in_cart -%}
  {%- for item in cart.items -%},{{ item.product_id }},{%- endfor -%}
{%- endcapture -%}

{%- assign shown = 0 -%}
&lt;cart-upsell&gt;
  {%- if recommendations.performed? -%}
    {%- for product in recommendations.products -%}
      {%- assign needle = ',' | append: product.id | append: ',' -%}
      {%- if in_cart contains needle or product.available == false -%}{%- continue -%}{%- endif -%}
      {%- render 'upsell-card', product: product -%}
      {%- assign shown = shown | plus: 1 -%}
      {%- if shown == 2 -%}{%- break -%}{%- endif -%}
    {%- endfor -%}
  {%- endif -%}
&lt;/cart-upsell&gt;</code></pre>

<p>The commas around each ID stop product <code>123</code> from matching inside <code>91234</code>. A small trick, but it saves a strange bug.</p>
<h2>Step 3: refresh it when the cart changes</h2>
<p>Here's the catch. In the Cart series we refreshed the drawer with bundled section rendering. You can't get recommendations that way, because the <code>recommendations</code> object is only filled through the recommendations URL. So after every cart change:</p>
<ol class="steps">
<li>Swap in the new drawer HTML from the bundled <code>sections</code> response, as usual.</li>
<li>The new drawer contains a fresh <code>&lt;cart-upsell&gt;</code> with an up-to-date <code>data-url</code> (the first item may have changed).</li>
<li>That element fetches its own recommendations when it's connected, exactly like Part 2's element.</li>
</ol>

<pre><code>class CartUpsell extends HTMLElement {
  async connectedCallback() {
    if (!this.dataset.url) return;
    const html = await (await fetch(this.dataset.url)).text();
    const fresh = new DOMParser().parseFromString(html, 'text/html').querySelector('cart-upsell');
    if (fresh &amp;&amp; fresh.innerHTML.trim()) this.innerHTML = fresh.innerHTML;
  }
}
customElements.define('cart-upsell', CartUpsell);</code></pre>

<p>Because behaviour lives in a custom element (Section Rendering, Part 4), the upsell refreshes itself every time the drawer is re-rendered. No extra wiring.</p>
<div class="note"><strong>Keep it out of the way</strong>The upsell should never push the checkout button below the fold on a phone. Two products, small cards, under the lines and above the subtotal is plenty.</div>
