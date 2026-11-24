---
title: "Several sections, and their IDs"
part: 2
eyebrow: "Part 2 of 6 · Sections and IDs"
heading: "Several sections at once, and finding their IDs"
lede: "One section per request is fine for a dropdown. Most real updates touch two or three parts of the page. And before you can ask for a section, you need its ID, which isn't always its file name."
description: "One section per request is fine for a dropdown. Most real updates touch two or three parts of the page. And before you can ask for a section, you need its ID, which isn't always its file name."
---
<h2><code>section_id</code> and <code>sections</code></h2>
<p>There are two parameters, and they answer differently:</p>
<div class="tablewrap"><table>
<tr><th></th><th><code>section_id</code></th><th><code>sections</code></th></tr>
<tr><td>How many</td><td>One</td><td>Up to five</td></tr>
<tr><td>Looks like</td><td><code>?section_id=a</code></td><td><code>?sections=a,b</code> or <code>?sections[]=a&amp;sections[]=b</code></td></tr>
<tr><td>Answers with</td><td>Plain HTML</td><td>JSON: each ID mapped to its HTML</td></tr>
<tr><td>Unknown section</td><td><code>404</code></td><td>That ID comes back as <code>null</code>, still <code>200</code></td></tr>
</table></div>

<pre><code>const response = await fetch(window.location.pathname + '?sections=cart-icon-bubble,cart-drawer');
const sections = await response.json();
// { "cart-icon-bubble": "&lt;div id=\"shopify-section-cart-icon-bubble\" …", "cart-drawer": "…" }</code></pre>

<p>Look at the last row of the table again. With <code>sections</code>, a typo doesn't fail loudly. You get <code>200</code> and a <code>null</code>, so always check each value before using it.</p>
<h2>Static IDs and dynamic IDs</h2>
<p>This is the part that confuses people. A section's ID depends on how it got onto the page:</p>
<div class="tablewrap"><table>
<tr><th>How the section is used</th><th>Its ID</th><th>Example</th></tr>
<tr><td>Requested or included by file name (a "static" section)</td><td>The file name</td><td><code>cart-drawer</code></td></tr>
<tr><td>Added to a JSON template in the theme editor</td><td>Generated, one per placement</td><td><code>template--5678__main</code></td></tr>
<tr><td>Added to a section group, like the header group</td><td>Generated, one per placement</td><td><code>sections--1234__header</code></td></tr>
</table></div>
<p>Generated IDs differ from store to store and change if the merchant removes a section and adds it again. So the rule is:</p>
<div class="note"><strong>Never type a generated ID into your JavaScript</strong>Read it from the page. Liquid knows it as <code>{{ section.id }}</code>, so print it into the HTML and pick it up from there.</div>
<h2>Reading the ID from the page</h2>
<p class="file">sections/main-product.liquid</p>

<pre><code>&lt;product-info data-section-id="<mark>{{ section.id }}</mark>" data-url="{{ product.url }}"&gt;
  …
&lt;/product-info&gt;</code></pre>

<p class="file">assets/product-info.js (simplified)</p>

<pre><code>const sectionId = this.dataset.sectionId;            // "template--5678__main"
const url = `${this.dataset.url}?variant=${variantId}&amp;section_id=${sectionId}`;</code></pre>

<p>If you can't add an attribute, the wrapper works too. Every section sits inside <code>&lt;div id="shopify-section-…"&gt;</code>, so the ID is that <code>id</code> without its prefix:</p>

<pre><code>const wrapper = element.closest('.shopify-section');
const sectionId = wrapper.id.replace('shopify-section-', '');</code></pre>

<h2>Handling the answer</h2>

<pre><code>const response = await fetch(url);
if (!response.ok) throw new Error(`Section request failed: ${response.status}`);

const sections = await response.json();
for (const [id, html] of Object.entries(sections)) {
  if (html === null) {
    console.warn(`Section "${id}" didn't render`);
    continue;
  }
  // swap it in (Part 4)
}</code></pre>

<div class="note"><strong>Recap</strong><code>section_id</code> gives you one section as HTML. <code>sections</code> gives you up to five as JSON. Static sections use their file name; placed sections use a generated ID you read from <code>section.id</code>, never hard-code.</div>
