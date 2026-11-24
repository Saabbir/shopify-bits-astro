---
title: "The 520 results bug"
part: 5
eyebrow: "Part 5 of 6 · The bug"
heading: "The Wax London \"520 results\" bug"
lede: "Now everything clicks into place. Here's what the client saw, how we tracked it down step by step, what changed, and how we fixed it."
description: "Now everything clicks into place. Here's what the client saw, how we tracked it down step by step, what changed, and how we fixed it."
---
<h2>What the client reported</h2>
<p>Searching <code>mars puffer jacket red</code> showed <strong>520 results</strong>, and the Mars Red Puffer Jacket wasn't among the first results. In fact, <em>every</em> search seemed to show about 520 results, which is roughly every product on the store.</p>
<h2>How we tracked it down</h2>
<h3>Step 1: check the theme code</h3>
<p>We looked at the search template and git history first. Nothing in <code>main-search.liquid</code>, <code>predictive-search.liquid</code> or the search part of <code>theme.js</code> had changed in months. So the theme hadn't broken itself. Something outside it had changed.</p>
<h3>Step 2: try the plain search page</h3>
<p>Using the URL from Part 1, with no <code>*</code>:</p>

<pre><code>/search?q=mars puffer jacket red&amp;type=product   →  <span class="add">13 results</span></code></pre>

<p>13 results, not 520. So Shopify's search itself was working.</p>
<h3>Step 3: try what predictive search sends</h3>
<p>Same query, with the <code>*</code> that our theme adds (Part 2):</p>

<pre><code>/search?q=mars puffer jacket red<span class="del">*</span>&amp;type=product  →  <span class="del">519 results</span></code></pre>

<p>There it was. One character turned 13 results into the whole catalogue.</p>
<h3>Step 4: prove it's the <code>*</code>, not the words</h3>
<p>We searched for complete nonsense, with and without the star:</p>
<div class="tablewrap"><table>
<tr><th>Query</th><th>Without <code>*</code></th><th>With <code>*</code></th></tr>
<tr><td><code>zzzxqv</code></td><td class="num good">No results</td><td class="num bad">519</td></tr>
<tr><td><code>mars</code></td><td class="num good">11</td><td class="num bad">519</td></tr>
<tr><td><code>puffer jacket</code></td><td class="num good">sensible</td><td class="num bad">519</td></tr>
<tr><td><code>mars puffer jacket red</code></td><td class="num good">13</td><td class="num bad">519</td></tr>
</table></div>
<p>A made-up word with a <code>*</code> on the end returned every product. That's the smoking gun. Right now, Shopify treats a query ending in <code>*</code> as "match everything".</p>
<h2>Why the client saw it on the results page too</h2>
<p>This is where Parts 1 and 2 come together:</p>
<ol class="steps">
<li>The shopper types <code>mars puffer jacket red</code>.</li>
<li>Predictive search requests <code>q=mars puffer jacket red*</code>. The dropdown says "519 results".</li>
<li>Enter is disabled (search mode is <code>product,article</code>), so the shopper clicks <strong>View all</strong>.</li>
<li>View all is built from <code>search.terms</code>, which still has the <code>*</code> on the end.</li>
<li>The full search page loads with <code>q=…red*</code>. The <code>*</code> is hidden from the heading, so it just shows "519 results for mars puffer jacket red".</li>
</ol>
<p>From the shopper's side, "search returns everything" looked like a total search failure. Really, it was one character travelling from the dropdown to the results page.</p>
<h2>What changed on Shopify's side?</h2>
<p>We know <em>what</em> changed: a trailing <code>*</code> used to mean "prefix match the last word", and now it makes the search return the whole catalogue. Our theme didn't change, so the change happened inside Shopify's search.</p>
<div class="note"><strong>What we don't know yet</strong>When we looked, we couldn't find a Shopify changelog entry that announces or explains this. Our explanation comes from testing, not from Shopify's notes. Shopify updates its search engine regularly, and an undocumented change to how raw query text is read is the likely story. That's also the general lesson: lean on documented options (like <code>options[prefix]=last</code>) rather than special characters in the query text.</div>
<h2>The fix (three lines)</h2>
<p>Stop putting <code>*</code> in the query. Use the documented prefix option instead, both for the dropdown and for View all.</p>
<p class="file">assets/theme.js</p>

<pre><code><span class="del">- encodeURIComponent(this.lastInputValue), "*&amp;type=product")</span>
<span class="add">+ encodeURIComponent(this.lastInputValue), "&amp;options%5Bprefix%5D=last&amp;type=product")</span></code></pre>

<p>The same change is made to the second fetch, the one that loads journal articles.</p>
<p class="file">sections/predictive-search.liquid</p>

<pre><code><span class="del">- ?q={{ search.terms }}&amp;type=...</span>
<span class="add">+ ?q={{ search.terms | remove: '*' | url_encode }}&amp;options%5Bprefix%5D=last&amp;type=...</span></code></pre>

<p>Each part of the new View all link does one job:</p>
<ul>
<li><code>remove: '*'</code> is a safety net. If a <code>*</code> ever sneaks in, it's removed.</li>
<li><code>url_encode</code> makes spaces and symbols URL-safe. The old link skipped this.</li>
<li><code>options%5Bprefix%5D=last</code> keeps the same matching behaviour on the full results page.</li>
</ul>
<h2>The second, separate problem</h2>
<p>Even with correct counts, the Mars puffers sit near the <em>bottom</em> of the list (10th and 11th of 11 for "mars"). That's the ranking pass from Part 4. They do match, but Shopify scores Marsden and other products higher. The theme can't change that. The fix is a <strong>boost</strong> or <strong>synonym</strong> in Search &amp; Discovery, which is the merchant's call.</p>
