---
title: "Speed, testing and a checklist"
part: 6
eyebrow: "Part 6 of 6 · Speed and testing"
heading: "Keeping it fast, and a checklist"
lede: "Every section request is a real render on Shopify's servers. Used carelessly, a \"faster\" Ajax page ends up slower than a plain reload. A few habits keep it quick."
description: "Every section request is a real render on Shopify's servers. Used carelessly, a \"faster\" Ajax page ends up slower than a plain reload. A few habits keep it quick."
---
<h2>Render small</h2>
<p>Asking for the whole main product section to change a price makes Shopify render images, descriptions and every block. A small static section that prints only what changes is much cheaper. That's exactly why Dawn has a separate <code>cart-icon-bubble</code> section: refreshing the count doesn't need the whole header.</p>
<h2>Ask once, not five times</h2>
<p>If one change touches three areas, request them together with <code>sections=a,b,c</code> (up to five). One request, one render, three pieces of HTML. On cart changes, use bundled rendering from the Cart series so you don't need a second request at all.</p>
<h2>Ask only when it's needed</h2>
<ul>
<li><strong>Debounce</strong> anything driven by typing or dragging, like search or a price slider.</li>
<li><strong>Wait until it's visible.</strong> Sections far down the page, like recommendations, can be fetched when they scroll into view with an <code>IntersectionObserver</code>.</li>
<li><strong>Cancel what's no longer wanted</strong> with <code>AbortController</code> (Part 4).</li>
</ul>
<h2>Testing it properly</h2>
<ol class="steps">
<li><strong>Open the URL by itself.</strong> Paste the exact request URL into the address bar. If the HTML looks wrong there, the problem is Liquid or the URL, not your JavaScript.</li>
<li><strong>Watch the Network tab.</strong> Filter by <code>section_id</code> or <code>sections=</code>. Check the URL carries the variant, page or filters you expect.</li>
<li><strong>Look for <code>null</code> and <code>404</code>.</strong> They usually mean a wrong or hard-coded section ID.</li>
<li><strong>Test on a second language.</strong> If the store has one, switch to it and check the swapped HTML is translated.</li>
<li><strong>Use the keyboard.</strong> Tab to a control, trigger the update, and check focus stays where it was.</li>
<li><strong>Click fast.</strong> Switch variants or filters quickly and make sure the last choice wins.</li>
</ol>
<div class="note"><strong>Ship the section with the script</strong>If your JavaScript asks for a section file that only exists on your draft theme, the live theme will answer <code>404</code> or <code>null</code>. New section files and the code that requests them go live together.</div>
<h2>Your checklist for next time</h2>
<ul>
<li><strong>One section: <code>section_id</code>. Several: <code>sections</code>, up to five.</strong> The first returns HTML, the second JSON.</li>
<li><strong>Read placed section IDs from <code>{{ section.id }}</code>.</strong> Never hard-code <code>template--…</code> IDs.</li>
<li><strong>Describe the page in the URL.</strong> Variant, page, filters, sort and search terms all come from it.</li>
<li><strong>No settings, no made-up parameters.</strong> Use a dedicated section file instead.</li>
<li><strong>Build URLs from <code>window.location.pathname</code> or <code>window.Shopify.routes.root</code>.</strong> Keep the locale.</li>
<li><strong>Check for <code>null</code> and <code>404</code>.</strong> A <code>200</code> can still contain a failed section.</li>
<li><strong>Swap small, keep state, restore focus, cancel stale requests.</strong></li>
<li><strong>Put behaviour in custom elements.</strong> Inserted scripts don't run.</li>
</ul>
<p>That's the series. Next on the path: <a href="../../ajax/the-ajax-api-family/">The rest of the Ajax API</a>.</p>
