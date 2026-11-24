---
title: "Rendering them with a section"
part: 2
eyebrow: "Part 2 of 6 · On the product page"
heading: "Rendering recommendations with a section"
lede: "The recommendations URL has an HTML version too. It renders one of your sections with a special Liquid object, so recommended products look exactly like every other product card in the theme."
description: "The recommendations URL has an HTML version too. It renders one of your sections with a special Liquid object, so recommended products look exactly like every other product card in the theme."
---
<h2>The HTML version of the URL</h2>
<p>Drop the <code>.json</code> and add a <code>section_id</code>:</p>

<pre><code>/recommendations/products?<mark>section_id=product-recommendations</mark>&amp;product_id=8123456789012&amp;limit=4</code></pre>

<p>Shopify renders that section with a <code>recommendations</code> object filled in. This is the Section Rendering API again, with one extra object.</p>
<h2>The <code>recommendations</code> object</h2>
<div class="tablewrap"><table>
<tr><th>Property</th><th>What it holds</th></tr>
<tr><td><code>recommendations.performed?</code></td><td><code>true</code> only when the section is rendered through the recommendations URL</td></tr>
<tr><td><code>recommendations.products</code></td><td>The recommended products, as normal Liquid product objects</td></tr>
<tr><td><code>recommendations.products_count</code></td><td>How many there are; can be 0</td></tr>
<tr><td><code>recommendations.intent</code></td><td><code>related</code> or <code>complementary</code></td></tr>
</table></div>
<p>Look at the first row. When the product page loads normally, the same section renders with <code>performed?</code> set to <code>false</code> and no products. Recommendations only exist when you ask for them through their URL.</p>
<h2>The section</h2>
<p class="file">sections/product-recommendations.liquid (trimmed)</p>

<pre><code>&lt;product-recommendations
  data-url="{{ routes.product_recommendations_url }}?section_id={{ section.id }}&amp;product_id={{ product.id }}&amp;limit=4"&gt;

  {%- if recommendations.performed? and recommendations.products_count &gt; 0 -%}
    &lt;h2&gt;
      {%- if recommendations.intent == 'complementary' -%}Pair it with{%- else -%}You may also like{%- endif -%}
    &lt;/h2&gt;
    &lt;ul class="grid"&gt;
      {%- for product in recommendations.products -%}
        &lt;li&gt;{%- render 'product-card', product: product -%}&lt;/li&gt;
      {%- endfor -%}
    &lt;/ul&gt;
  {%- endif -%}
&lt;/product-recommendations&gt;</code></pre>

<p>On first load it's an empty shell holding a <code>data-url</code>. <code>routes.product_recommendations_url</code> is the locale-aware path to <code>/recommendations/products</code>, and <code>section.id</code> means it works wherever the merchant places the section.</p>
<h2>Filling it in</h2>
<div class="flow">
<div class="step"><b>1. Page loads</b>The empty shell, with its <code>data-url</code>.</div>
<div class="arrow">→</div>
<div class="step"><b>2. Scrolls near</b>An <code>IntersectionObserver</code> notices.</div>
<div class="arrow">→</div>
<div class="step"><b>3. Fetch</b>The recommendations URL.</div>
<div class="arrow">→</div>
<div class="step"><b>4. Swap</b>The filled section replaces the shell.</div>
</div>
<p class="file">assets/product-recommendations.js (simplified)</p>

<pre><code>class ProductRecommendations extends HTMLElement {
  connectedCallback() {
    const observer = new IntersectionObserver(async ([entry]) =&gt; {
      if (!entry.isIntersecting) return;
      observer.disconnect();

      const html = await (await fetch(this.dataset.url)).text();
      const fresh = new DOMParser().parseFromString(html, 'text/html')
        .querySelector('product-recommendations');

      if (fresh &amp;&amp; fresh.innerHTML.trim()) this.innerHTML = fresh.innerHTML;
      else this.remove();                   // nothing to recommend: hide the block
    }, { rootMargin: '0px 0px 400px 0px' });

    observer.observe(this);
  }
}
customElements.define('product-recommendations', ProductRecommendations);</code></pre>

<p>Waiting until the block is near the screen means shoppers who never scroll that far never pay for the request. And if Shopify has nothing to recommend, the block removes itself instead of leaving an empty heading.</p>
