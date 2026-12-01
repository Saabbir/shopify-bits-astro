---
title: "The embed"
part: 4
eyebrow: "Part 4 of 5 · The embed"
heading: "The embed"
lede: "An app embed is the other file the extension can ship. You turn it on in the theme editor. The theme still prints content_for_header once and does not hide the app."
description: "Turn on the generated app embed if the CLI wrote one, and leave the theme layout alone."
---
<h2>A switch, not a theme edit</h2>
<p>Look in <code>extensions/bits-theme/blocks</code> for a second Liquid file, the embed. The rating block is the one you place on a section. The embed is the one you turn on under <strong>Theme settings → App embeds</strong>. If the generator only wrote the rating block, the block you already placed is the extension, and you do not add an embed by hand in this part.</p>
<p>When the embed file is there, enable it and save the theme. Its markup arrives through <code>content_for_header</code>. The layout series and the apps series already required that tag once, unedited. Do not wrap it, and do not hide <code>.shopify-app-block</code>.</p>
<h2>Try it yourself</h2>
<ol class="steps">
<li>If an embed file exists, turn it on in the theme editor and save.</li>
<li>View the page source. The embed's output should sit with the header content, and <code>content_for_header</code> in <code>theme.liquid</code> should still be one unedited tag.</li>
<li>Turn the embed off and save. The rating block you placed on the product section should still be there. The embed and the block are separate.</li>
</ol>
