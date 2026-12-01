---
title: "Measuring the right things"
part: 1
eyebrow: "Part 1 of 7 · Measuring"
heading: "Measuring the right things"
lede: "\"The site feels slow\" isn't something you can fix. A number on a specific page, from a known tool, is. Start with what to measure and where."
description: "\"The site feels slow\" isn't something you can fix. A number on a specific page, from a known tool, is. Start with what to measure and where."
---
<h2>The three numbers Google cares about</h2>
<div class="tablewrap"><table>
<tr><th>Metric</th><th>Measures</th><th>Usual culprit in themes</th></tr>
<tr><td><strong>LCP</strong>, Largest Contentful Paint</td><td>When the biggest thing on screen (usually the hero or product image) appears</td><td>A lazy or late-discovered main image; slow server response</td></tr>
<tr><td><strong>CLS</strong>, Cumulative Layout Shift</td><td>How much the page jumps around while loading</td><td>Images without dimensions, late banners, font swaps</td></tr>
<tr><td><strong>INP</strong>, Interaction to Next Paint</td><td>How quickly the page responds to taps and clicks</td><td>Heavy JavaScript, long tasks in click handlers</td></tr>
</table></div>
<p>These three are the Core Web Vitals, which Google uses as a ranking signal. Shopify's guide adds two that aren't scored but explain a slow LCP: TTFB (time to first byte, mostly Liquid rendering) and FCP (first contentful paint).</p>
<h2>Lab and field</h2>
<div class="tablewrap"><table>
<tr><th></th><th>Lab: Lighthouse</th><th>Field: Web Performance Dashboard</th></tr>
<tr><td>Where</td><td>Chrome DevTools, PageSpeed Insights, the Lighthouse CLI</td><td>The Shopify admin</td></tr>
<tr><td>Data</td><td>One test, one simulated device</td><td>Real visits from Chrome users who share performance data</td></tr>
<tr><td>Good for</td><td>Finding causes; testing a change before it ships</td><td>Knowing whether real shoppers are having a good time</td></tr>
</table></div>
<p>Use both. Lighthouse explains <em>why</em>; the dashboard says whether it <em>matters</em> to real shoppers. Part 3 is the image that is usually the LCP. Part 5 is the jumps CLS is counting.</p>
<h2>Shopify's own benchmark</h2>
<p>To be accepted in the Theme Store, a theme needs an average Lighthouse performance score of at least 60 across the home, product and collection pages. Shopify runs this on a development store loaded with a standard product file, so results are comparable. You can run the same benchmark: Shopify publishes the test product CSV and a Lighthouse CI GitHub Action that tests every pull request.</p>
<div class="note"><strong>Test the same way every time</strong>Same page, same device setting, a few runs, take the middle result. Lighthouse scores move from run to run; a 3-point change is often noise.</div>
