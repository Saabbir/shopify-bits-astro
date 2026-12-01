---
title: "Apps and third parties"
part: 6
eyebrow: "Part 6 of 7 · Apps"
heading: "Apps and third parties"
lede: "On many real stores, the theme isn't the slowest thing on the page. Apps, pixels and widgets are. A good theme developer audits them too."
description: "On many real stores, the theme isn't the slowest thing on the page. Apps, pixels and widgets are. A good theme developer audits them too."
---
<h2>Audit what's loading</h2>
<ol class="steps">
<li><strong>List every third-party request</strong> in DevTools' Network tab, grouped by domain.</li>
<li><strong>Match each to an app or service</strong>, and ask whether the store still uses it.</li>
<li><strong>Check the cost</strong> with Lighthouse's treemap and DevTools' Coverage tab, which show how much of each script is used.</li>
<li><strong>Remove what isn't worth it.</strong> Shopify's guide is blunt: remove render-blocking app scripts and unused scripts, including tracking pixels.</li>
</ol>
<h2>Specific things to look for</h2>
<ul>
<li><strong>A/B testing "anti-flicker" snippets</strong> that hide the page until a test loads. Remove them whenever no test is running.</li>
<li><strong>Leftover app code</strong> after uninstalls (Theme security series): it still downloads, and nobody owns it.</li>
<li><strong>Several apps doing the same job</strong>: two review widgets, three analytics tools.</li>
<li><strong>"Speed" apps that game the score.</strong> Shopify's guide warns against fake performance apps that manipulate Lighthouse or PageSpeed results. A better score with a slower real site helps nobody.</li>
</ul>
<h2>When a third party is worth it</h2>
<p>For a service the store does need, preconnect to its domain so the connection is ready before the script asks:</p>

<pre><code>&lt;link rel="preconnect" href="https://widgets.example-reviews.com" crossorigin&gt;</code></pre>

<p>And load it as late as you can: on interaction, or when its section scrolls into view, the same way recommendations did. Part 7 is the list you run before calling the page fast.</p>
