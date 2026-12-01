---
title: "A preset and a checklist"
part: 5
eyebrow: "Part 5 of 5 · Checklist"
heading: "A preset and a checklist"
lede: "The preset ships a heading and no collection, so the empty sentence is what a new section shows until the merchant picks one."
description: "Preset the heading. Require a collection. Use the shared card. Do not paginate."
---
<h2>Before the row is done</h2>
<pre><code>"presets": [{ "name": "Featured collection", "settings": { "heading": "Featured" } }]</code></pre>
<ul>
<li><strong>A missing collection and an empty collection are different sentences.</strong></li>
<li><strong>The loop uses <code>limit</code>.</strong> It does not paginate.</li>
<li><strong>Every card is <code>product-card</code></strong>, with <code>show_vendor</code> and <code>eager</code> passed in.</li>
<li><strong>View all uses <code>collection.url</code>.</strong></li>
<li><strong>A carousel reuses <code>theme-swiper</code></strong> around those cards. It does not fork the markup.</li>
</ul>

<p>Next on the path: <a href="../../collection-list/what-the-section-is-for/">Collection list</a>.</p>
