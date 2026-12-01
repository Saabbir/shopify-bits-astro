---
title: "Change the sentence"
part: 3
eyebrow: "Part 3 of 4 · A change"
heading: "Change the sentence"
lede: "You change the sentence the preview is already showing. The component stays the one the CLI generated."
description: "Replace the generated checkout sentence with Bits practice and confirm the preview updates."
---
<h2>The string, not a new component</h2>
<p>Open the source file in <code>extensions/bits-checkout</code> that renders the sentence you just saw. Change that sentence to <code>Bits practice</code>. Save. The dev server rebuilds, and the checkout preview should show the new sentence in the same place.</p>
<p>Do not add a component the template did not already render, and do not put an HTML comment in the file. The target in <code>shopify.extension.toml</code> decides which components are allowed there. A new component is a later exercise, after you have looked up that target.</p>
<h2>Try it yourself</h2>
<ol class="steps">
<li>Change the sentence and save. The preview should say Bits practice.</li>
<li>Change it back to the original sentence and save, so you can see the preview follow the file in both directions. Then set it to Bits practice again.</li>
<li>Confirm the theme extension's product title is still on the product page. This edit did not touch that extension.</li>
</ol>
