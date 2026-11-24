---
title: "Load more, without losing your place"
part: 3
eyebrow: "Part 3 of 5 · Load more"
heading: "\"Load more\", without losing your place"
lede: "The Section Rendering series built a \"Load more\" button. This part fixes the problems that show up once real shoppers use it: focus, announcements, reloads and shared links."
description: "The Section Rendering series built a \"Load more\" button. This part fixes the problems that show up once real shoppers use it: focus, announcements, reloads and shared links."
---
<h2>Quick recap</h2>
<p>The button carries <code>paginate.next.url</code>. Clicking it fetches that URL with <code>section_id</code>, appends the new cards to the grid, and replaces itself with the next button (see <a href="../../sections/patterns-youll-build-with-it/">Section Rendering, Part 5</a>). Now the details.</p>
<h2>1. Move focus to the new products</h2>
<p>A keyboard user presses "Load more", the button is replaced, and focus falls back to the top of the page. Send it to the first new product instead:</p>

<pre><code>const firstNew = newCards[0]?.querySelector('a');
firstNew?.focus({ preventScroll: true });</code></pre>

<h2>2. Say what happened</h2>
<p>Screen-reader users don't see the grid grow. A polite live region tells them:</p>

<pre><code>&lt;p id="load-status" class="visually-hidden" aria-live="polite"&gt;&lt;/p&gt;</code></pre>

<pre><code>document.getElementById('load-status').textContent =
  `Showing ${grid.children.length} of ${grid.dataset.total} products`;</code></pre>

<p>Print <code>data-total="{{ paginate.items }}"</code> on the grid so JavaScript knows the total.</p>
<h2>3. Refresh shouldn't send them back to the start</h2>
<p>The shopper has loaded three pages and taps a product. When they come back, they expect to see the same long list, near the same product. Two options:</p>
<div class="tablewrap"><table>
<tr><th>Approach</th><th>How</th><th>Trade-off</th></tr>
<tr><td>Update the URL to the last page loaded</td><td><code>history.replaceState</code> with <code>?page=3</code></td><td>A refresh shows only page 3, so add a "Load previous" button at the top</td></tr>
<tr><td>Remember in the session</td><td>Store pages loaded and scroll position in <code>sessionStorage</code>; on return, load them again</td><td>More code; only that tab remembers</td></tr>
</table></div>
<p>The first is simpler and gives shareable links. The "Load previous" button is the same idea in reverse, using <code>paginate.previous.url</code> and <code>prepend</code>:</p>

<pre><code>{%- if paginate.previous -%}
  &lt;button data-load-previous data-url="{{ paginate.previous.url }}"&gt;Load previous&lt;/button&gt;
{%- endif -%}</code></pre>

<h2>4. Keep a real link underneath</h2>
<p>Make the button an <code>&lt;a href="{{ paginate.next.url }}"&gt;</code> styled as a button, and intercept the click in JavaScript. Without JavaScript, and for search engines, it's a normal link to the next page. Part 5 comes back to why that matters.</p>
