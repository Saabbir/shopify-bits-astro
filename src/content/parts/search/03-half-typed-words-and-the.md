---
title: "Half-typed words and the *"
part: 3
eyebrow: "Part 3 of 6 · Partial words"
heading: "Half-typed words, and that little <code>*</code>"
lede: "While someone is typing \"jacket\", the box says \"jack\" for a moment. A good dropdown should already show jackets. That's the problem the <code>*</code> was solving."
description: "While someone is typing \"jacket\", the box says \"jack\" for a moment. A good dropdown should already show jackets. That's the problem the * was solving."
---
<h2>The problem: unfinished words</h2>
<p>A plain search for <code>jack</code> looks for the word "jack". It may not match "jacket" at all. For a full search page that's fine, since people press Enter after finishing the word. But predictive search runs <em>mid-word</em>, so it needs to treat the last word as the start of something longer.</p>
<p>Matching words by how they begin is called <strong>prefix matching</strong>. "jack" is a prefix of "jacket".</p>
<h2>Way 1: the wildcard <code>*</code></h2>
<p>In Shopify's search syntax, a <code>*</code> after a word means "anything can follow here". So <code>jack*</code> should match jack, jacket, jackets and so on. Shopify's own <a href="https://shopify.dev/docs/api/usage/search-syntax" target="_blank" rel="noopener">search syntax docs</a> describe <code>*</code> as a prefix wildcard.</p>
<p>That's why our theme glued a <code>*</code> onto every predictive query. "mars puf" became <code>mars puf*</code>, meaning "mars, then a word starting with puf". It was a common trick in older Shopify themes.</p>
<h2>Way 2: <code>options[prefix]=last</code></h2>
<p>Shopify also has a proper, named setting for the same job. You add this to the URL:</p>

<pre><code>&amp;options[prefix]=last</code></pre>

<p>It means "treat the <em>last</em> word as a prefix". Inside a URL the square brackets get encoded, so it's written as:</p>

<pre><code>&amp;options%5Bprefix%5D=last</code></pre>

<p><code>%5B</code> is <code>[</code> and <code>%5D</code> is <code>]</code>. Same thing, URL-safe spelling.</p>
<p>Shopify's newer reference themes use this option instead of a <code>*</code>. It does the same job, but as a documented setting rather than something Shopify has to work out by reading the query text.</p>
<h2>Side by side</h2>
<div class="tablewrap"><table>
<tr><th></th><th>Wildcard</th><th>Prefix option</th></tr>
<tr><td>Looks like</td><td><code>q=mars puf*</code></td><td><code>q=mars puf&amp;options[prefix]=last</code></td></tr>
<tr><td>Lives in</td><td>The search text itself</td><td>A separate URL setting</td></tr>
<tr><td>Shows up in <code>search.terms</code>?</td><td>Yes, the <code>*</code> is part of the text</td><td>No, the text stays clean</td></tr>
<tr><td>Depends on</td><td>How Shopify reads the query text</td><td>A documented, stable option</td></tr>
</table></div>
<p>Look at the third row. With the wildcard, the <code>*</code> is part of what the shopper "searched for". It leaks into <code>search.terms</code> and from there into the View all link. With the prefix option, the search text stays exactly what the shopper typed.</p>
<div class="note"><strong>Good to know</strong>Shopify's help docs also say product search tries to match partial words on its own. So the prefix option is mostly a clear statement of what we want, and it is safe either way.</div>
<p>Hold on to the wildcard idea. In Part 5 we'll see what happens when Shopify starts reading that <code>*</code> differently.</p>
