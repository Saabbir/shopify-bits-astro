---
title: "A JavaScript checklist"
part: 6
eyebrow: "Part 6 of 6 · Checklist"
heading: "A JavaScript checklist"
lede: "The bugs are repetitive. The script blocked the parser, it only found the first section, it treated a 422 as success, or it only woke up inside the theme editor."
description: "Theme scripts are deferred, find every instance, check response.ok, read JSON from the markup, and start on the storefront as well as on shopify:section:load."
---
<h2>Before you ship the script</h2>
<ul>
<li><strong>The first price, title, stock message, and translation are Liquid.</strong> The script replaces HTML after an interaction. It does not format cents, and it does not keep its own copy of the locale strings.</li>
<li><strong>With JavaScript disabled, the product form still submits</strong> and the price is still visible.</li>
<li><strong>Asset scripts in the layout use <code>defer</code> or <code>type="module"</code>.</strong> <code>script_tag</code> is not that. A module does not have <code>document.currentScript</code>.</li>
<li><strong>A file has one <code>{% javascript %}</code> tag, and no Liquid inside it.</strong> Per-instance values are data attributes or a <code>type="application/json"</code> script rendered outside the tag.</li>
<li><strong>The script loops with <code>querySelectorAll</code>.</strong> Two instances of the section on one page both work.</li>
<li><strong>Clicks are delegated from <code>document</code> with <code>closest</code>,</strong> and that listener is registered once. <code>shopify:section:load</code> does not add it again.</li>
<li><strong>Cart and section URLs start at <code>window.Shopify.routes.root</code>.</strong> <code>response.ok</code> is checked. <code>try/catch</code> is for a request that never completed. The Cart series is the rest of the statuses.</li>
<li><strong>JSON is read from <code>textContent</code>.</strong> <code>shopify:section:load</code> starts a section the editor just inserted. <code>shopify:section:unload</code> clears the timer the old one started. The storefront's first paint is started directly, because <code>section:load</code> does not fire then.</li>
</ul>
<p>That's the series. Next on the path: <a href="../../web-components/a-custom-element/">Web components</a>.</p>
