---
title: "A collection page checklist"
part: 5
eyebrow: "Part 5 of 5 · Checklist"
heading: "A collection page checklist"
lede: "The page is the collection's title, its image, and one grid of the shared card. Filters, pagination styles, and quick buy plug into this file. They do not replace it."
description: "One main section on the collection template, a paginated grid of product-card, an empty state when the count is zero, and sort from collection.sort_options."
---
<h2>Before the template is done</h2>
<ul>
<li><strong>The section is limited to the collection template.</strong> The <code>h1</code> is <code>collection.title</code>. The description is the admin HTML.</li>
<li><strong>The grid paginates <code>collection.products</code></strong> and renders <code>product-card</code>. A featured row on another page uses <code>limit</code>, not <code>paginate</code>.</li>
<li><strong>A count of 0 renders a sentence</strong>, and still renders the title. A filter that matches nothing is the Filters series.</li>
<li><strong>Sort uses <code>collection.sort_options</code></strong> and submits <code>sort_by</code>. The option name is escaped.</li>
<li><strong><code>collection.image</code> is checked for blank</strong>, given a ratio, and loaded eager when it is the main image. Cards under it are lazy.</li>
<li><strong>The card snippet is the one from the snippet series.</strong> Badges, swatches, and quick buy add themselves to that snippet later.</li>
</ul>
<p>That's the page search and filters both start from. Next on the path: <a href="../../search/what-happens-when-you-search/">Search, step by step</a>.</p>
