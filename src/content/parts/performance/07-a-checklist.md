---
title: "A page speed checklist"
part: 7
eyebrow: "Part 7 of 7 · Checklist"
heading: "A page speed checklist"
lede: "Run the same pages, the same way, and keep the middle result. A single Lighthouse score is a noisy number. The list under it is what you can actually change."
description: "Measure LCP, CLS, and INP in the lab and in the field. One eager hero, reserved space, deferred scripts, and an audit of the apps that remain."
---
<h2>Testing it</h2>
<ol class="steps">
<li>Lighthouse on the home page, a collection, and a product page. Three runs each. Keep the middle result.</li>
<li>The LCP element is the image you expect. It is not lazy, and it has high priority.</li>
<li>No layout shift as banners, fonts, and images arrive.</li>
<li>Theme Inspector: no single snippet dominates the render.</li>
<li>After shipping, watch the Web Performance Dashboard for a few weeks. Real shoppers are the final test.</li>
</ol>
<p>The A11y series owns the size of a tap target. This list owns whether the page moves under that tap, and how long the tap waits.</p>
<h2>Before you call it fast</h2>
<ul>
<li><strong>Measure LCP, CLS, and INP</strong>, in the lab and in the field. A few points of Lighthouse, run to run, is noise.</li>
<li><strong>Theme Store bar: average Lighthouse performance of 60 or better</strong> on home, product, and collection, on Shopify's test catalog.</li>
<li><strong>Find slow Liquid with Theme Inspector.</strong> No nested loops. No variant overfetching. No <code>product | json</code> of the whole product.</li>
<li><strong>One LCP image: eager, high priority, no fade, a real <code>img</code>.</strong> Everything below it can wait.</li>
<li><strong>Images and heroes have a ratio before the file arrives.</strong> Announcement bars are in the first HTML. Font fallbacks use <code>size-adjust</code>.</li>
<li><strong>Essentials sit above <code>content_for_header</code>.</strong> Few stylesheets. Scripts use <code>defer</code>. Features import on first use. Heavy handlers yield so the click can paint.</li>
<li><strong>Audit apps and pixels.</strong> Remove anti-flicker snippets and leftovers. A higher score from a tool that hides the page is not a faster store.</li>
</ul>
<p>That's the series. That completes level 1. Next on the path, level 2: <a href="../../templates/one-url-three-files/">Layout and JSON templates</a>.</p>
