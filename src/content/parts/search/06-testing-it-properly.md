---
title: "Testing it properly"
part: 6
eyebrow: "Part 6 of 6 · Testing"
heading: "Testing a search fix properly"
lede: "A fix isn't done until you've watched it work on a real store. Here's how we tested this one, and a checklist you can reuse next time search misbehaves."
description: "A fix isn't done until you've watched it work on a real store. Here's how we tested this one, and a checklist you can reuse next time search misbehaves."
---
<h2>1. Put the fix on a draft theme</h2>
<p>The live theme is published from <code>main</code>, so we never test there. Instead we pushed the branch as a new, <strong>unpublished</strong> theme:</p>

<pre><code>shopify theme push --store your-store.myshopify.com \
  --unpublished --theme "Search Results [141]"</code></pre>

<p>That gives a preview link like <code>?preview_theme_id=123456789012</code>. Anyone with the link sees the draft, and real shoppers keep seeing the live theme.</p>
<div class="note"><strong>Watch out for the preview cookie</strong>Opening a preview link sets a cookie, so your browser keeps showing that draft theme on the live domain. During this investigation the first test ran on an old draft by accident. Always check the black bar at the bottom of the page (it names the theme), or run <code>Shopify.theme.name</code> in the browser console.</div>
<h2>2. Test it the way a shopper would</h2>
<ol class="steps">
<li>Click the search icon and type <code>mars puffer jacket red</code>. The dropdown should show about <strong>13 results</strong>, not 519.</li>
<li>Click <strong>View all</strong>. The results page should agree (13).</li>
<li>Type a half-word like <code>jum</code>. Jumpers should still appear, which proves prefix matching still works.</li>
<li>Type nonsense like <code>zzzxqv</code>. You should see no results.</li>
<li>Try the Journal column's View all too.</li>
<li>Go to page 2 of a big search like <code>jacket</code> and check the URL still has <code>options%5Bprefix%5D=last</code>.</li>
<li>Open the console and check for errors.</li>
</ol>
<h2>3. Check the requests, not just the screen</h2>
<p>In DevTools, open the <strong>Network</strong> tab, filter by <code>predictive-search</code> and type in the search box. Each request should contain <code>options%5Bprefix%5D=last</code> and <strong>no</strong> <code>*</code>. The screen can look fine for the wrong reasons. The request URL tells the truth.</p>
<h2>Results from this fix</h2>
<div class="tablewrap"><table>
<tr><th>Check</th><th>Live theme</th><th>Draft with fix</th></tr>
<tr><td>Dropdown for "mars puffer jacket red"</td><td class="num bad">519</td><td class="num good">13</td></tr>
<tr><td>View all page</td><td class="num bad">519</td><td class="num good">13</td></tr>
<tr><td>"zzzxqv"</td><td class="num bad">519</td><td class="num good">No results</td></tr>
<tr><td>Half-word "jum"</td><td class="num">n/a</td><td class="num good">9</td></tr>
<tr><td>Console errors</td><td class="num">n/a</td><td class="num good">None</td></tr>
</table></div>
<h2>Your checklist for next time</h2>
<ul>
<li><strong>Is the count wrong or the order wrong?</strong> Count means look at the request. Order means look at Search &amp; Discovery (Part 4).</li>
<li><strong>Test the raw URL.</strong> <code>/search?q=…&amp;type=product</code> with no extras tells you whether Shopify itself is fine.</li>
<li><strong>Add the theme's extras one at a time.</strong> <code>*</code>, options, <code>section_id</code>. Whichever one breaks it is your culprit.</li>
<li><strong>Use a nonsense word.</strong> A made-up word should return nothing. If it returns everything, the query is being ignored.</li>
<li><strong>Check git history.</strong> If the theme hasn't changed, the cause is outside it: Shopify, an app, or the product data.</li>
<li><strong>Prefer documented options to special characters.</strong> They're far less likely to change underneath you.</li>
</ul>
<p>That's the series. You now know the whole path: the search URL, the dropdown, partial words, ranking, the bug and how to prove a fix. That completes level 1. Next on the path, level 2: <a href="../../cart/what-a-cart-really-is/">The Cart API</a>.</p>
