---
title: "A checklist"
part: 5
eyebrow: "Part 5 of 5 · Checklist"
heading: "A checklist"
lede: "The product section is once on the product template. The collection section is the one the collection page series built. The next series replaces the select with radios."
description: "One h1, limit 1, the shared form and card, and a template that only points at sections."
---
<h2>Before the two templates ship</h2>
<ul>
<li><strong><code>main-product</code> is <code>limit: 1</code></strong> and enabled on the product template.</li>
<li><strong>The h1 is <code>product.title</code></strong>, escaped. The price uses <code>money</code>.</li>
<li><strong>The form and the gallery are the snippets</strong> from the product form and media series, with <code>product</code> passed in.</li>
<li><strong><code>main-collection</code> is the collection page section.</strong> Filters and pagination plug into it.</li>
<li><strong>The JSON template lists sections and an order.</strong> The loops stay in the section files.</li>
</ul>

<p>That's the series. That completes level 5. Next on the path, level 6: <a href="../../variants/options-values-and-variants/">The variant switcher</a>.</p>
