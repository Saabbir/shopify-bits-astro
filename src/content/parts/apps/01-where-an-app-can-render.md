---
title: "Where an app can render"
part: 1
eyebrow: "Part 1 of 4 · The places"
heading: "Where an app can render"
lede: "An app renders in a theme in three places: an app block in a section that accepts it, an app section in a template or a section group, and an app embed that injects through content_for_header. The theme leaves those doors open and does not rewrite them."
description: "App blocks, app sections, and app embeds. The theme does not edit content_for_header."
---
<h2>Three doors, all of them the app's</h2>
<p>A review star, a size chart, and a popup each need a place. The place is not a snippet you copy from the app. An app block sits inside a section whose schema accepts <code>@app</code> blocks. An app section is a whole section the merchant adds to a template, including the header or footer group. An app embed is turned on in the theme editor and prints through <code>content_for_header</code>, which the layout already includes once.</p>
<p>This series is the theme side of that. Building the app is a different product.</p>
<h2>Try it yourself</h2>
<ol class="steps">
<li>Add an app block to a section that accepts one. It should render in that section.</li>
<li>Add an app section to the footer group. It should show on every page that uses the group.</li>
<li>Turn on an app embed. Its markup should arrive with content_for_header, which you have not edited.</li>
</ol>

