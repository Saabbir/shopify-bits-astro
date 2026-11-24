---
title: "Rendering with real product cards"
part: 2
eyebrow: "Part 2 of 4 · Rendering"
heading: "Rendering with real product cards"
lede: "A list of handles needs to become a row of product cards that look exactly like the rest of the store. Liquid already knows how to draw a card; the trick is getting it to draw one for each handle."
description: "A list of handles needs to become a row of product cards that look exactly like the rest of the store. Liquid already knows how to draw a card; the trick is getting it to draw one for each handle."
---
<h2>Why not <code>product.js</code>?</h2>
<p>You could fetch each product's JSON (Ajax API series) and build cards in JavaScript. Then you'd be formatting prices, choosing image sizes, writing sale badges and translating labels a second time, and the cards would drift from the real ones. The Cart series made the same argument for the drawer.</p>
<h2>A tiny section per card</h2>
<p class="file">sections/product-card-fragment.liquid</p>

<pre><code>{%- render 'product-card', product: product -%}

{% schema %}
{ "name": "Product card fragment" }
{% endschema %}</code></pre>

<p>Requested on a product URL, a static section sees that product (Section Rendering, Part 3):</p>

<pre><code>/products/linen-overshirt?<mark>section_id=product-card-fragment</mark></code></pre>

<p>That returns exactly the card the collection page would show. With no <code>presets</code> in its schema, merchants can't add it in the theme editor; it exists only to be requested.</p>
<h2>Fetching several at once</h2>
<p class="file">assets/recently-viewed.js</p>

<pre><code>async function fetchCards(handles) {
  const results = await Promise.allSettled(handles.map(async (handle) =&gt; {
    const url = `${window.Shopify.routes.root}products/${encodeURIComponent(handle)}?section_id=product-card-fragment`;
    const response = await fetch(url);
    if (!response.ok) throw new Error(handle);              // deleted, unpublished, renamed
    const page = new DOMParser().parseFromString(await response.text(), 'text/html');
    return page.querySelector('.shopify-section').innerHTML;
  }));

  const gone = handles.filter((_, i) =&gt; results[i].status === 'rejected');
  if (gone.length) forget(gone);                           // tidy the list for next time
  return results.filter((r) =&gt; r.status === 'fulfilled').map((r) =&gt; r.value);
}</code></pre>

<ul>
<li><strong>In parallel.</strong> Six small requests side by side take about as long as one.</li>
<li><strong><code>allSettled</code>, not <code>all</code>.</strong> One missing product shouldn't blank the whole row.</li>
<li><strong>Forget what's gone.</strong> A product that 404s has been deleted or unpublished; remove it from storage.</li>
<li><strong>Locale-aware URLs</strong>, so cards come back in the shopper's language and currency.</li>
</ul>
<h2>Keep the order</h2>
<p><code>allSettled</code> returns results in the same order as the handles, regardless of which request finished first, so the newest product stays first. That's one less race to worry about.</p>
