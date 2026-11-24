---
title: "Apps, third parties and a checklist"
part: 5
eyebrow: "Part 5 of 5 · Everything else"
heading: "Apps, third parties, and a checklist"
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

<p>And load it as late as you can: on interaction, or when its section scrolls into view, the same way recommendations did.</p>
<h2>Testing it properly</h2>
<ol class="steps">
<li>Lighthouse on home, a collection and a product page, three runs each, middle result.</li>
<li>The LCP element is the image you expect, not lazy, with high priority.</li>
<li>No layout shift as banners, fonts and images arrive.</li>
<li>Theme Inspector: no single snippet dominates the render.</li>
<li>Tap targets on phones are at least 48 by 48 pixels, as Shopify's guide suggests.</li>
<li>After shipping, watch the Web Performance Dashboard for a few weeks: real shoppers are the final test.</li>
</ol>
<h2>Your checklist for next time</h2>
<ul>
<li><strong>Measure LCP, CLS and INP</strong>, in the lab and in the field.</li>
<li><strong>Theme Store bar: average Lighthouse performance of 60+</strong> on home, product and collection.</li>
<li><strong>Find slow Liquid with Theme Inspector</strong>; no nested loops; no variant overfetching.</li>
<li><strong>One LCP image: eager, high priority, no fade, real <code>&lt;img&gt;</code>.</strong></li>
<li><strong>Essentials above <code>content_for_header</code>;</strong> few stylesheets; tuned font fallbacks.</li>
<li><strong>Defer scripts; import features on first use; yield in heavy handlers.</strong></li>
<li><strong>Audit apps and pixels;</strong> remove anti-flicker and leftovers; no fake speed apps.</li>
</ul>
<p>That's the series. Next on the path: <a href="../../horizon/why-start-from-horizon-and-the-rules/">Client themes from Figma, on Horizon</a>.</p>
