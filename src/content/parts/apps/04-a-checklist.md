---
title: "A checklist"
part: 4
eyebrow: "Part 4 of 4 · Checklist"
heading: "A checklist"
lede: "The theme offers app blocks, leaves content_for_header alone, and does not hide app markup."
description: "@app in the schema, one content_for_header, no hidden app block, no copied app code."
---
<h2>Before an app has a place</h2>
<ul>
<li><strong>A section that should hold an app lists <code>@app</code></strong> in its blocks.</li>
<li><strong>Theme blocks and the section's own blocks stay separate.</strong> <code>@app</code> may sit with the section's own blocks.</li>
<li><strong><code>content_for_header</code> is printed once</strong> and not modified.</li>
<li><strong><code>.shopify-app-block</code> is not hidden.</strong></li>
<li><strong>App blocks inherit CSS variables.</strong> They do not get a color scheme setting.</li>
</ul>

<p>Next on the path: <a href="../../accounts/accounts-live-outside-the-theme/">Customer accounts</a>.</p>
