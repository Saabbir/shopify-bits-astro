---
title: "Generate the checkout block"
part: 1
eyebrow: "Part 1 of 4 · Checkout"
heading: "Generate the checkout block"
lede: "The checkout block is another extension on bits-practice. The CLI writes it. You do not start the file yourself."
description: "Generate a checkout UI extension named bits-checkout from the app directory."
---
<h2>The command</h2>
<p>From the <code>bits-practice</code> directory:</p>
<pre><code>shopify app generate extension --template checkout_ui --name bits-checkout</code></pre>
<p>The CLI adds <code>extensions/bits-checkout</code>. <code>shopify.extension.toml</code> names the target, the place in checkout where the block is allowed to render. A block target such as <code>purchase.checkout.block.render</code> is the one this series uses. Leave the generated component as the CLI wrote it. The next part is seeing that component in a checkout preview.</p>
<h2>Try it yourself</h2>
<ol class="steps">
<li>Run the command. <code>extensions/bits-checkout</code> should exist.</li>
<li>Open <code>shopify.extension.toml</code> and read the target. It should be a checkout render target.</li>
<li>Do not add a second checkout extension. This series has one block.</li>
</ol>
