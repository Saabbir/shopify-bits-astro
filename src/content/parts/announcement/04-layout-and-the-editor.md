---
title: "Dismiss without a jump"
part: 4
eyebrow: "Part 4 of 5 · Dismiss"
heading: "Dismiss without a jump"
lede: "The close button removes the bar because the shopper clicked. The next full page load paints the bar again, in the first HTML."
description: "A button removes the bar on click. The next page load includes it, so the page does not jump."
---
<h2>Click, then the next page</h2>
<pre><code>&lt;button type="button" data-announcement-close&gt;{{ 'accessibility.close' | t }}&lt;/button&gt;</code></pre>
<p>The button is <code>type="button"</code>. Its handler removes the bar and writes <code>sessionStorage</code> so a section reload in the same tab can keep it hidden. The page gets shorter because the shopper clicked. That is the shift you are allowed to cause.</p>
<p>Liquid cannot see <code>sessionStorage</code>, and it cannot see an arbitrary cookie. The next full page load renders the bar again, in the first HTML, which is what keeps the load from jumping. A script that waits for the page and then deletes the bar, because storage said so, moves the page after paint. Leave that script out. The bar returns on the next visit. That is the trade.</p>
<h2>Try it yourself</h2>
<ol class="steps">
<li>Click close. The bar should go away because of the click.</li>
<li>Reload. The bar should be back in the first HTML, so the page does not jump as it loads.</li>
<li>The close control should be a button with a translated name, reachable from the keyboard.</li>
</ol>

