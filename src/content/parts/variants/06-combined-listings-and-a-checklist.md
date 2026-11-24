---
title: "Combined listings and a checklist"
part: 6
eyebrow: "Part 6 of 6 · Combined listings"
heading: "Combined listings, and a checklist"
lede: "Some merchants keep each colour as its own product, for its own description, reviews or SEO, but want shoppers to see one product with a colour picker. On Shopify Plus, that's a combined listing."
description: "Some merchants keep each colour as its own product, for its own description, reviews or SEO, but want shoppers to see one product with a colour picker. On Shopify Plus, that's a combined listing."
---
<h2>One listing, several products</h2>
<p>A combined listing shows several separate products as one: a "parent" listing whose colour picker actually jumps between "child" products. To the shopper it looks like a normal variant picker. To the theme, choosing a colour may mean loading a <em>different product</em>.</p>
<p>That's what <code>option_value.product_url</code> is for. For a normal product it's <code>nil</code>. For an option value that belongs to another product in the listing, it's that product's URL.</p>
<h2>Handling it in the picker</h2>
<p>Shopify's docs describe the approach: compare the current product URL with the chosen value's product URL. If they're the same, update the picker as usual. If they differ, fetch the <em>other</em> product with the same section and option values, and replace the whole product section, not just the picker.</p>

<pre><code>// Called from the change listener as this.update(event.target)
async update(changedInput) {
  const ids = [...this.querySelectorAll('input:checked')].map((i) =&gt; i.dataset.optionValueId);
  const targetUrl = changedInput.dataset.productUrl || this.dataset.url;
  const switchingProduct = targetUrl !== this.dataset.url;

  const html = await (await fetch(
    `${targetUrl}?section_id=${this.dataset.sectionId}&amp;option_values=${ids.join(',')}`
  )).text();
  const page = new DOMParser().parseFromString(html, 'text/html');

  if (switchingProduct) {
    // A different product: replace the whole section and move the address bar to it
    const id = 'shopify-section-' + this.dataset.sectionId;
    document.getElementById(id).replaceWith(page.getElementById(id));
    history.pushState({}, '', targetUrl);
  } else {
    // Same product: the usual partial swap from Part 4
  }
}</code></pre>

<p>Use <code>pushState</code> when switching products, so Back returns to the previous colour's page, and replace the whole section because the title, description and gallery all belong to the other product.</p>
<h2>Testing it properly</h2>
<ol class="steps">
<li>A product with one option, two options and three options.</li>
<li>A product with a combination that doesn't exist: the button says "Unavailable", not "Sold out".</li>
<li>A sold-out variant: "Sold out", and the picker still lets you move on.</li>
<li>A product with more than 250 variants, if the store allows: the last variants can be chosen.</li>
<li>Open <code>?variant=…</code> directly: the page opens on that variant without JavaScript.</li>
<li>Switch quickly between values: the last click wins.</li>
<li>Use only the keyboard: arrow keys move between radios, and focus survives each swap.</li>
<li>In DevTools, check the page HTML contains no full product JSON.</li>
</ol>
<h2>Your checklist for next time</h2>
<ul>
<li><strong>Draw the picker from <code>product.options_with_values</code></strong>, not <code>product.variants</code>.</li>
<li><strong>Read state from the option value</strong>: <code>selected</code>, <code>available</code>, <code>variant</code>.</li>
<li><strong>Send <code>option_values</code> IDs</strong> and let Shopify find the variant.</li>
<li><strong>Read the variant ID from the rendered HTML</strong>, never work it out in JavaScript.</li>
<li><strong>Handle <code>nil</code> variants</strong> as "Unavailable", distinct from "Sold out".</li>
<li><strong>Don't disable unavailable values</strong>; mark and announce them.</li>
<li><strong>Keep <code>?variant=</code> in the address bar.</strong></li>
<li><strong>Watch for <code>product_url</code></strong> and switch the whole section for combined listings.</li>
<li><strong>No <code>product | json</code></strong> and no loops over every variant.</li>
</ul>
<p>That's the series. Next on the path: <a href="../../swatches/where-swatch-data-comes-from/">Color swatches</a>.</p>
