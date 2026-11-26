---
title: "Where reviews come from"
part: 1
eyebrow: "Part 1 of 4 · The data"
heading: "There is no reviews object"
lede: "Liquid can print a product's title and price without help. It cannot print a review unless an app has stored one where the theme can read it."
description: "Liquid can print a product's title and price without help. It cannot print a review unless an app has stored one where the theme can read it."
---
<h2>Two ways an app shows up</h2>
<div class="tablewrap"><table>
<tr><th></th><th>Standard metafields</th><th>An app block</th></tr>
<tr><td>What you get</td><td>A rating and a count on the product</td><td>Whatever UI the app ships, usually the full list of reviews</td></tr>
<tr><td>The theme</td><td>Reads <code>product.metafields.reviews</code> and draws the summary</td><td>Offers a block the merchant places. The theme doesn't open the app's markup</td></tr>
<tr><td>When it appears</td><td>With the rest of the page, no app script required for the number</td><td>When the app's script runs</td></tr>
</table></div>
<p>The standard namespace is <code>reviews</code>. <code>reviews.rating</code> is a rating metafield. <code>reviews.rating_count</code> is the number of ratings. Shopify Product Reviews writes these. Other apps often do too, and some don't. If the metafields are empty, the app is keeping reviews to itself, and Part 3's block is the only honest option. Confirm the namespace in the admin before writing the snippet.</p>
<h2>The rating object</h2>
<p>Outputting <code>product.metafields.reviews.rating</code> prints the stored JSON. The number lives on <code>.value</code>.</p>
<div class="tablewrap"><table>
<tr><th>Property</th><th>Meaning</th></tr>
<tr><td><code>rating.value.rating</code></td><td>The average, such as 4.5</td></tr>
<tr><td><code>rating.value.scale_max</code></td><td>The top of the scale, usually 5</td></tr>
<tr><td><code>rating.value.scale_min</code></td><td>The bottom, usually 0 or 1</td></tr>
</table></div>
<p>Part 2 turns that into something a shopper can see without waiting for a third-party script. The <a href="../../content/metafields-and-metaobjects/">metafields series</a> is the general shape, if this is the first rating you've met.</p>
