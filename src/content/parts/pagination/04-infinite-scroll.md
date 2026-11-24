---
title: "Infinite scroll"
part: 4
eyebrow: "Part 4 of 5 · Infinite scroll"
heading: "Infinite scroll, and when not to use it"
lede: "Infinite scroll is \"Load more\" pressed for you when the shopper nears the bottom. It feels smooth, and it causes real problems. Here's how to build it with the problems handled."
description: "Infinite scroll is \"Load more\" pressed for you when the shopper nears the bottom. It feels smooth, and it causes real problems. Here's how to build it with the problems handled."
---
<h2>The mechanism</h2>
<p>Put a small marker element after the grid. When it comes near the screen, load the next page:</p>

<pre><code>const sentinel = document.getElementById('grid-end');
let loading = false;

const observer = new IntersectionObserver(async ([entry]) =&gt; {
  if (!entry.isIntersecting || loading) return;
  const next = document.querySelector('[data-next-page]');
  if (!next) return observer.disconnect();            // last page
  loading = true;
  await loadPage(next.href);                          // the "Load more" code from Part 3
  loading = false;
}, { rootMargin: '0px 0px 600px 0px' });             // start 600px before the end

observer.observe(sentinel);</code></pre>

<p>The <code>loading</code> flag stops a second request starting while the first is still on its way, the same kind of race the Cart series dealt with.</p>
<h2>The problems</h2>
<div class="tablewrap"><table>
<tr><th>Problem</th><th>Fix</th></tr>
<tr><td>The footer can never be reached: it keeps running away</td><td>Load automatically for 2 or 3 pages, then show a "Load more" button</td></tr>
<tr><td>Keyboard users tab through hundreds of products to reach anything after the grid</td><td>A "Skip to footer" link before the grid, and the button switch above</td></tr>
<tr><td>Back from a product page lands at the top</td><td>Store pages loaded and scroll position (Part 5)</td></tr>
<tr><td>Shoppers can't tell how far through they are</td><td>"Showing 72 of 340" near the bottom</td></tr>
<tr><td>The page gets heavy on a phone</td><td>Lazy-load images (<code>loading="lazy"</code>) and keep card markup lean</td></tr>
</table></div>
<h2>Which to choose</h2>
<div class="tablewrap"><table>
<tr><th>Pattern</th><th>Good for</th></tr>
<tr><td>Numbered pages</td><td>Large catalogues, shoppers comparing and coming back, B2B</td></tr>
<tr><td>Load more</td><td>Most fashion and lifestyle stores: browsing, with control</td></tr>
<tr><td>Infinite scroll, switching to a button</td><td>Image-led browsing on mobile, small catalogues</td></tr>
</table></div>
<p>Whichever you choose, the URL-based pages from Part 1 stay underneath. The JavaScript only changes how they're fetched.</p>
