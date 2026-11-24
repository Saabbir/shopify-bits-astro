---
title: "Switching with option_values"
part: 4
eyebrow: "Part 4 of 6 · Switching"
heading: "Switching variants with <code>option_values</code>"
lede: "The shopper clicks \"L\". The browser doesn't know which variant that is, and doesn't need to. It sends the chosen option value IDs to Shopify and gets back the product section for exactly that choice."
description: "The shopper clicks \"L\". The browser doesn't know which variant that is, and doesn't need to. It sends the chosen option value IDs to Shopify and gets back the product section for exactly that choice."
---
<h2>The URL parameter</h2>
<p>Product pages accept an <code>option_values</code> parameter: a comma-separated list of option value IDs.</p>

<pre><code>/products/linen-overshirt?<mark>option_values=1001,2003</mark>&amp;section_id=template--5678__main</code></pre>

<p>Shopify picks the variant that matches, and the section renders as if it were selected: price, image, stock, every button's state, everything. This is the Section Rendering API from earlier, with one new parameter.</p>
<h2>The flow</h2>
<div class="flow">
<div class="step"><b>1. Change</b>A radio is clicked.</div>
<div class="arrow">→</div>
<div class="step"><b>2. Collect IDs</b>From every checked radio's <code>data-option-value-id</code>.</div>
<div class="arrow">→</div>
<div class="step"><b>3. Fetch</b><code>?section_id=…&amp;option_values=…</code></div>
<div class="arrow">→</div>
<div class="step"><b>4. Swap</b>Picker, price, media, buy button.</div>
<div class="arrow">→</div>
<div class="step"><b>5. Sync</b>The form's <code>id</code> and the address bar.</div>
</div>
<h2>The code</h2>
<p class="file">assets/variant-picker.js</p>

<pre><code>class VariantPicker extends HTMLElement {
  connectedCallback() {
    this.addEventListener('change', () =&gt; this.update());
  }

  async update() {
    const ids = [...this.querySelectorAll('input:checked')]
      .map((input) =&gt; input.dataset.optionValueId);
    const { sectionId, url } = this.dataset;

    this.controller?.abort();
    this.controller = new AbortController();

    const response = await fetch(
      `${url}?section_id=${sectionId}&amp;option_values=${ids.join(',')}`,
      { signal: this.controller.signal }
    ).catch(() =&gt; null);
    if (!response?.ok) return;

    const page = new DOMParser().parseFromString(await response.text(), 'text/html');
    const focusedId = document.activeElement?.id;

    for (const selector of [`#price-${sectionId}`, `#media-${sectionId}`, `#buy-${sectionId}`, 'variant-picker']) {
      const next = page.querySelector(selector);
      if (next) document.querySelector(selector)?.replaceWith(next);
    }
    if (focusedId) document.getElementById(focusedId)?.focus();

    const variantId = page.querySelector(`#buy-${sectionId} input[name="id"]`)?.value;
    if (variantId) {
      const pageUrl = new URL(window.location.href);
      pageUrl.searchParams.set('variant', variantId);
      history.replaceState({}, '', pageUrl);
    }
  }
}
customElements.define('variant-picker', VariantPicker);</code></pre>

<p>Everything from the Section Rendering series is here: abort the stale request, swap only the parts that change, restore focus, and keep the URL honest. The new <code>&lt;variant-picker&gt;</code> that arrives comes to life by itself, because it's a custom element.</p>
<h2>Where the variant ID comes from</h2>
<p>Notice JavaScript never works out the variant. It reads it from the new buy-button HTML, which Liquid rendered:</p>
<p class="file">snippets/buy-buttons.liquid</p>

<pre><code>{%- assign variant = product.selected_or_first_available_variant -%}
&lt;div id="buy-{{ section.id }}"&gt;
  {%- if variant -%}
    &lt;input type="hidden" name="id" value="{{ variant.id }}" form="product-form-{{ section.id }}"&gt;
    &lt;button type="submit" form="product-form-{{ section.id }}" {% unless variant.available %}disabled{% endunless %}&gt;
      {%- if variant.available -%}Add to cart{%- else -%}Sold out{%- endif -%}
    &lt;/button&gt;
  {%- else -%}
    &lt;button type="button" disabled&gt;Unavailable&lt;/button&gt;
  {%- endif -%}
&lt;/div&gt;</code></pre>

<div class="note"><strong>When the combination doesn't exist</strong>Shopify's docs say that if the chosen values match no variant, both <code>product.selected_or_first_available_variant</code> and <code>product.selected_variant</code> return <code>null</code>. That's the <code>else</code> branch above: no <code>id</code> to submit, and an "Unavailable" button.</div>
