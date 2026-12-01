---
title: "The collection template"
part: 3
eyebrow: "Part 3 of 5 · Collection"
heading: "The collection template"
lede: "The collection template's main section is the collection page you already built. Filters and pagination plug into that section. They do not replace it."
description: "main-collection is the collection page series. Filters and pagination are the later series."
---
<h2>The grid you already wrote</h2>
<p><code>templates/collection.json</code> points its main section at <code>main-collection</code>, the file from the <a href="../../collection-page/the-collection-template/">collection page</a> series. The heading is <code>collection.title</code>. The grid paginates <code>collection.products</code> and renders <code>product-card</code>. This series does not write that loop again.</p>
<p>What changes here is the door for the series that follow. The filter form from the Filters series submits to the same collection URL and re-renders this section. The pagination control replaces <code>default_pagination</code> and keeps the <code>paginate</code> tag. Sort stays the select named <code>sort_by</code>.</p>
<pre><code>{
  "sections": {
    "main": { "type": "main-collection", "settings": { "per_page": 24 } }
  },
  "order": ["main"]
}</code></pre>
<p>That is the whole template until a merchant adds a featured collection or a newsletter above or below it. The main section stays in the order.</p>
<h2>Try it yourself</h2>
<ol class="steps">
<li>Open a collection. The h1 should be the collection title, from the earlier series.</li>
<li>Add a multicolumn section above main in the template. The collection grid should remain.</li>
<li>Confirm per_page is a setting on main-collection, not a number written into the template twice.</li>
</ol>

