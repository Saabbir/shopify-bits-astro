---
title: "The row"
part: 4
eyebrow: "Part 4 of 5 · Layout"
heading: "The row"
lede: "The list is a grid that can collapse to a slider on a phone, using the same links."
description: "A grid of collections. On a small screen the slider element can wrap the same list."
---
<h2>A grid of doors</h2>
<pre><code>.collection-list { display: grid; grid-template-columns: repeat(auto-fit, minmax(160px, 1fr)); gap: 16px; }
.collection-list img { width: 100%; aspect-ratio: 1; object-fit: cover; }</code></pre>
<p>The ratio is reserved before the file arrives. If the merchant wants the row to swipe on a phone, wrap the list in <code>theme-swiper</code> only under that breakpoint, the way the Sliders series splits a grid from a slider. The links stay real links. A drag must not swallow the click.</p>
<h2>Try it yourself</h2>
<ol class="steps">
<li>Resize the window. The cards should wrap, and no card should overflow the page.</li>
<li>Tab through the list. Each stop should be a collection link with the collection's name.</li>
<li>Reload the section in the editor after changing the list. The new collection should appear and the removed one should be gone.</li>
</ol>

