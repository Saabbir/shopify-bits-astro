---
title: "Liquid doesn't escape for you"
part: 1
eyebrow: "Part 1 of 5 · Escaping"
heading: "Liquid doesn't escape for you"
lede: "The most important security fact about theme code fits in one line: <code>{{ product.title }}</code> prints exactly what's stored, markup and all. Whether that's safe depends on where it lands."
description: "The most important security fact about theme code fits in one line: {{ product.title }} prints exactly what's stored, markup and all. Whether that's safe depends on where it lands."
---
<h2>The rule</h2>
<p>Shopify's own security guide says it directly: Liquid doesn't escape output, so <code>{{ product.title }}</code> emits raw markup, and every value must be escaped for the context it renders in.</p>
<p>If a product title, a metafield or a setting contains <code>&lt;img src=x onerror=…&gt;</code>, and the theme prints it raw, the browser runs it. Most of the time the value is harmless; security is about the time it isn't.</p>
<h2>One filter per context</h2>
<div class="tablewrap"><table>
<tr><th>Where the value lands</th><th>Use</th><th>Example</th></tr>
<tr><td>HTML text</td><td><code>escape</code></td><td><code>&lt;h1&gt;{{ product.title | escape }}&lt;/h1&gt;</code></td></tr>
<tr><td>An attribute</td><td><code>escape</code>, and always quote the attribute</td><td><code>alt="{{ image.alt | escape }}"</code></td></tr>
<tr><td>Inside <code>&lt;script&gt;</code></td><td><code>json</code>, with no extra quotes</td><td><code>const title = {{ product.title | json }};</code></td></tr>
<tr><td>A URL parameter</td><td><code>url_encode</code></td><td><code>href="/search?q={{ terms | url_encode }}"</code></td></tr>
<tr><td>A whole URL from a setting</td><td>Check it starts with <code>https://</code> or <code>/</code></td><td>Reject <code>javascript:</code> and odd schemes</td></tr>
<tr><td>Inside <code>&lt;style&gt;</code></td><td>No filter makes it safe</td><td>Validate CSS when it's saved; never put it in a <code>style</code> attribute</td></tr>
<tr><td>Rich text metafields</td><td><code>metafield_tag</code></td><td><code>{{ product.metafields.custom.care | metafield_tag }}</code></td></tr>
</table></div>
<h3>Why <code>json</code> and not <code>escape</code> in scripts</h3>
<p>Shopify's guide explains that HTML escaping doesn't stop a value breaking out of a JavaScript string, while <code>json</code> encodes <code>&lt;</code>, <code>&gt;</code> and <code>&amp;</code> so the value can't close the <code>&lt;script&gt;</code> element either. It also adds the quotes, which is why you don't write your own.</p>

<pre><code><span class="del">const title = "{{ product.title | escape }}";   // a quote or a newline breaks out</span>
<span class="add">const title = {{ product.title | json }};         // always a valid, safe string</span></code></pre>

<h2>A note about this site</h2>
<p>To keep them short, many code samples in earlier series print values like <code>{{ product.title }}</code> or <code>{{ block.settings.heading }}</code> without a filter. In real theme code, apply this table to every one of them. It's a habit, not a review step: filter at the moment you type the output.</p>
<div class="note"><strong>Who writes the values?</strong>Not only the merchant. Staff, apps, translators and imports all write product data and settings; shoppers write search terms, cart properties and form fields. Part 2 looks at the values shoppers control.</div>
