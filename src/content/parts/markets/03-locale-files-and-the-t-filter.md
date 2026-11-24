---
title: "Locale files and the t filter"
part: 3
eyebrow: "Part 3 of 6 · Theme words"
heading: "Locale files and the <code>t</code> filter"
lede: "\"Add to cart\", \"Sold out\", \"Showing 3 of 12\": every word the theme itself prints should come from a locale file, so it can be translated without touching code."
description: "\"Add to cart\", \"Sold out\", \"Showing 3 of 12\": every word the theme itself prints should come from a locale file, so it can be translated without touching code."
---
<h2>The files</h2>
<p>Theme translations live in <code>locales/</code>, one JSON file per language, named with language tags: <code>fr.json</code>, <code>pt-BR.json</code>. Exactly one is the default, like <code>en.default.json</code>. Merchants edit them in the admin's language editor, so the theme ships sensible text and the merchant tunes it.</p>
<p class="file">locales/en.default.json</p>

<pre><code>{
  "products": {
    "product": {
      "add_to_cart": "Add to cart",
      "sold_out": "Sold out",
      "low_stock": "Only {{ count }} left",
      "items_in_cart": { "one": "{{ count }} in cart", "other": "{{ count }} in cart" }
    }
  },
  "general": {
    "free_shipping_html": "Free shipping over &lt;strong&gt;{{ amount }}&lt;/strong&gt;"
  }
}</code></pre>

<h2>The <code>t</code> filter</h2>

<pre><code>{{ 'products.product.add_to_cart' | t }}
{{ 'products.product.low_stock' | t: count: v.inventory_quantity }}
{{ 'general.free_shipping_html' | t: amount: settings.free_shipping_threshold | money }}</code></pre>

<ul>
<li><strong>Interpolation</strong>: anything after <code>t:</code> fills a <code>{{ name }}</code> in the text.</li>
<li><strong>Plurals</strong>: pass <code>count</code>, and Shopify picks <code>one</code>, <code>other</code>, or the <code>zero</code>, <code>two</code>, <code>few</code> and <code>many</code> forms languages like Arabic and Polish need.</li>
<li><strong>HTML</strong>: output is escaped, so tags show as text. Keys ending in <code>_html</code> are allowed to contain HTML.</li>
</ul>
<h2>Every series so far, translated</h2>
<p>To keep the code samples readable, this site mostly wrote English straight into Liquid: "Sold out", "Load more", "Size guide". In a real theme, each of those is a <code>t</code> key. It's worth a search through a theme for quoted English words in <code>.liquid</code> files before launching a second language.</p>
<h2>Words in JavaScript</h2>
<p>JavaScript can't call <code>t</code>. Print the strings it needs into the page once:</p>

<pre><code>&lt;script&gt;
  window.themeStrings = {
    addToCart: {{ 'products.product.add_to_cart' | t | json }},
    soldOut: {{ 'products.product.sold_out' | t | json }},
    unavailable: {{ 'products.product.unavailable' | t | json }}
  };
&lt;/script&gt;</code></pre>

<p>Better still, avoid the problem: when HTML comes from section rendering, Liquid has already translated it.</p>
<div class="note"><strong>Two limits worth knowing</strong>Shopify's docs say each locale file can hold up to 3,400 translations. And custom date formats must exist in every locale file: if one language is missing a format you use with <code>date: format:</code>, that language gets a Liquid error.</div>
