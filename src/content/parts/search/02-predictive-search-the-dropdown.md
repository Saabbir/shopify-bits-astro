---
title: "Predictive search, the dropdown"
part: 2
eyebrow: "Part 2 of 6 · Predictive search"
heading: "Predictive search: results while you type"
lede: "\"Predictive search\" is the dropdown that fills with products before you press Enter. It sounds clever, but underneath it's the same search page from Part 1, fetched quietly in the background."
description: "\"Predictive search\" is the dropdown that fills with products before you press Enter. It sounds clever, but underneath it's the same search page from Part 1, fetched quietly in the background."
---
<div class="demo" aria-hidden="true">
<div class="bar">mars puffer<span class="caret"></span></div>
<div class="meta"><span>13 results</span><span>View all</span></div>
<div class="items">
<div class="item"><div class="ph"></div>Mason · Red Peached Canvas Work Jacket</div>
<div class="item"><div class="ph"></div>Marsden · Dark Navy Twill Jacket</div>
<div class="item"><div class="ph"></div>Wilde · Red Fluffy Wool Crewneck</div>
</div>
</div>
<h2>The five steps</h2>
<div class="flow">
<div class="step"><b>1. You type</b>Each key press fires an <code>input</code> event.</div>
<div class="arrow">→</div>
<div class="step"><b>2. Wait a moment</b>The theme waits until you stop typing (a "debounce").</div>
<div class="arrow">→</div>
<div class="step"><b>3. Fetch</b>JavaScript requests <code>/search?…&amp;section_id=predictive-search</code>.</div>
<div class="arrow">→</div>
<div class="step"><b>4. Shopify renders</b>It returns ready-made HTML for one section.</div>
<div class="arrow">→</div>
<div class="step"><b>5. Drop it in</b>The theme puts that HTML into the dropdown.</div>
</div>
<h3>Step 2: why wait?</h3>
<p>If we sent a request on every key press, typing "overshirt" would fire nine requests. Most would be wasted, and the results would flicker. So the theme waits until you pause briefly, then sends one request for whatever is in the box. That pause is called <strong>debouncing</strong>.</p>
<h3>Step 3: the request</h3>
<p>Here's the line in our theme that does the fetching. This is the line at the heart of the bug, so take a good look at it:</p>
<p class="file">assets/theme.js, around line 3126 (before the fix)</p>

<pre><code>fetch(window.routes.searchUrl
  + "?section_id=predictive-search&amp;q="
  + encodeURIComponent(this.lastInputValue)
  + "<mark>*</mark>&amp;type=product")</code></pre>

<p>If you type <code>mars puffer</code>, the URL it asks for is:</p>

<pre><code>/search?section_id=predictive-search&amp;q=mars%20puffer<mark>*</mark>&amp;type=product</code></pre>

<p>Notice the <code>*</code> stuck on the end. We'll come back to that in Part 3. (<code>%20</code> is just how a space is written inside a URL. <code>encodeURIComponent</code> does that conversion.)</p>
<h3>Step 4: "section rendering"</h3>
<p>The <code>section_id=predictive-search</code> part is a Shopify feature called the <strong>Section Rendering API</strong>. It means: "run the normal search, but instead of the whole page, send back only the HTML of this one section." It's used all over modern themes, and it gets <a href="../../sections/one-section-on-demand/">its own series</a> on this site.</p>
<p>That section lives in our theme at <code>sections/predictive-search.liquid</code>. It uses the same <code>search</code> object from Part 1, so <code>search.results_count</code> and <code>search.terms</code> are available there too. It prints the result count, a few product cards and a <strong>View all</strong> link:</p>
<p class="file">sections/predictive-search.liquid (before the fix)</p>

<pre><code>&lt;a href="{{ routes.search_url }}?q=<mark>{{ search.terms }}</mark>&amp;type=..."&gt;
  View all
&lt;/a&gt;</code></pre>

<p>The View all link copies <code>search.terms</code> straight into a new URL. Remember from Part 1 that <code>search.terms</code> holds <em>exactly</em> what came in, so whatever was on the end of the query comes along too.</p>
<h3>Step 5: why the Enter key doesn't always work</h3>
<p>Our theme's search mode is set to <code>product,article</code>, so the dropdown shows a Products column and a Journal column. The theme's own comment explains that when both are shown, it <em>disables</em> Enter. Otherwise Enter would always pick products, which felt odd. So on Wax London, shoppers usually reach the full results page by clicking <strong>View all</strong>. That detail matters a lot in Part 5.</p>
<div class="note"><strong>Recap</strong>Predictive search is a background request to <code>/search</code> with <code>section_id=predictive-search</code>. Shopify runs a normal search and returns one section's HTML. The dropdown's View all link takes you to the full search page, carrying the same terms.</div>
