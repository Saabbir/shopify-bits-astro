---
title: "Reviews checklist"
part: 4
eyebrow: "Part 4 of 4 · Checklist"
heading: "A reviews checklist"
lede: "Draw the average from the metafield. Leave the written reviews to the app. Only publish structured data for a rating you actually have."
description: "Draw the average from the metafield. Leave the written reviews to the app. Only publish structured data for a rating you actually have."
---
<h2>Structured data stays in one product</h2>
<p>The <a href="../../seo/structured-data/">SEO series</a> uses the <code>structured_data</code> filter, which describes the product and does not include the rating. A second script that is only an <code>AggregateRating</code>, or a second <code>Product</code>, gives search engines two stories. If the review app already prints the rating inside its own product data, leave it. If you add <code>aggregateRating</code> yourself, it has to live inside that one product object, so the filter's script comes out rather than sitting beside it.</p>
<h2>Before you ship it</h2>
<ul>
<li><strong>Confirm the app writes <code>reviews.rating</code> and <code>reviews.rating_count</code></strong> before depending on them.</li>
<li><strong>Read <code>.value.rating</code> and <code>.value.scale_max</code>.</strong> Printing the metafield prints JSON.</li>
<li><strong>One accessible name</strong> ("4.5 out of 5"), with decorative stars hidden from assistive tech.</li>
<li><strong>Share the summary snippet</strong> between the card and the product page.</li>
<li><strong>The written list is an app block</strong>, not a pasted script.</li>
<li><strong>Aggregate rating lives inside the one product structured-data object</strong>, and only when the count metafield is present. No second Product script, and no invented 5 stars.</li>
</ul>
<p>That's the series. Next on the path: <a href="../../forms/the-contact-form/">Forms and theme UI patterns</a>.</p>
