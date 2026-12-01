---
title: "Embeds and the header"
part: 3
eyebrow: "Part 3 of 4 · Embeds"
heading: "Embeds and the header"
lede: "App embeds inject through content_for_header. The layout prints that tag once and does not wrap it, replace it, or hide the app's nodes."
description: "Do not edit content_for_header. Do not hide .shopify-app-block."
---
<h2>Leave the header tag alone</h2>
<p>The layout series required <code>{{ content_for_header }}</code> in <code>theme.liquid</code>. App embeds, the Shopify analytics script, and the theme editor's own script arrive through it. Theme Check flags a theme that reassigns it, captures it, or prints it more than once. The check is <code>ContentForHeaderModification</code>.</p>
<p>An app block renders inside a wrapper with the class <code>shopify-app-block</code>. Hiding that class in CSS hides every app the merchant installed. Style your own blocks. Leave the app's wrapper visible, and let the merchant remove the block in the editor when they do not want it.</p>
<p>An app section in a header or footer group is a section in that group's JSON, the same way the announcement bar is. It has an instance id and a type the app owns. You do not copy the app's Liquid into <code>sections/</code>.</p>
<h2>Try it yourself</h2>
<ol class="steps">
<li>Search the layout for content_for_header. It should appear once, unedited.</li>
<li>Install an app embed and view the page source. Its script should be inside the header output.</li>
<li>Confirm the stylesheet does not set .shopify-app-block to display none.</li>
</ol>

