---
title: "See it in checkout"
part: 2
eyebrow: "Part 2 of 4 · Preview"
heading: "See it in checkout"
lede: "shopify app dev builds the extension and prints a checkout preview. You open that preview and find the block the generator wrote."
description: "Preview the generated checkout UI extension from shopify app dev."
---
<h2>The preview URL</h2>
<p>From the app directory, start <code>shopify app dev</code> if it is not already running. The CLI builds every extension on the app, including the theme one and this checkout one. Follow the checkout preview link it prints. In the checkout editor, add the app's block where the target allows it, and save.</p>
<p>The preview should show the text the generated component renders. If the CLI says this store cannot preview checkout extensions, read that message and stop. Do not switch the extension onto a store you do not own. A development store you own is the store this series uses.</p>
<h2>Try it yourself</h2>
<ol class="steps">
<li>Open the checkout preview from the CLI output.</li>
<li>Add the block. The generated text should be visible.</li>
<li>Leave the page before any payment step. This series does not place an order.</li>
</ol>
