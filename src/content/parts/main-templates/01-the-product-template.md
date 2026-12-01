---
title: "The product template"
part: 1
eyebrow: "Part 1 of 5 · Product"
heading: "The product template"
lede: "The product template has one main product section. Its heading is the product title, its gallery is the media series, and its buy box is the product form."
description: "enabled_on the product template, limit 1, one h1, the product form."
---
<h2>The page a product URL renders</h2>
<p><code>templates/product.json</code> lists the sections of a product URL. One of them is <code>main-product</code>, and it is the section that owns the <code>h1</code>. The gallery is the <a href="../../media/media-not-just-images/">Product media</a> series. The form under the title is the <a href="../../product-form/the-form-that-adds/">product form</a>. Variant radios, when you add them, replace the select and keep <code>name="id"</code>. That replacement is the variant series, which is next.</p>
<h2>Try it yourself</h2>
<ol class="steps">
<li>Open a product URL. The h1 should be the product title.</li>
<li>View the page source. There should be one form whose id is product-form- plus the section id.</li>
<li>Confirm the template does not also contain a second main product section.</li>
</ol>

