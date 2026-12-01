---
title: "Where each series plugs in"
part: 4
eyebrow: "Part 4 of 5 · The seams"
heading: "Where each series plugs in"
lede: "Media, the form, variants, filters, and pagination each have one file they own. The templates only point at the sections."
description: "The product template hosts media and the form. The collection template hosts the grid, filters, and pagination."
---
<h2>One owner per piece</h2>
<div class="tablewrap"><table>
<thead><tr><th>Piece</th><th>File</th><th>Series</th></tr></thead>
<tbody>
<tr><td>Product title and form</td><td><code>sections/main-product.liquid</code></td><td>This one, and the product form</td></tr>
<tr><td>Gallery</td><td><code>snippets/product-media.liquid</code></td><td>Product media</td></tr>
<tr><td>Variant radios</td><td>inside the product form</td><td>The variant switcher</td></tr>
<tr><td>Collection grid</td><td><code>sections/main-collection.liquid</code></td><td>The collection page</td></tr>
<tr><td>Filters</td><td>a form in that section</td><td>Filters</td></tr>
<tr><td>Pagination</td><td>replaces <code>default_pagination</code></td><td>Pagination</td></tr>
</tbody>
</table></div>
<p>A JSON template holds instance ids and settings. It does not hold the loop. When a series says to change the grid, the change is in the section, and every template that uses that section gets it.</p>
<h2>Try it yourself</h2>
<ol class="steps">
<li>Change the card snippet. Both the collection page and a featured collection should change.</li>
<li>Change the product form snippet. The product page and a featured product should change.</li>
<li>Add a setting in the section, then set it in the JSON template. The template should store the value, not the markup.</li>
</ol>

